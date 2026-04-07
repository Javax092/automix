export const navigationLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Solução", href: "#solucao" },
  { label: "Nichos", href: "#nichos" },
  { label: "Demonstração", href: "#demonstracao" },
  { label: "Planos", href: "#planos" },
  { label: "FAQ", href: "#faq" },
] as const;

export const trustItems = [
  "Estrutura profissional para negócios locais",
  "Visual premium e responsivo",
  "Foco em captação e conversão",
  "Integração com WhatsApp",
  "Experiência pensada para vender",
] as const;

export const painPoints = [
  "Demora para responder e cliente esfria antes do primeiro contato.",
  "Atendimento manual demais, sem processo claro para quem entra.",
  "Mensagens espalhadas no WhatsApp e poucas informações organizadas.",
  "Agendamento confuso, com atrito desnecessário e perda de oportunidades.",
  "Presença digital fraca, sem autoridade para sustentar a venda.",
  "Dependência de indicação porque a estrutura atual não capta todos os dias.",
] as const;

export const niches = [
  {
    title: "Barbearias",
    description:
      "Organize horários, reduza falhas no atendimento e tenha mais agilidade na agenda.",
    benefit: "Menos tempo no improviso e mais horários preenchidos.",
    icon: "Scissors",
  },
  {
    title: "Clínicas estéticas",
    description:
      "Ganhe mais autoridade, facilite o agendamento e melhore sua conversão.",
    benefit: "Primeiro contato mais profissional e cliente mais decidido.",
    icon: "Sparkles",
  },
  {
    title: "Consultórios",
    description:
      "Estruture o primeiro contato e torne o agendamento mais profissional.",
    benefit: "Mais clareza na triagem e menos ruído na jornada do paciente.",
    icon: "Stethoscope",
  },
  {
    title: "Negócios locais",
    description:
      "Capte clientes do Instagram, Google e WhatsApp com mais eficiência.",
    benefit:
      "Mais previsibilidade para negócios que precisam vender todos os dias.",
    icon: "Store",
  },
] as const;

export const benefits = [
  {
    title: "Atendimento automático",
    description:
      "Sua operação responde com mais velocidade e reduz o desperdício de oportunidades logo no primeiro contato.",
    icon: "Bot",
  },
  {
    title: "Agendamento online",
    description:
      "Clientes conseguem avançar sem depender de troca manual de mensagens para cada etapa.",
    icon: "CalendarDays",
  },
  {
    title: "Captação de leads",
    description:
      "Landing pages desenhadas para transformar atenção em intenção real de compra.",
    icon: "Users",
  },
  {
    title: "Integração com WhatsApp",
    description:
      "CTA direto, jornada mais curta e uma entrada comercial clara para o seu time.",
    icon: "MessageCircle",
  },
  {
    title: "Painel administrativo",
    description:
      "Visualize contatos, agenda e pontos críticos da operação com mais controle.",
    icon: "BarChart3",
  },
  {
    title: "Personalização com sua marca",
    description:
      "Tudo alinhado à identidade do negócio para transmitir autoridade e valor percebido.",
    icon: "LayoutTemplate",
  },
] as const;

export const processSteps = [
  {
    title: "O cliente encontra sua página",
    description:
      "Ele chega por anúncio, Instagram, Google ou indicação e encontra uma estrutura que apresenta sua oferta com clareza.",
    number: "01",
  },
  {
    title: "Entende sua oferta e entra em contato",
    description:
      "A página reduz objeções, organiza a comunicação e conduz a ação com muito menos atrito.",
    number: "02",
  },
  {
    title: "Agenda ou chama no WhatsApp",
    description:
      "O próximo passo fica óbvio. Você ganha velocidade comercial e uma operação mais consistente.",
    number: "03",
  },
] as const;

