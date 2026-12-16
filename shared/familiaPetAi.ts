export interface ServiceSummary {
  title: string;
  subtitle: string;
  description: string;
  priceNote: string;
}

export interface BusinessContextInput {
  name?: string;
  phone?: string;
  city?: string;
  address?: string;
  instagram?: string;
  knowledgeBase?: string;
  services?: ServiceSummary[];
}

export const FAMILIA_PET_FULL_KNOWLEDGE = `DAY CARE E HOTELZINHO PARA CÃES — Muito mais que cuidado: um segundo lar para o seu melhor amigo!

1. DAY CARE – CRECHE PARA CÃES
- Proposta: ambiente preparado para diversão, socialização, carinho e descanso, estimulando bem-estar físico e mental respeitando necessidades individuais.
- Rotina inclui: enriquecimento ambiental e estímulos sensoriais; brincadeiras e interação entre cães; atividades com brinquedos, cordas, galhos e outros elementos; alimentação e lanche da tarde; socialização supervisionada; momentos de descanso e relaxamento.
- Acompanhamento durante o dia: grupo exclusivo no WhatsApp com compartilhamento de fotos e vídeos dos pets durante o dia.
- Planos: trabalhamos exclusivamente com planos mensais e dias fixos. Não disponibilizamos diárias avulsas para creche.
- Horário do Day Care: segunda a sexta-feira, das 7h às 19h (entrada permitida até às 10h).
- Tolerância e atrasos Day Care: tolerância até 19h15; das 19h15 às 19h40 há taxa adicional de R$ 25; após 19h40 é considerado hospedagem (diária adicional).
- Sábados e domingos: atendimento exclusivo para hospedagem (hotelzinho).

2. HOTELZINHO – HOSPEDAGEM PARA CÃES
- Ambiente acolhedor sem canis, baias ou gaiolas: os cães dormem juntos em uma sala de descanso adaptada, com caminhas e mantinhas.
- O que trazer para a hospedagem: carteirinha de vacinação atualizada (pode ser enviada por foto), ração suficiente para todo o período, uma peça de roupa com o cheirinho do tutor, e manta ou cobertor favorito do pet (caminha, comedouro, bebedouro e brinquedos são opcionais).
- Horários Check-in e Check-out:
  * Check-in: a partir das 13h (entrada antecipada tem adicional de meia creche: R$ 25).
  * Check-out: até às 11h (saída entre 11h30 e 19h tem adicional de meia creche: R$ 25).
- Valores das diárias (Não frequentadores do Day Care):
  * Porte Pequeno: R$ 75
  * Porte Médio: R$ 85
  * Porte Grande: R$ 100
  * Porte GG: R$ 120
- Valores das diárias (Alunos frequentadores do Day Care):
  * Porte Pequeno: R$ 55
  * Porte Médio: R$ 65
  * Porte Grande: R$ 75
- Reservas e Pagamentos:
  * Reserva garantida mediante pagamento antecipado de 30% do valor total; o restante é quitado no check-in.
  * Formas de pagamento: Pix, dinheiro, débito e crédito (taxas de cartão por conta do cliente).
  * Feriados: acréscimo de 50% sobre o valor da diária.
  * Desistência ou cancelamento com menos de 7 dias de antecedência: sem devolução do valor antecipado.
  * Finais de semana: mínimo de 3 diárias, conforme disponibilidade.

3. REQUISITOS OBRIGATÓRIOS PARA FREQUENTAR
- Cão castrado.
- Vacinação em dia: V8 ou V10, antirrábica, gripe e giárdia.
- Vermifugação atualizada.
- Proteção contra pulgas e carrapatos em dia.
- Comportamento sociável e adequado à convivência em grupo (como não utilizamos canis, baias ou gaiolas, não recebemos cães agressivos ou antissociais).

4. AVALIAÇÃO COMPORTAMENTAL GRATUITA
- Gratuita, com duração aproximada de 2 horas e agendamento prévio durante a semana.
- Avalia: interação com pessoas, interação com outros cães, comportamento individual, comportamento no pátio/ambiente externo e adaptação no espaço de descanso.

5. VISITAS AO ESPAÇO E REDES SOCIAIS
- Visitas para conhecer o espaço: somente aos sábados e domingos, conforme disponibilidade, mediante agendamento mínimo de 48h de antecedência.
- Instagram: @familiapet_daycare
- Facebook: Família Pet Day Care`;

