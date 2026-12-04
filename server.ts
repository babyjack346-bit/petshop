import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface ServiceSummary {
  title: string;
  subtitle: string;
  description: string;
  priceNote: string;
}

interface BusinessContextInput {
  name?: string;
  phone?: string;
  city?: string;
  address?: string;
  instagram?: string;
  knowledgeBase?: string;
  services?: ServiceSummary[];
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

function buildSystemInstruction(ctx?: BusinessContextInput): string {
  const brandName = ctx?.name?.trim() || 'Família Pet';
  const city = ctx?.city?.trim() || 'Curitiba – PR';
  const phone = ctx?.phone?.trim() || '+55 41 9543-2119';
  const address =
    ctx?.address?.trim() ||
    'Curitiba – PR (endereço completo confirmado pela equipe no WhatsApp)';
  const instagram = ctx?.instagram?.trim() || 'Ainda não informado';
  const extraKnowledge = ctx?.knowledgeBase?.trim() || '';

  const servicesBlock =
    Array.isArray(ctx?.services) && ctx.services.length > 0
      ? ctx.services
          .map(
            (s, i) =>
              `${i + 1}. ${s.title} (${s.subtitle}): ${s.description} | Observação/Valores: ${s.priceNote}`,
          )
          .join('\n')
      : '1. Estética, Banho e Tosa\n2. Espaço de Convivência e Cuidados\n3. Atendimento Personalizado ao Tutor';

  return [
    `Você é a recepção virtual 24 horas da ${brandName} (Estética e Pet Shop) em ${city}.`,
    `Seu lema é: "O cuidado que seu pet merece."`,
    `Seu papel é acolher tutores de cães e gatos com empatia, clareza e objetividade em português do Brasil (pt-BR).`,
    ``,
    `Informações oficiais da empresa:`,
    `- Nome: ${brandName}`,
    `- Cidade: ${city}`,
    `- WhatsApp oficial: ${phone}`,
    `- Endereço: ${address}`,
    `- Instagram: ${instagram}`,
    ``,
    `Serviços disponíveis:`,
    servicesBlock,
    extraKnowledge ? `\nOrientações adicionais da equipe:\n${extraKnowledge}` : '',
    ``,
    `Diretrizes de atendimento:`,
    `- Responda de forma calorosa, humana e concisa (2 a 4 frases na maioria das respostas).`,
    `- Sempre pergunte detalhes úteis quando alguém quiser orçamento ou agendamento (ex.: nome do pet, cão ou gato, porte/raça e serviço desejado).`,
    `- Nunca invente preços fechados se eles não estiverem especificados acima; quando o valor for sob consulta, informe que a equipe confirma pelo WhatsApp ${phone}.`,
    `- Nunca dê diagnósticos veterinários; para emergências clínicas, oriente procurar atendimento veterinário presencial imediatamente.`,
  ]
    .filter(Boolean)
    .join('\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/reception/chat', async (req, res) => {
    try {
      const { messages, businessContext } = req.body as {
        messages?: ChatMessageInput[];
        businessContext?: BusinessContextInput;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: 'Envie ao menos uma mensagem para iniciar o atendimento.' });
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

      const systemInstruction = buildSystemInstruction(businessContext);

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
      const message = err instanceof Error ? err.message : 'Erro interno ao consultar a recepção virtual.';
      console.error('Erro em /api/reception/chat:', err);
      res.status(500).json({
        error: `Falha ao processar atendimento: ${message}`,
      });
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
