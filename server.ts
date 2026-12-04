import 'dotenv/config';
import crypto from 'node:crypto';
import express, { type Request } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  buildSystemInstruction,
  type BusinessContextInput,
} from './shared/familiaPetAi.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const AI_COMMENT_MARKER = '<!-- familia-pet-ai -->';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface RequestWithRawBody extends Request {
  rawBody?: Buffer;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function verifyGitHubSignature(req: RequestWithRawBody): boolean {
  const secret = process.env.GITHUB_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return true;
  }
  const signature = req.header('x-hub-signature-256');
  if (!signature || !req.rawBody) {
    return false;
  }
  const expected =
    'sha256=' +
    crypto.createHmac('sha256', secret).update(req.rawBody).digest('hex');
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

async function postGitHubIssueComment(
  repo: string,
  issueNumber: number,
  token: string,
  body: string,
): Promise<void> {
  if (!REPO_PATTERN.test(repo)) {
    throw new Error('Formato de repositório GitHub inválido.');
  }
  const ghRes = await fetch(
    `https://api.github.com/repos/${repo}/issues/${issueNumber}/comments`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({ body }),
    },
  );
  if (!ghRes.ok) {
    const errText = await ghRes.text();
    throw new Error(`GitHub API (${ghRes.status}): ${errText}`);
  }
}

