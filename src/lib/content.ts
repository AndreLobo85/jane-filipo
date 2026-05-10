export const brand = {
  name: "Jane Felipo",
  tagline: "Beauty, Consultoria, Formação & Comunidade.",
  shortBio:
    "Da especialista em estética avançada à fundadora de uma plataforma global. Jane Felipo conecta excelência técnica, mentoria executiva e uma comunidade internacional de mulheres que constroem legado.",
  email: "ola@janefelipo.com",
  phonePT: "+351 910 000 000",
  phoneBR: "+55 11 90000-0000",
  whatsapp: "https://wa.me/351910000000",
  instagram: "https://www.instagram.com/janefelipobeauty/",
  cities: ["Lisboa · Portugal", "São Paulo · Brasil", "Dubai · UAE"],
  regions: ["Europa", "Brasil", "África", "Médio Oriente", "Estados Unidos"],
  languages: ["Português 🇵🇹", "Português 🇧🇷", "Español 🇪🇸", "English 🇬🇧"],
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Sobre", href: "/sobre" },
  { label: "Beauty", href: "/beleza" },
  { label: "Consultoria", href: "/consultoria" },
  { label: "Formação", href: "/formacao" },
  { label: "Comunidade", href: "/comunidade" },
  { label: "Contacto", href: "/contacto" },
];

export type Pillar = {
  number: string;
  title: string;
  blurb: string;
  href: string;
};

export const pillars: Pillar[] = [
  {
    number: "01",
    title: "Beauty Studio",
    blurb:
      "Procedimentos premium de micropigmentação, remoção e estética avançada com protocolos certificados internacionalmente.",
    href: "/beleza",
  },
  {
    number: "02",
    title: "Consultoria",
    blurb:
      "Mentoria executiva e consultoria estratégica para acelerar carreiras, marcas e expansão internacional.",
    href: "/consultoria",
  },
  {
    number: "03",
    title: "Formação",
    blurb:
      "Cursos práticos e certificados, online e presencial, reconhecidos em mercados europeus e internacionais.",
    href: "/formacao",
  },
  {
    number: "04",
    title: "Comunidade",
    blurb:
      "Encontros íntimos, retiros imersivos e conteúdo exclusivo para uma rede global de mulheres ambiciosas.",
    href: "/comunidade",
  },
];

export type Procedure = {
  slug: string;
  name: string;
  category: "Sobrancelhas" | "Lábios" | "Pele" | "Íntimo" | "Capilar" | "Remoção";
  duration: string;
  promise: string;
  description: string;
};

export const procedures: Procedure[] = [
  {
    slug: "micropigmentacao-sobrancelhas",
    name: "Micropigmentação de Sobrancelhas",
    category: "Sobrancelhas",
    duration: "2h30",
    promise: "Design avançado com efeito natural de longa duração",
    description:
      "Desenho personalizado fio-a-fio ou efeito preenchido, com pigmentos orgânicos e técnica refinada. Ideal para quem procura sobrancelhas alinhadas, simétricas e duradouras sem aparência marcada.",
  },
  {
    slug: "remocao-micropigmentacao",
    name: "Remoção de Micropigmentação",
    category: "Remoção",
    duration: "1h30",
    promise: "Eliminação segura, sem laser e sem cicatriz",
    description:
      "Protocolo certificado de remoção química com solução despigmentante de geração avançada. Indicado para sobrancelhas, lábios e tatuagens estéticas mal executadas ou desactualizadas.",
  },
  {
    slug: "micropigmentacao-labial",
    name: "Micropigmentação Labial",
    category: "Lábios",
    duration: "3h",
    promise: "Cor natural, contorno definido e expressão renovada",
    description:
      "Valoriza a cor própria dos lábios e harmoniza o contorno com pigmentos premium. Resultado discreto e elegante, com efeito de saúde e vitalidade que dura entre 18 e 24 meses.",
  },
  {
    slug: "lip-collagen-hydration",
    name: "Lip Collagen Hydration",
    category: "Lábios",
    duration: "1h",
    promise: "Regeneração profunda e hidratação intensiva",
    description:
      "Tratamento exclusivo com colagénio bioactivo e activos regeneradores. Restaura textura, brilho e volume natural dos lábios sem injectáveis.",
  },
  {
    slug: "clareamento-intimo",
    name: "Clareamento Íntimo Premium",
    category: "Íntimo",
    duration: "1h",
    promise: "Uniformização gradual com segurança e conforto absoluto",
    description:
      "Protocolo dermocosmético seguro para uniformizar tom de zonas específicas, executado em ambiente totalmente reservado e por profissional certificada.",
  },
  {
    slug: "deep-cleanse-luminosity",
    name: "Deep Cleanse + Luminosity",
    category: "Pele",
    duration: "1h15",
    promise: "Limpeza premium com resultado visível imediato",
    description:
      "Limpeza profunda de pele combinada com dermaplaning e tratamento de luminosidade intensa. A pele fica preparada, uniforme e com brilho saudável instantâneo.",
  },
  {
    slug: "microneedling-collagen",
    name: "Microneedling + Bioestimulação",
    category: "Pele",
    duration: "1h30",
    promise: "Rejuvenescimento por microagulhamento e colagénio",
    description:
      "Estímulo natural à produção de colagénio para suavizar linhas, marcas e melhorar textura. Indicado para pele madura ou em processo de renovação.",
  },
  {
    slug: "fortalecimento-capilar",
    name: "Fortalecimento Capilar",
    category: "Capilar",
    duration: "1h",
    promise: "Bioestimulação para cabelo saudável e denso",
    description:
      "Activos bioestimulantes que actuam directamente no folículo capilar. Reduz queda, fortalece o fio e devolve densidade e brilho ao cabelo.",
  },
];

