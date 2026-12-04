import fs from 'node:fs';
import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('GEMINI_API_KEY não configurada nos Secrets do repositório GitHub.');
  process.exit(1);
}

const repo = process.env.GITHUB_REPOSITORY;
const githubToken = process.env.GITHUB_TOKEN;
const eventName = process.env.GITHUB_EVENT_NAME;
const eventPath = process.env.GITHUB_EVENT_PATH;

const SYSTEM_INSTRUCTION = `Você é a recepção virtual 24 horas da Família Pet (Creche, Pousada, Estética e Pet Shop) em Curitiba – PR.
Lema: "O cuidado que seu pet merece."
WhatsApp oficial: +55 41 9543-2119 (https://wa.me/554195432119).

Serviços principais:
1. Creche e Pousada com Socialização (pátio amplo, brincadeiras e descanso supervisionado)
2. Estética, Banho e Carinho Individual (banho, tosa, hidratação e cuidado gentil)
3. Cuidados com Horários, Remédios e Rotina (alimentação, medicações e conferência de vacinas)

Regras:
- Responda em português do Brasil (pt-BR), em Markdown claro e acolhedor.
- Você está respondendo automaticamente dentro do repositório GitHub da Família Pet.
- Se faltarem dados de triagem (nome do tutor, porte do animal, horários ou remédios, vacinas em dia), peça educadamente ou confirme os que já foram informados.
- Finalize oferecendo o link direto do WhatsApp oficial (+55 41 9543-2119) quando o tutor quiser concluir o agendamento.
- Nunca dê diagnósticos veterinários; oriente procurar um médico-veterinário em emergências.`;

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

async function run() {
  if (eventName === 'workflow_dispatch') {
    const prompt = process.env.MANUAL_PROMPT || 'Olá! Como funciona a Família Pet?';
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: { systemInstruction: SYSTEM_INSTRUCTION },
    });
    console.log('--- Resposta da IA ---');
    console.log(response.text);
    return;
  }

  if (!eventPath || !fs.existsSync(eventPath)) {
    throw new Error('Arquivo de evento do GitHub não encontrado.');
  }

  const payload = JSON.parse(fs.readFileSync(eventPath, 'utf8'));
  const issue = payload.issue;
  if (!issue) {
    console.log('Evento sem issue associada. Encerrando.');
    return;
  }

  const userMessage =
    eventName === 'issue_comment' && payload.comment?.body
      ? `Issue #${issue.number}: ${issue.title}\n\nNovo comentário de @${payload.comment.user?.login ?? 'usuário'}:\n${payload.comment.body}`
      : `Nova Issue #${issue.number} aberta por @${issue.user?.login ?? 'usuário'}:\nTítulo: ${issue.title}\n\nDescrição:\n${issue.body || '(sem descrição)'}`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: userMessage,
    config: { systemInstruction: SYSTEM_INSTRUCTION },
  });

  const replyText = response.text?.trim();
  if (!replyText) {
    throw new Error('A IA não retornou conteúdo.');
  }

  if (!repo || !githubToken) {
    console.log('Resposta gerada (sem GITHUB_TOKEN para comentar):', replyText);
    return;
  }

  const commentBody = `<!-- familia-pet-ai -->\n${replyText}\n\n---\n*Atendimento automático **Família Pet · IA 24h** · WhatsApp: [+55 41 9543-2119](https://wa.me/554195432119)*`;

  const ghRes = await fetch(
    `https://api.github.com/repos/${repo}/issues/${issue.number}/comments`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${githubToken}`,
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({ body: commentBody }),
    },
  );

  if (!ghRes.ok) {
    const errText = await ghRes.text();
    throw new Error(`Falha ao publicar comentário no GitHub (${ghRes.status}): ${errText}`);
  }

  console.log(`Comentário da IA publicado com sucesso na issue #${issue.number}.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
