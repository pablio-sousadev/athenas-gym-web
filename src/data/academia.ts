export interface HorarioFuncionamento {
  dias: string;
  diasCurto: string;
  horario: string;
  detalhe: string;
}

export interface BlocoGrade {
  dias: string;
  horarios: string[];
}

export interface ModalidadeColetiva {
  id: string;
  nome: string;
  duracao: string;
  foco: string;
  descricao: string;
  destaque: string;
  grade: BlocoGrade[];
}

export interface PlanoRecorrente {
  id: string;
  nome: string;
  nomeCurto: string;
  subtitulo: string;
  precoInteiro: string;
  precoCentavos: string;
  periodo: string;
  total: string;
  destaque?: string;
  badge?: string;
  beneficios: string[];
  ctaLabel: string;
  whatsappMensagem: string;
}

export interface ServicoAvulso {
  id: string;
  nome: string;
  preco: string;
  descricao: string;
  whatsappMensagem: string;
}

const WHATSAPP_NUMERO = '556137747744';

export function buildWhatsAppUrl(mensagem: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

export const ACADEMIA = {
  nome: 'Athenas Gym',
  nomeCompleto: 'Academia Athenas Gym',
  tagline: 'Disciplina • Foco • Resultados',
  cidade: 'Santo Antônio do Descoberto, GO',
  logradouro: 'Avenida Conceição, 1214',
  complemento: 'Quadra 62, Número 06, Centro',
  referencia: 'Rua da Polyelle',
  enderecoCompleto:
    'Avenida Conceição, 1214, Quadra 62, Número 06, Centro (Rua da Polyelle), Santo Antônio do Descoberto, GO',
  cep: '72900-354',
  telefoneFormatado: '(61) 3774-7744',
  whatsappNumero: WHATSAPP_NUMERO,
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Academia+Athenas+Gym+Avenida+Conceicao+1214+Quadra+62+Centro+Santo+Antonio+do+Descoberto+GO',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Avenida+Conceicao+1214+Quadra+62+Centro+Santo+Antonio+do+Descoberto+GO&output=embed',
  app: {
    appStoreUrl: 'https://apps.apple.com/us/app/athenas-gym/id6756077152',
    googlePlayUrl:
      'https://play.google.com/store/apps/details?id=br.com.w12.athenasgym',
  },
  redes: {
    instagram: 'https://www.instagram.com/athenasgym.ct/',
    instagramHandle: '@athenasgym.ct',
    facebook: 'https://www.facebook.com/athenasgym.ct/',
    youtube: 'https://www.youtube.com/@AthenasGymCT',
  },
  areaTotal: '+1.400 m²',
} as const;

export const HORARIOS_FUNCIONAMENTO: HorarioFuncionamento[] = [
  {
    dias: 'Seg a Sex',
    diasCurto: 'Seg a Sex',
    horario: '05h às 00h',
    detalhe: '19 horas contínuas todos os dias úteis',
  },
  {
    dias: 'Sábado',
    diasCurto: 'Sábado',
    horario: '08h às 16h',
    detalhe: 'Musculação e coletivas de manhã e tarde',
  },
  {
    dias: 'Dom e Feriados',
    diasCurto: 'Dom / Fer.',
    horario: '09h às 13h',
    detalhe: 'Estrutura completa aberta aos domingos',
  },
];

export const ESTRUTURA_FOTOS = [
  {
    id: 'sparda',
    titulo: 'Linha Articulada Sparda',
    area: 'Musculação de alta carga',
    webp: '/images/estrutura-sparda.webp',
    jpg: '/images/estrutura-sparda.jpg',
    width: 1200,
    height: 1600,
    alt: 'Equipamentos articulados Sparda em preto e vermelho no salão principal da Athenas Gym',
  },
  {
    id: 'geral',
    titulo: 'Mais de 1.400 m² climatizados',
    area: 'Salão amplo com iluminação linear',
    webp: '/images/estrutura-geral.webp',
    jpg: '/images/estrutura-geral.jpg',
    width: 960,
    height: 1280,
    alt: 'Vista ampla do salão de musculação da Athenas Gym com pé-direito alto e estrutura metálica',
  },
  {
    id: 'cardio',
    titulo: 'Corredor Cardio Panorâmico',
    area: 'Esteiras profissionais com tela e inclinação',
    webp: '/images/estrutura-cardio.webp',
    jpg: '/images/estrutura-cardio.jpg',
    width: 960,
    height: 1280,
    alt: 'Fileira extensa de esteiras modernas de frente para a área envidraçada da academia',
  },
  {
    id: 'escadas',
    titulo: 'Escadas Simuladoras',
    area: 'Condicionamento e glúteos',
    webp: '/images/estrutura-escadas.webp',
    jpg: '/images/estrutura-escadas.jpg',
    width: 960,
    height: 1280,
    alt: 'Duas escadas simuladoras profissionais posicionadas na zona de cardio da Athenas Gym',
  },
  {
    id: 'pesolivre',
    titulo: 'Zona de Peso Livre',
    area: 'Barras olímpicas, supinos e anilhas',
    webp: '/images/estrutura-pesolivre.webp',
    jpg: '/images/estrutura-pesolivre.jpg',
    width: 960,
    height: 1280,
    alt: 'Área de peso livre com suporte de barras, bancos de supino e anilhas organizadas',
  },
] as const;

export const DIFERENCIAIS_UNIDADE = [
  {
    numero: '01',
    titulo: '+1.400 m² de estrutura',
    descricao:
      'Equipamentos distribuídos com folga entre estações para treinar sem filas mesmo nos horários de pico.',
  },
  {
    numero: '02',
    titulo: 'Ambiente climatizado',
    descricao:
      'Ventilação ampla e climatização planejada para manter conforto térmico das 05h à meia-noite.',
  },
  {
    numero: '03',
    titulo: 'Estacionamento exclusivo',
    descricao:
      'Comodidade e segurança na região central, no coração de Santo Antônio do Descoberto.',
  },
  {
    numero: '04',
    titulo: 'Vestiários modernos',
    descricao:
      'Cabines individuais organizadas para tomar banho e seguir direto para sua rotina.',
  },
  {
    numero: '05',
    titulo: 'Acompanhamento de sala',
    descricao:
      'Professores presentes no salão para ajustar execução, montar ficha e acompanhar sua evolução.',
  },
] as const;

export const MODALIDADES_COLETIVAS: ModalidadeColetiva[] = [
  {
    id: 'funcional',
    nome: 'Funcional',
    duracao: '50 min',
    foco: 'Força integrada e condicionamento',
    descricao:
      'Circuitos dinâmicos que trabalham movimentos naturais como agachar, empurrar, saltar e estabilizar o core. Ideal para ganhar resistência e agilidade no dia a dia.',
    destaque: 'Turmas de manhã, fim de tarde, noite e sábado',
    grade: [
      { dias: 'Seg • Qua • Sex', horarios: ['07h', '17h', '19h'] },
      { dias: 'Ter • Qui', horarios: ['06h', '07h', '19h'] },
      { dias: 'Sábado', horarios: ['09h'] },
    ],
  },
  {
    id: 'danca',
    nome: 'Dança',
    duracao: '50 min',
    foco: 'Alto gasto calórico e ritmo',
    descricao:
      'Coreografias envolventes com músicas atuais que unem expressão corporal, coordenação e condicionamento aeróbico sem monotonia.',
    destaque: 'Horários de segunda a sábado, incluindo duas turmas no sábado',
    grade: [
      { dias: 'Seg • Qua • Sex', horarios: ['08h', '20h'] },
      { dias: 'Ter • Qui', horarios: ['17h', '18h', '20h'] },
      { dias: 'Sábado', horarios: ['10h', '12h'] },
    ],
  },
  {
    id: 'sertanejo-forro',
    nome: 'Sertanejo / Forró',
    duracao: '50 min',
    foco: 'Cardio descontraído e coordenação',
    descricao:
      'Aulas temáticas noturnas para fechar o dia queimando calorias ao ritmo do sertanejo e do forró em ambiente leve e coletivo.',
    destaque: 'Turma fixa às 21h três vezes por semana',
    grade: [{ dias: 'Seg • Qua • Sex', horarios: ['21h'] }],
  },
  {
    id: 'yoga',
    nome: 'Yoga',
    duracao: '50 min',
    foco: 'Mobilidade, respiração e equilíbrio',
    descricao:
      'Prática guiada focada em flexibilidade, controle respiratório, recuperação muscular e redução do estresse. Excelente complemento para quem faz musculação.',
    destaque: 'Aulas às 06h para começar o dia ou 18h para desacelerar',
    grade: [
      { dias: 'Seg • Qua • Sex', horarios: ['06h', '18h'] },
      { dias: 'Sábado', horarios: ['11h'] },
    ],
  },
  {
    id: 'spinning',
    nome: 'Spinning',
    duracao: '50 min',
    foco: 'Ciclismo indoor até 700 kcal/aula',
    descricao:
      'Sala dedicada com bikes profissionais, iluminação imersiva e pulseiras de monitoramento cardíaco para acompanhar sua zona de esforço em tempo real.',
    destaque: 'Reserva rápida pelo App Athenas Gym (vagas por bike)',
    grade: [{ dias: 'Agenda semanal no App', horarios: ['07h', '20h'] }],
  },
];

export const PLANOS_RECORRENTES: PlanoRecorrente[] = [
  {
    id: 'semestral',
    nome: 'Plano Semestral',
    nomeCurto: 'Semestral',
    subtitulo: 'Contrato de 6 meses recorrente',
    precoInteiro: '119',
    precoCentavos: '90',
    periodo: '/mês',
    total: 'Total de R$ 719,40 em 6x recorrente',
    beneficios: [
      'Acesso completo aos +1.400 m² de musculação e cardio',
      'Aulas coletivas inclusas (Funcional, Dança, Yoga e Spinning)',
      'Acesso de seg a sex das 05h às 00h, sáb e domingos',
      'Estacionamento exclusivo e App Athenas Gym',
    ],
    ctaLabel: 'Quero o Plano Semestral',
    whatsappMensagem:
      'Olá! Vi o site da Athenas Gym e quero fazer minha matrícula no Plano Semestral (R$ 119,90/mês).',
  },
  {
    id: 'anual',
    nome: 'Plano Anual',
    nomeCurto: 'Anual',
    subtitulo: 'Contrato de 12 meses recorrente',
    precoInteiro: '109',
    precoCentavos: '90',
    periodo: '/mês',
    total: 'Total de R$ 1.318,80 em 12x recorrente',
    destaque: 'anual',
    badge: 'Mais vantajoso',
    beneficios: [
      'Melhor custo mensal para treino contínuo o ano inteiro',
      'Musculação Sparda, zona cardio e peso livre sem restrição de horário',
      'Todas as coletivas: Funcional, Dança, Sertanejo/Forró, Yoga e Spinning',
      'Reserva de aulas, ficha e check-in direto pelo App oficial',
    ],
    ctaLabel: 'Quero o Plano Anual',
    whatsappMensagem:
      'Olá! Vi o site da Athenas Gym e quero fazer minha matrícula no Plano Anual (R$ 109,90/mês).',
  },
  {
    id: 'itelecom',
    nome: 'Convênio iTELECOM',
    nomeCurto: 'iTELECOM',
    subtitulo: 'Exclusivo para clientes iTELECOM (6 meses)',
    precoInteiro: '99',
    precoCentavos: '90',
    periodo: '/mês',
    total: 'Total de R$ 599,40 em 6x recorrente',
    badge: 'Parceria corporativa',
    beneficios: [
      'Tarifa especial mediante comprovação de vínculo iTELECOM',
      'Mesma estrutura completa de +1.400 m² e coletivas',
      'Acesso em todos os horários de funcionamento da unidade',
      'Ativação rápida na recepção ou pelo WhatsApp',
    ],
    ctaLabel: 'Ativar Convênio iTELECOM',
    whatsappMensagem:
      'Olá! Sou cliente iTELECOM e quero ativar minha matrícula no convênio de R$ 99,90/mês na Athenas Gym.',
  },
];

export const SERVICOS_AVULSOS: ServicoAvulso[] = [
  {
    id: 'diaria',
    nome: 'Diária (Day Use)',
    preco: 'R$ 35,00',
    descricao: 'Acesso avulso à estrutura completa por um dia.',
    whatsappMensagem:
      'Olá! Gostaria de agendar uma Diária (R$ 35,00) na Academia Athenas Gym.',
  },
  {
    id: 'bioimpedancia',
    nome: 'Avaliação Bioimpedância',
    preco: 'R$ 30,00',
    descricao: 'Análise rápida de percentual de gordura e massa magra.',
    whatsappMensagem:
      'Olá! Quero agendar uma Avaliação Física por Bioimpedância (R$ 30,00) na Athenas Gym.',
  },
  {
    id: 'dobras',
    nome: 'Avaliação Dobras Cutâneas',
    preco: 'R$ 60,00',
    descricao: 'Avaliação antropométrica detalhada para metas de treino.',
    whatsappMensagem:
      'Olá! Quero agendar uma Avaliação Física por Dobras Cutâneas (R$ 60,00) na Athenas Gym.',
  },
];
