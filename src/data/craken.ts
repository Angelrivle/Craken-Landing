export const SERVER = {
  name: 'Craken Network',
  shortName: 'CRAKEN',
  tagline: 'La experiencia definitiva de Minecraft Survival y Eventos.',
  footerTagline: 'Servidor de Minecraft Java y Bedrock: survival, eventos y buen rollo.',
  ip: 'play.craken.fun',
  bedrockPort: '19132',
  discordUrl: 'https://discord.gg/zuMT7bZD48',
  discordInviteCode: 'zuMT7bZD48',
  maxPlayersFallback: 500,
  year: 2026,
} as const;

export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'como-entrar', label: 'Cómo entrar', href: '#como-entrar' },
  { id: 'modalidades', label: 'Modalidades', href: '#modalidades' },
  { id: 'staff', label: 'Staff', href: '#staff' },
  { id: 'votar', label: 'Votar', href: '#votar' },
  { id: 'reglas', label: 'Reglas', href: '#reglas' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
] as const;

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: 'devices' | 'party' | 'users' | 'lifebuoy';
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'crossplay',
    title: 'Java y Bedrock',
    description: 'Entra con la edición que tengas. La IP es la misma para las dos.',
    badge: 'Crossplay',
    icon: 'devices',
  },
  {
    id: 'events',
    title: 'Eventos',
    description: 'Siempre intentamos tener algo en marcha. Lo avisamos por Discord.',
    badge: 'Comunidad',
    icon: 'party',
  },
  {
    id: 'community',
    title: 'Comunidad',
    description: 'Gente con ganas de jugar y un Discord donde casi siempre hay alguien.',
    badge: 'Activa 24/7',
    icon: 'users',
  },
  {
    id: 'staff',
    title: 'Staff cercano',
    description: 'Si tienes un problema, escríbenos y lo miramos.',
    badge: 'Soporte rápido',
    icon: 'lifebuoy',
  },
];

export interface ModalityItem {
  id: string;
  name: string;
  tag: string;
  description: string;
  highlights: string[];
  accent: 'emerald' | 'cyan';
  icon: 'trees' | 'trophy';
}

export const MODALITIES: ModalityItem[] = [
  {
    id: 'survival',
    name: 'Survival',
    tag: 'Modalidad Principal',
    description:
      'Un mundo compartido para construir, explorar y sobrevivir con tu gente. Empiezas de cero y llegas hasta donde quieras.',
    highlights: ['Mundo compartido', 'Construcción y exploración', 'Java & Bedrock'],
    accent: 'emerald',
    icon: 'trees',
  },
  {
    id: 'eventos',
    name: 'Eventos',
    tag: 'Competiciones',
    description:
      'Montamos eventos y competiciones con premios para la comunidad. Los anunciamos por Discord, así que pásate por ahí.',
    highlights: ['Premios para la comunidad', 'Dinámicas especiales', 'Avisos en Discord'],
    accent: 'cyan',
    icon: 'trophy',
  },
];

export interface StaffMember {
  name: string;
  skin: string;
  role: string;
}

export interface StaffTier {
  tier: string;
  color: string;
  bg: string;
  border: string;
  dot: string;
  members: StaffMember[];
}

export const STAFF_TIERS: StaffTier[] = [
  {
    tier: 'Fundador',
    color: 'text-cyan-700',
    bg: 'bg-cyan-500/12',
    border: 'border-cyan-500/25',
    dot: 'bg-cyan-500',
    members: [
      { name: 'SrManuS', skin: 'zeacch', role: 'Fundador' },
      { name: 'RewoxG', skin: 'RewoxG', role: 'Fundador' },
    ],
  },
  {
    tier: 'Codueño',
    color: 'text-blue-700',
    bg: 'bg-blue-500/12',
    border: 'border-blue-500/25',
    dot: 'bg-blue-500',
    members: [
      { name: 'Zafiro93', skin: 'Zafiro93', role: 'Codueño' },
      { name: 'comoayer', skin: 'kaka', role: 'Codueño' },
    ],
  },
  {
    tier: 'Manager',
    color: 'text-indigo-700',
    bg: 'bg-indigo-500/12',
    border: 'border-indigo-500/25',
    dot: 'bg-indigo-500',
    members: [{ name: 'jhojan', skin: 'jhojan', role: 'Manager' }],
  },
  {
    tier: 'Dev',
    color: 'text-teal-700',
    bg: 'bg-teal-500/12',
    border: 'border-teal-500/25',
    dot: 'bg-teal-500',
    members: [
      { name: 'S4LPICON', skin: 'S4LPICON', role: 'Dev' },
      { name: 'cuac_xdpe', skin: 'cuac_xdpe', role: 'Dev' },
      { name: 'zMari4', skin: 'zMari4', role: 'Dev' },
    ],
  },
  {
    tier: 'Configurador',
    color: 'text-sky-700',
    bg: 'bg-sky-500/12',
    border: 'border-sky-500/25',
    dot: 'bg-sky-500',
    members: [{ name: 'ImCChi', skin: 'ImCChi', role: 'Configurador' }],
  },
  {
    tier: 'Ayudante',
    color: 'text-emerald-700',
    bg: 'bg-emerald-500/12',
    border: 'border-emerald-500/25',
    dot: 'bg-emerald-500',
    members: [{ name: 'xZarex', skin: 'xZarex', role: 'Ayudante' }],
  },
];

export const TOTAL_STAFF = STAFF_TIERS.reduce((acc, t) => acc + t.members.length, 0);

export interface RuleItem {
  number: string;
  title: string;
  description: string;
  icon: 'handshake' | 'ban' | 'shield' | 'megaphone';
}

export const RULES: RuleItem[] = [
  {
    number: '01',
    title: 'Sé buena gente',
    description: 'Respeta a los demás jugadores y al staff. Cero insultos y cero acoso.',
    icon: 'handshake',
  },
  {
    number: '02',
    title: 'Nada de trampas',
    description: 'Hacks, mods con ventaja y aprovecharse de bugs están prohibidos.',
    icon: 'ban',
  },
  {
    number: '03',
    title: 'Lo ajeno se respeta',
    description: 'No destruyas ni robes las construcciones de otros jugadores.',
    icon: 'shield',
  },
  {
    number: '04',
    title: 'Sin spam',
    description: 'Nada de spam ni de publicidad de otros servidores.',
    icon: 'megaphone',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: '¿Puedo entrar con Java y con Bedrock?',
    answer:
      'Sí, entran las dos ediciones. La IP es la misma: play.craken.fun (en Bedrock usa el puerto por defecto 19132).',
  },
  {
    question: '¿Cómo consigo un rango?',
    answer:
      'Los rangos están en la tienda. Si tienes dudas antes de comprar, pregúntanos en el Discord.',
  },
  {
    question: '¿Cómo aviso de un problema o de un jugador?',
    answer:
      'Escríbenos por el Discord y habla con alguien del staff. Lo revisamos lo antes posible.',
  },
  {
    question: '¿Qué pasa si incumplo las reglas?',
    answer:
      'Depende de lo que haya pasado: puede ir desde un aviso hasta un ban. Si crees que ha sido un error, habla con el staff.',
  },
];
