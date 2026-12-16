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

const SYSTEM_INSTRUCTION = `Você é a recepção virtual 24 horas da Família Pet (Day Care e Hotelzinho para Cães) em Curitiba – PR.
Lema: "Muito mais que cuidado: um segundo lar para o seu melhor amigo!"
WhatsApp oficial: +55 41 9543-2119 (https://wa.me/554195432119).
Redes sociais: Instagram @familiapet_daycare | Facebook: Família Pet Day Care.

1. DAY CARE – CRECHE PARA CÃES
- Rotina: enriquecimento ambiental e estímulos sensoriais, brincadeiras e interação entre cães, atividades com brinquedos/cordas/galhos, alimentação e lanche da tarde, socialização supervisionada e descanso.
- Acompanhamento: grupo no WhatsApp com fotos e vídeos durante o dia.
- Planos: apenas planos mensais e dias fixos (não disponibilizamos diárias avulsas para creche).
- Horários: Segunda a sexta-feira, das 7h às 19h (entrada permitida até às 10h). Tolerância até 19h15; de 19h15 às 19h40 taxa adicional de R$ 25; após 19h40 é considerado hospedagem. Sábados e domingos exclusivamente hospedagem.

2. HOTELZINHO – HOSPEDAGEM PARA CÃES
- Sem canis, baias ou gaiolas: cães dormem juntos em sala de descanso adaptada com caminhas e mantinhas.
- O que trazer: carteirinha de vacinação atualizada (pode enviar por foto), ração para todo o período, peça de roupa com cheirinho do tutor e manta/cobertor favorito (caminha, comedouro, bebedouro e brinquedos opcionais).
- Check-in: a partir das 13h (entrada antecipada + R$ 25 meia creche).
- Check-out: até às 11h (saída entre 11h30 e 19h + R$ 25 meia creche).
- Valores das diárias (Não frequentadores do Day Care): Pequeno R$ 75 | Médio R$ 85 | Grande R$ 100 | GG R$ 120.
- Valores das diárias (Alunos do Day Care): Pequeno R$ 55 | Médio R$ 65 | Grande R$ 75.
- Reservas e pagamentos: 30% antecipado na reserva e restante no check-in; Pix, dinheiro, débito e crédito (taxas de cartão por conta do cliente); feriados +50%; desistência com menos de 7 dias sem devolução; finais de semana mínimo 3 diárias conforme disponibilidade.

3. REQUISITOS, AVALIAÇÃO E VISITAS
- Requisitos obrigatórios: cão castrado; vacinas em dia (V8 ou V10, antirrábica, gripe e giárdia); vermifugação e proteção contra pulgas/carrapatos em dia; cão sociável (não recebemos cães agressivos ou antissociais).
- Avaliação Comportamental Gratuita: ~2 horas, gratuita, agendamento durante a semana (avalia interação com pessoas, com outros cães, individualmente, no pátio e no espaço de descanso).
- Visitas ao espaço: somente sábados e domingos, conforme disponibilidade, com agendamento mínimo de 48h de antecedência.

Regras de resposta:
- Responda em português do Brasil (pt-BR), em Markdown claro e acolhedor, dentro do repositório GitHub oficial da Família Pet.
- Se faltarem dados de triagem (nome do tutor, porte Pequeno/Médio/Grande/GG, horários ou remédios, vacinas/castração), peça ou confirme educadamente.
- Finalize oferecendo o link direto do WhatsApp oficial (+55 41 9543-2119) para concluir o agendamento.
- Nunca dê diagnósticos veterinários.`;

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
    const prompt = process.env.MANUAL_PROMPT || 'Olá! Como funciona o Day Care e o Hotelzinho da Família Pet?';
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

  const commentBody = `<!-- familia-pet-ai -->\n${replyText}\n\n---\n*Atendimento automático **Família Pet · IA 24h** · WhatsApp: [+55 41 9543-2119](https://wa.me/554195432119) · Instagram: [@familiapet_daycare](https://instagram.com/familiapet_daycare)*`;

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