export const pricingPlans = [
  {
    name: "Starter",
    price: "R$400",
    description:
      "Estrutura enxuta para começar com presença profissional e foco em conversão.",
    isPopular: false,
    badge: null,
    ctaLabel: "Receber proposta",
    supportText: null,
    premiumFeatures: null,
    premiumDifferentials: null,
    features: [
      "Landing page profissional",
      "Botão do WhatsApp",
      "Formulário de leads",
      "Copy estratégica",
      "Layout responsivo",
    ],
  },
  {
    name: "Profissional",
    price: "R$880",
    description:
      "Pacote ideal para negócios que querem vender com mais processo e menos improviso.",
    isPopular: true,
    badge: null,
    ctaLabel: "Receber proposta",
    supportText: null,
    premiumFeatures: null,
    premiumDifferentials: null,
    features: [
      "Tudo do Starter",
      "Agendamento integrado",
      "Seções personalizadas",
      "SEO básico",
      "Otimização de conversão",
      "Suporte prioritário",
    ],
  },
  {
    name: "Premium",
    price: "R$1.500",
    description:
      "A estrutura mais completa para transformar sua presença digital em uma operação comercial mais forte, organizada e pronta para crescer.",
    isPopular: false,
    badge: "Para quem quer escalar de verdade",
    ctaLabel: "Quero essa estrutura completa",
    supportText:
      "Para quem quer parar de improvisar e começar a operar com estrutura profissional.",
    premiumFeatures: [
      {
        title: "Automação avançada personalizada",
        description:
          "Fluxos inteligentes pensados para o seu tipo de cliente, reduzindo tempo de resposta e aumentando a conversão.",
      },
      {
        title: "Múltiplos pontos de conversão",
        description:
          "Chamadas para ação distribuídas de forma estratégica ao longo da página para maximizar contatos.",
      },
      {
        title: "Estrutura visual de alto impacto",
        description:
          "Design premium com foco em autoridade, confiança e decisão rápida, elevando a percepção de valor do seu negócio.",
      },
      {
        title: "Onboarding estratégico",
        description:
          "Mapeamento do seu negócio para estruturar a página com foco real em venda e não apenas estética.",
      },
      {
        title: "Acompanhamento inicial",
        description:
          "Ajustes finos após a entrega para melhorar performance e conversão com base no comportamento real dos clientes.",
      },
    ],
    premiumDifferentials: [
      "Estrutura pensada para conversão, não só design",
      "Copy estratégica aplicada ao longo da jornada",
      "Organização do fluxo de atendimento",
      "Direcionamento claro do cliente até a ação",
      "Otimização para dispositivos móveis",
      "Ajustes iniciais baseados em uso real",
    ],
    features: [
      "Tudo do Profissional",
      "Prioridade máxima na construção da oferta",
      "Execução orientada a resultado comercial",
      "Experiência premium do início ao pós-entrega",
    ],
  },
] as const;

export const premiumAudience = [
  "Negócios que querem crescer rápido",
  "Quem já recebe contatos, mas não converte bem",
  "Quem quer profissionalizar o atendimento",
  "Quem quer parar de perder clientes por desorganização",
  "Quem quer previsibilidade de novos clientes",
] as const;

export const premiumObjectionPoints = [
  "Prender atenção",
  "Gerar interesse",
  "Reduzir dúvidas",
  "Direcionar para ação",
] as const;

export const testimonials = [
  {
    name: "Lucas Andrade",
    segment: "Barbearia premium",
    comment:
      "Depois que estruturamos a landing e o atendimento, os contatos chegaram muito mais preparados. A conversa no WhatsApp ficou mais objetiva e a agenda ganhou ritmo.",
    rating: 5,
  },
  {
    name: "Marina Vasconcelos",
    segment: "Clínica estética",
    comment:
      "A página trouxe mais profissionalismo para a marca. O cliente entende melhor o procedimento antes de chamar e isso melhorou bastante nossa conversão.",
    rating: 5,
  },
  {
    name: "Dr. Rafael Tavares",
    segment: "Consultório",
    comment:
      "O maior ganho foi organização. Hoje o primeiro contato já chega mais claro, com menos ruído e com muito menos tempo perdido no atendimento inicial.",
    rating: 5,
  },
  {
    name: "Camila Freitas",
    segment: "Loja local",
    comment:
      "A estrutura ficou com cara de empresa séria. Isso elevou a percepção de valor e ajudou a transformar curiosos em conversas com intenção real de compra.",
    rating: 5,
  },
] as const;

export const faqItems = [
  {
    question: "Em quanto tempo fica pronto?",
    answer:
      "O prazo varia conforme o escopo, mas projetos de entrada costumam ser entregues em poucos dias após alinhamento e materiais.",
  },
  {
    question: "Posso personalizar com minha marca?",
    answer:
      "Sim. Estrutura, copy e identidade visual são ajustadas para refletir o posicionamento do seu negócio.",
  },
  {
    question: "Funciona no celular?",
    answer:
      "Sim. A experiência é desenhada com prioridade mobile para manter leitura, velocidade e conversão em qualquer tela.",
  },
  {
    question: "Tem suporte?",
    answer:
      "Sim. Os planos incluem suporte conforme o nível contratado e acompanhamento inicial para estabilizar a operação.",
  },
  {
    question: "Integra com WhatsApp?",
    answer:
      "Sim. Os fluxos são pensados para levar o lead ao WhatsApp com menos atrito e mais contexto comercial.",
  },
  {
    question: "Posso usar para captar clientes todos os dias?",
    answer:
      "Sim. A estrutura é feita para receber tráfego recorrente e transformar visitas em contatos qualificados com consistência.",
  },
] as const;