async function startServer() {
  const app = express();
  app.use(
    express.json({
      limit: '1mb',
      verify: (req, _res, buf) => {
        (req as RequestWithRawBody).rawBody = buf;
      },
    }),
  );

  app.post('/api/reception/chat', async (req, res) => {
    try {
      const { messages, businessContext } = req.body as {
        messages?: ChatMessageInput[];
        businessContext?: BusinessContextInput;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({
          error: 'Envie ao menos uma mensagem para iniciar o atendimento.',
        });
        return;
      }

      const sanitizedMessages = messages
        .slice(-16)
        .filter(
          (m) =>
            m &&
            (m.role === 'user' || m.role === 'model') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0,
        )
        .map((m) => ({
          role: m.role,
          parts: [{ text: m.text.trim().slice(0, 2000) }],
        }));

      if (sanitizedMessages.length === 0) {
        res.status(400).json({ error: 'Mensagem inválida.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'A recepção virtual ainda está aguardando a configuração da chave GEMINI_API_KEY no painel de segredos.',
        });
        return;
      }

      const systemInstruction = buildSystemInstruction(businessContext, 'web');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: sanitizedMessages,
        config: {
          systemInstruction,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Não foi possível obter resposta da recepção virtual no momento.',
        });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Erro interno ao consultar a recepção virtual.';
      console.error('Erro em /api/reception/chat:', err);
      res.status(500).json({
        error: `Falha ao processar atendimento: ${message}`,
      });
    }
  });

  app.get('/api/github/status', (_req, res) => {
    const repo = process.env.GITHUB_REPO?.trim() || '';
    const hasToken = Boolean(process.env.GITHUB_TOKEN?.trim());
    const hasWebhookSecret = Boolean(process.env.GITHUB_WEBHOOK_SECRET?.trim());
    const appUrl = process.env.APP_URL?.trim() || '';

    res.json({
      repoConfigured: REPO_PATTERN.test(repo) && hasToken,
      repoName: REPO_PATTERN.test(repo) ? repo : null,
      webhookSecretConfigured: hasWebhookSecret,
      webhookUrl: appUrl ? `${appUrl.replace(/\/$/, '')}/api/github/webhook` : '/api/github/webhook',
      actionsWorkflowIncluded: true,
    });
  });

  app.post('/api/github/webhook', async (req, res) => {
    try {
      if (!verifyGitHubSignature(req as RequestWithRawBody)) {
        res.status(401).json({ error: 'Assinatura do webhook GitHub inválida.' });
        return;
      }

      const event = req.header('x-github-event');
      if (event === 'ping') {
        res.json({ ok: true, message: 'Webhook Família Pet conectado com sucesso.' });
        return;
      }

      if (event !== 'issues' && event !== 'issue_comment') {
        res.json({ ignored: true, reason: `Evento ${event ?? 'desconhecido'} não processado.` });
        return;
      }

      const payload = req.body as {
        action?: string;
        repository?: { full_name?: string };
        issue?: {
          number?: number;
          title?: string;
          body?: string;
          user?: { type?: string; login?: string };
        };
        comment?: {
          body?: string;
          user?: { type?: string; login?: string };
        };
      };

      const isSupportedAction =
        (event === 'issues' && payload.action === 'opened') ||
        (event === 'issue_comment' && payload.action === 'created');

      if (!isSupportedAction || !payload.issue?.number || !payload.repository?.full_name) {
        res.json({ ignored: true });
        return;
      }

      if (
        payload.comment?.user?.type === 'Bot' ||
        payload.comment?.body?.includes(AI_COMMENT_MARKER) ||
        (event === 'issues' && payload.issue.user?.type === 'Bot')
      ) {
        res.json({ ignored: true, reason: 'Comentário de bot ignorado.' });
        return;
      }

      const repoFullName = payload.repository.full_name;
      if (!REPO_PATTERN.test(repoFullName)) {
        res.status(400).json({ error: 'Repositório inválido.' });
        return;
      }

      const ai = getAiClient();
      const githubToken = process.env.GITHUB_TOKEN?.trim();
      if (!ai || !githubToken) {
        res.status(503).json({
          error: 'GEMINI_API_KEY ou GITHUB_TOKEN não configurados no servidor.',
        });
        return;
      }

      const promptText =
        event === 'issue_comment' && payload.comment?.body
          ? `Issue #${payload.issue.number}: ${payload.issue.title ?? ''}\n\nComentário de @${payload.comment.user?.login ?? 'usuário'}:\n${payload.comment.body}`
          : `Nova Issue #${payload.issue.number} aberta por @${payload.issue.user?.login ?? 'usuário'}:\nTítulo: ${payload.issue.title ?? ''}\n\nDetalhes:\n${payload.issue.body || '(sem detalhes)'}`;

      const aiResponse = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptText.slice(0, 4000),
        config: {
          systemInstruction: buildSystemInstruction(undefined, 'github'),
        },
      });

      const reply = aiResponse.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'A IA não retornou resposta.' });
        return;
      }

      const formattedComment = `${AI_COMMENT_MARKER}\n${reply}\n\n---\n*Resposta automática **Família Pet · IA 24h** · WhatsApp: [+55 41 9543-2119](https://wa.me/554195432119)*`;

      await postGitHubIssueComment(
        repoFullName,
        payload.issue.number,
        githubToken,
        formattedComment,
      );

      res.json({ ok: true, issue: payload.issue.number });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erro no webhook do GitHub.';
      console.error('Erro em /api/github/webhook:', err);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/leads/github', async (req, res) => {
    try {
      const repo = process.env.GITHUB_REPO?.trim() || '';
      const githubToken = process.env.GITHUB_TOKEN?.trim() || '';

      if (!REPO_PATTERN.test(repo) || !githubToken) {
        res.json({ synced: false, reason: 'GitHub repo/token not configured.' });
        return;
      }

      const {
        tutorName,
        petName,
        species,
        petSize,
        serviceChoice,
        schedulePeriod,
        scheduleDetails,
        needsMedication,
        medicationDetails,
        vaccines,
        notes,
      } = req.body as Record<string, string | undefined>;

      if (!tutorName?.trim()) {
        res.status(400).json({ error: 'Nome do tutor é obrigatório.' });
        return;
      }

      const cleanTutor = tutorName.trim().slice(0, 80);
      const title = `[WhatsApp] ${cleanTutor} · ${species || 'Pet'} (${petSize || 'Porte não informado'})`;
      const body = [
        `### Novo pré-atendimento filtrado para WhatsApp`,
        `- **Tutor(a):** ${cleanTutor}`,
        `- **Pet:** ${petName?.trim() || 'Não informado'} (${species || 'Cão'})`,
        `- **Porte:** ${petSize || 'Não informado'}`,
        `- **Interesse:** ${serviceChoice || 'Atendimento geral'}`,
        `- **Horário / Rotina:** ${schedulePeriod || 'A combinar'}${scheduleDetails?.trim() ? ` (${scheduleDetails.trim()})` : ''}`,
        `- **Medicação:** ${needsMedication === 'Sim' ? medicationDetails?.trim() || 'Sim' : 'Não toma medicação'}`,
        `- **Vacinas:** ${vaccines || 'Não informado'}`,
        notes?.trim() ? `- **Observações:** ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const createRes = await fetch(
        `https://api.github.com/repos/${repo}/issues`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/vnd.github+json',
            Authorization: `Bearer ${githubToken}`,
            'Content-Type': 'application/json',
            'X-GitHub-Api-Version': '2022-11-28',
          },
          body: JSON.stringify({
            title,
            body,
            labels: ['atendimento-whatsapp'],
          }),
        },
      );

      if (!createRes.ok) {
        const errText = await createRes.text();
        res.status(502).json({ synced: false, error: errText });
        return;
      }

      const issueData = (await createRes.json()) as {
        number: number;
        html_url?: string;
      };

      const ai = getAiClient();
      if (ai && issueData.number) {
        try {
          const aiResponse = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: `Resuma brevemente este atendimento e sugira os próximos passos para a equipe da Família Pet:\n\n${body}`,
            config: {
              systemInstruction: buildSystemInstruction(undefined, 'github'),
            },
          });
          const aiReply = aiResponse.text?.trim();
          if (aiReply) {
            await postGitHubIssueComment(
              repo,
              issueData.number,
              githubToken,
              `${AI_COMMENT_MARKER}\n${aiReply}`,
            );
          }
        } catch (aiErr) {
          console.warn('Falha ao comentar resumo da IA na issue:', aiErr);
        }
      }

      res.json({
        synced: true,
        issueNumber: issueData.number,
        issueUrl: issueData.html_url,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erro ao registrar no GitHub.';
      console.error('Erro em /api/leads/github:', err);
      res.status(500).json({ synced: false, error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Família Pet server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