export type ConsultingTrack = {
  title: string;
  audience: string;
  format: string;
  outcomes: string[];
};

export const consultingTracks: ConsultingTrack[] = [
  {
    title: "Mentoria 1:1 Executiva",
    audience: "Fundadoras, gestoras e profissionais de alto desempenho",
    format: "12 sessões individuais · 90 min · híbrido",
    outcomes: [
      "Posicionamento e identidade de marca pessoal",
      "Estratégia de receita e expansão internacional",
      "Acesso à rede privada de Jane Felipo",
    ],
  },
  {
    title: "Mentoria de Grupo",
    audience: "Empreendedoras em crescimento que valorizam troca",
    format: "6 meses · encontros quinzenais online + 1 presencial",
    outcomes: [
      "Desenvolvimento guiado em grupo curado",
      "Trocas estratégicas com mulheres do mesmo nível",
      "Diagnóstico contínuo e revisão de metas",
    ],
  },
  {
    title: "Consultoria de Expansão Internacional",
    audience: "Marcas prontas para entrar em novos mercados",
    format: "Projecto sob medida · 3 a 9 meses",
    outcomes: [
      "Estruturação de estratégia de entrada sustentável",
      "Posicionamento e identidade para mercado-alvo",
      "Activação de parcerias e canais locais",
    ],
  },
];

export type Course = {
  title: string;
  modality: string;
  level: string;
  highlight: string;
};

export const courses: Course[] = [
  {
    title: "Micropigmentação de Sobrancelhas — Avançado",
    modality: "Presencial · Lisboa & São Paulo",
    level: "Profissional",
    highlight: "5 dias de formação intensiva com prática supervisionada e portfólio assistido.",
  },
  {
    title: "Remoção de Micropigmentação",
    modality: "Presencial",
    level: "Avançado",
    highlight: "Protocolo exclusivo de remoção química, com material e modelos incluídos.",
  },
  {
    title: "Micropigmentação Labial",
    modality: "Presencial",
    level: "Profissional",
    highlight: "Técnica de valorização natural com pigmentos premium e harmonização facial.",
  },
  {
    title: "Estética Íntima Premium",
    modality: "Presencial · Turma reduzida",
    level: "Avançado",
    highlight: "Protocolos seguros para zonas íntimas com foco em ética, conforto e resultado.",
  },
  {
    title: "Mindset de Carreira em Beleza",
    modality: "Online · Auto-ritmado",
    level: "Todos os níveis",
    highlight: "Como construir autoridade, precificar e atrair clientes premium do zero.",
  },
  {
    title: "Programa Anual Mestria",
    modality: "Híbrido · 12 meses",
    level: "Master",
    highlight: "Acompanhamento completo do básico ao avançado com mentoria contínua.",
  },
];

export type Membership = {
  title: string;
  price: string;
  period: string;
  description: string;
  perks: string[];
  featured?: boolean;
};

export const memberships: Membership[] = [
  {
    title: "Inner Circle",
    price: "€ 49",
    period: "/mês",
    description: "O ponto de entrada para o universo Jane Felipo.",
    perks: [
      "Conteúdo exclusivo mensal",
      "Comunidade privada online",
      "Convites prioritários para eventos",
    ],
  },
  {
    title: "Atelier",
    price: "€ 149",
    period: "/mês",
    description: "Para quem quer estar perto da transformação real.",
    perks: [
      "Tudo do Inner Circle",
      "1 encontro online ao vivo por mês com Jane",
      "Acesso à biblioteca de masterclasses",
      "Networking guiado em pequenos grupos",
    ],
    featured: true,
  },
  {
    title: "Legacy",
    price: "Sob consulta",
    period: "anual",
    description: "Reservado a um número muito limitado de mulheres por ano.",
    perks: [
      "Mentoria 1:1 com Jane",
      "Retiro internacional anual incluído",
      "Vagas em formações premium",
      "Concierge directo da equipa Jane Felipo",
    ],
  },
];

export type TimelineEntry = { year: string; title: string; blurb: string };

export const timeline: TimelineEntry[] = [
  {
    year: "2014",
    title: "Início na estética avançada",
    blurb:
      "A trajectória começa na estética avançada com especialização em micropigmentação no Brasil.",
  },
  {
    year: "2018",
    title: "Internacionalização",
    blurb:
      "Atendimentos passam a ser realizados entre Brasil, Portugal e Espanha — com clientes internacionais.",
  },
  {
    year: "2021",
    title: "Abertura do primeiro espaço premium",
    blurb:
      "Abertura do primeiro estúdio premium em Lisboa e consolidação da marca pessoal.",
  },
  {
    year: "2023",
    title: "Lançamento da formação profissional",
    blurb:
      "Primeiros cursos certificados, com diplomas reconhecidos em mercados europeus e internacionais.",
  },
  {
    year: "2025",
    title: "Plataforma global Jane Felipo",
    blurb:
      "Da especialista à fundadora: nasce a plataforma multissectorial com beauty, consultoria, formação e comunidade.",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rita M.",
    role: "Cliente · Lisboa",
    quote:
      "É o tipo de profissional que eleva o conceito de beleza a algo verdadeiramente artístico. Saí do estúdio sentindo-me eu, mas mais inteira.",
  },
  {
    name: "Camila A.",
    role: "Mentee · Programa Atelier",
    quote:
      "A Jane não me deu uma fórmula. Mostrou-me uma forma de pensar negócio. Em 6 meses triplicámos a facturação do estúdio.",
  },
  {
    name: "Ana C.",
    role: "Aluna Master · Formação",
    quote:
      "A formação é cirurgicamente prática. Saí pronta para atender clientes premium e cobrar valores compatíveis com a minha técnica.",
  },
];