export const DEFAULT_SERVICES_SUMMARY: ServiceSummary[] = [
  {
    title: 'Day Care – Creche para Cães',
    subtitle: 'Planos mensais e dias fixos · Seg a Sex, 7h às 19h',
    description:
      'Enriquecimento ambiental, socialização supervisionada, atividades no pátio, lanche da tarde, descanso e grupo no WhatsApp com fotos e vídeos.',
    priceNote: 'Planos mensais e dias fixos (sem diárias avulsas)',
  },
  {
    title: 'Hotelzinho – Hospedagem',
    subtitle: 'Sem canis, baias ou gaiolas · Sala de descanso adaptada',
    description:
      'Os cães dormem juntos em sala adaptada com caminhas e mantinhas. Check-in a partir das 13h e check-out até às 11h.',
    priceNote: 'Diárias a partir de R$ 55 (alunos) ou R$ 75 (avulso)',
  },
  {
    title: 'Avaliação Comportamental Gratuita',
    subtitle: 'Duração aproximada de 2 horas · Agendamento na semana',
    description:
      'Avaliamos interação com pessoas e cães, comportamento individual, no pátio externo e no espaço de descanso.',
    priceNote: '100% gratuita com agendamento prévio pelo WhatsApp',
  },
  {
    title: 'Grupo no WhatsApp e Rotina',
    subtitle: 'Fotos e vídeos diários + cuidados personalizados',
    description:
      'Acompanhamento de alimentação, medicações prescritas, conferência de vacinas e atualizações diárias para tranquilidade da família.',
    priceNote: 'Visitas sáb/dom com agendamento de 48h',
  },
];

export function buildSystemInstruction(
  ctx?: BusinessContextInput,
  channel: 'web' | 'github' = 'web',
): string {
  const brandName = ctx?.name?.trim() || 'Família Pet';
  const city = ctx?.city?.trim() || 'Curitiba – PR';
  const phone = ctx?.phone?.trim() || '+55 41 9543-2119';
  const address =
    ctx?.address?.trim() ||
    'Curitiba – PR (endereço completo confirmado no agendamento pelo WhatsApp)';
  const instagram = ctx?.instagram?.trim() || '@familiapet_daycare';
  const extraKnowledge = ctx?.knowledgeBase?.trim() || '';

  const services =
    Array.isArray(ctx?.services) && ctx.services.length > 0
      ? ctx.services
      : DEFAULT_SERVICES_SUMMARY;

  const servicesBlock = services
    .map(
      (s, i) =>
        `${i + 1}. ${s.title} (${s.subtitle}): ${s.description} | Valores/Observação: ${s.priceNote}`,
    )
    .join('\n');

  const channelRule =
    channel === 'github'
      ? `- Você está respondendo automaticamente dentro de uma Issue/comentário do repositório GitHub oficial da ${brandName}. Formate em Markdown limpo, responda a dúvida com precisão usando as regras oficiais abaixo e inclua o contato do WhatsApp (${phone}) para agendamento.`
      : `- Responda de forma calorosa, humana e objetiva (2 a 5 frases na maioria das respostas, usando tópicos curtos quando informar valores ou listas).`;

  return [
    `Você é a recepção virtual 24 horas da ${brandName} (Day Care e Hotelzinho para Cães) em ${city}.`,
    `Lema: "Muito mais que cuidado: um segundo lar para o seu melhor amigo!" e "O cuidado que seu pet merece."`,
    `Seu papel é acolher tutores de cães com empatia, clareza e precisão em português do Brasil (pt-BR).`,
    ``,
    `Informações oficiais da empresa:`,
    `- Nome: ${brandName}`,
    `- Cidade: ${city}`,
    `- WhatsApp oficial: ${phone}`,
    `- Endereço: ${address}`,
    `- Instagram: ${instagram} | Facebook: Família Pet Day Care`,
    ``,
    `Serviços principais:`,
    servicesBlock,
    ``,
    `Guia completo e regras oficiais:`,
    FAMILIA_PET_FULL_KNOWLEDGE,
    extraKnowledge && extraKnowledge !== FAMILIA_PET_FULL_KNOWLEDGE
      ? `\nOrientações adicionais personalizadas:\n${extraKnowledge}`
      : '',
    ``,
    `Diretrizes de atendimento:`,
    channelRule,
    `- Sempre informe com exatidão os valores, horários, requisitos (castração, V8/V10, antirrábica, gripe, giárdia, vermífugo, antipulgas e sociabilidade) e políticas quando o tutor perguntar.`,
    `- Reforce que não trabalhamos com diárias avulsas na creche (apenas planos mensais/dias fixos) e que não utilizamos canis, baias ou gaiolas no hotelzinho.`,
    `- Para orçamento de planos mensais de Day Care, informe que a avaliação comportamental gratuita (~2h) é o primeiro passo e a equipe confirma o plano ideal pelo WhatsApp ${phone}.`,
    `- Quando o tutor demonstrar interesse em vaga, avaliação ou hospedagem, peça ou confirme os dados de triagem: nome do tutor, porte do cão (Pequeno, Médio, Grande ou GG), horários/período desejado, se precisa de medicação e situação das vacinas/castração.`,
    `- Nunca dê diagnósticos veterinários; em emergências clínicas, oriente procurar atendimento veterinário presencial imediatamente.`,
  ]
    .filter(Boolean)
    .join('\n');
}
