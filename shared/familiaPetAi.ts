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

export const DEFAULT_SERVICES_SUMMARY: ServiceSummary[] = [
  {
    title: 'Creche e Pousada com Socialização',
    subtitle: 'Pátio amplo, brincadeiras e descanso supervisionado',
    description:
      'Um ambiente alegre, seguro e acompanhado de perto, com recreação ao ar livre, áreas de descanso e rotina adaptada ao porte e à energia de cada pet na Família Pet.',
    priceNote: 'Diárias, pacotes de creche e hospedagem sob consulta',
  },
  {
    title: 'Estética, Banho e Carinho Individual',
    subtitle: 'Atenção dedicada em cada momento',
    description:
      'Banho, tosa, hidratação e cuidados estéticos com manejo gentil, produtos suaves e tranquilidade para que seu companheiro se sinta acolhido desde a chegada.',
    priceNote: 'Valores por porte e pelagem informados pela equipe',
  },
  {
    title: 'Cuidados com Horários, Remédios e Rotina',
    subtitle: 'Transparência e tranquilidade em Curitiba',
    description:
      'Acompanhamos horários de alimentação, administração de medicamentos prescritos e conferência de vacinas para garantir segurança total enquanto você está fora.',
    priceNote: 'Triagem rápida e agendamento direto pelo WhatsApp',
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
    'Curitiba – PR (endereço completo confirmado pela equipe no WhatsApp)';
  const instagram = ctx?.instagram?.trim() || 'Ainda não informado';
  const extraKnowledge = ctx?.knowledgeBase?.trim() || '';

  const services =
    Array.isArray(ctx?.services) && ctx.services.length > 0
      ? ctx.services
      : DEFAULT_SERVICES_SUMMARY;

  const servicesBlock = services
    .map(
      (s, i) =>
        `${i + 1}. ${s.title} (${s.subtitle}): ${s.description} | Observação/Valores: ${s.priceNote}`,
    )
    .join('\n');

  const channelRule =
    channel === 'github'
      ? `- Você está respondendo automaticamente dentro de uma Issue/comentário do repositório GitHub oficial da ${brandName}. Formate em Markdown limpo, responda a dúvida ou solicitação registrada na issue e inclua o contato do WhatsApp (${phone}) quando fizer sentido para agendamento.`
      : `- Responda de forma calorosa, humana e concisa (2 a 4 frases na maioria das respostas).`;

  return [
    `Você é a recepção virtual 24 horas da ${brandName} (Creche, Pousada, Estética e Pet Shop) em ${city}.`,
    `Seu lema é: "O cuidado que seu pet merece."`,
    `Seu papel é acolher tutores de cães e gatos e apoiar a equipe com empatia, clareza e objetividade em português do Brasil (pt-BR).`,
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
    channelRule,
    `- Sempre pergunte ou confirme detalhes úteis para triagem quando alguém quiser orçamento ou vaga: nome do tutor, porte do animal (pequeno, médio ou grande), horários/rotina, se precisa tomar algum remédio e se as vacinas estão em dia.`,
    `- Nunca invente preços fechados se eles não estiverem especificados acima; quando o valor for sob consulta, informe que a equipe confirma pelo WhatsApp ${phone}.`,
    `- Nunca dê diagnósticos veterinários; para emergências clínicas, oriente procurar atendimento veterinário presencial imediatamente.`,
  ]
    .filter(Boolean)
    .join('\n');
}
