import type { AiDifficulty } from '@/games/difficulty';

export type GameAvailability = 'Disponível' | 'Em breve' | 'Em desenvolvimento';

export interface GameSetupOption {
  /** Nome do parâmetro na URL (ex.: grade, relogio, meta, variante). */
  id: string;
  label: string;
  choices: Array<{ value: string; label: string }>;
  defaultValue: string;
}

export type GameCategory = 'Tabuleiro' | 'Estratégia' | 'Lógica' | 'Cartas' | 'Palavras';

export interface GameCatalogItem {
  id: string;
  slug: string;
  name: string;
  category: GameCategory;
  description: string;
  players: string;
  modalities: string[];
  supportsOnline: boolean;
  supportsOffline: boolean;
  status: GameAvailability;
  featured?: boolean;
  accentFrom: string;
  accentTo: string;
  recentProgress?: string;
  /** Quantidades de jogadores oferecidas em cada modo, quando o jogo permite. */
  playerOptions?: {
    ai?: number[];
    local?: number[];
    online?: number[];
  };
  /** Níveis de dificuldade da IA oferecidos na preparação da partida. */
  aiLevels?: AiDifficulty[];
  /** Regras extras escolhidas antes da partida (grade, relógio, meta, variante...). */
  setupOptions?: GameSetupOption[];
}

export interface RoomItem {
  id: string;
  name: string;
  gameId: string;
  gameName: string;
  mode: 'Gratuita' | 'Premium' | 'Competitiva (Demo)';
  creator: string;
  playersCurrent: number;
  playersMax: number;
  isPrivate: boolean;
  status: 'Aguardando' | 'Em andamento';
}

export interface FriendItem {
  id: string;
  name: string;
  tag: string;
  level: number;
  online: boolean;
  activity: string;
  premiumFrame?: boolean;
}

export interface TournamentItem {
  id: string;
  name: string;
  gameName: string;
  format: string;
  participants: string;
  startsIn: string;
  status: 'Inscrições abertas' | 'Em andamento' | 'Encerrado';
  entryType: string;
}

export interface StoreItem {
  id: string;
  name: string;
  category: string;
  rarity: 'Comum' | 'Raro' | 'Épico' | 'Lendário';
  priceCoins: number;
  description: string;
}

export interface NotificationItem {
  id: string;
  type: 'Convite' | 'Torneio' | 'Conquista' | 'Sistema';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaPath: string;
}

export const DEMO_USER = {
  id: 'usr-starker-01',
  name: 'Jogador Starker',
  handle: '@starker_club',
  title: 'Estrategista',
  level: 14,
  xp: 2840,
  xpNext: 3500,
  virtualCoins: 1450,
  matchesPlayed: 48,
  wins: 31,
  favoriteGames: ['Dominó', 'Xadrez', 'Jogo da Velha'],
  isDemo: true,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-offline',
    badge: 'WEB + ANDROID OFFLINE',
    title: 'Jogue mesmo sem conexão com a internet',
    subtitle:
      'Motores locais contra inteligência artificial ou dois jogadores no mesmo aparelho com progresso salvo.',
    ctaLabel: 'Abrir Catálogo',
    ctaPath: '/jogos',
  },
  {
    id: 'slide-store',
    badge: 'STARKER STORE',
    title: 'Personalize seu perfil, molduras e tabuleiros',
    subtitle:
      'Use moedas virtuais conquistadas em missões e partidas para colecionar itens cosméticos exclusivos.',
    ctaLabel: 'Visitar Loja',
    ctaPath: '/loja',
  },
];

export const GAMES_CATALOG: GameCatalogItem[] = [
  {
    id: 'domino',
    slug: 'domino',
    name: 'Dominó',
    category: 'Tabuleiro',
    description: 'Individual ou duplas com regras configuráveis, salas privadas e histórico.',
    players: '2 a 4 jogadores',
    modalities: ['Individual', 'Duplas', 'Contra IA', 'Salas Privadas'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    featured: true,
    accentFrom: '#173A78',
    accentTo: '#0A183D',
    recentProgress: 'Última partida vs IA • 75 pts',
    playerOptions: { ai: [2, 3, 4], online: [2, 3, 4] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'meta',
        label: 'Meta de pontos',
        choices: [
          { value: '50', label: '50 pontos' },
          { value: '100', label: '100 pontos' },
        ],
        defaultValue: '50',
      },
    ],
  },
  {
    id: 'xadrez',
    slug: 'xadrez',
    name: 'Xadrez',
    category: 'Estratégia',
    description: 'Partidas clássicas ou rápidas com relógio, histórico de lances e ranking.',
    players: '2 jogadores',
    modalities: ['Contra IA', 'Rápido 5+0', 'Clássico', 'Multiplayer'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    featured: true,
    accentFrom: '#1F488E',
    accentTo: '#0F2A5A',
    recentProgress: 'Modo Rápido • Abertura Ruy Lopez',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'relogio',
        label: 'Relógio',
        choices: [
          { value: '5+0', label: 'Rápido 5+0' },
          { value: '10+0', label: 'Clássico 10+0' },
        ],
        defaultValue: '5+0',
      },
    ],
  },
  {
    id: 'jogo-da-velha',
    slug: 'jogo-da-velha',
    name: 'Jogo da Velha',
    category: 'Lógica',
    description: 'Partidas instantâneas contra IA inteligente, 2 jogadores locais ou salas.',
    players: '2 jogadores',
    modalities: ['Contra IA', '2 Jogadores Local', 'Multiplayer'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    featured: true,
    accentFrom: '#19407E',
    accentTo: '#0A183D',
    recentProgress: 'Jogável agora no modo Offline!',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'variante',
        label: 'Tabuleiro',
        choices: [
          { value: 'classico', label: 'Clássico 3×3' },
          { value: 'super', label: 'Super Velha 9×9' },
        ],
        defaultValue: 'classico',
      },
    ],
  },
  {
    id: 'pontos-e-quadrados',
    slug: 'pontos-e-quadrados',
    name: 'Pontos e Quadrados',
    category: 'Lógica',
    description: 'Conecte pontos estrategicamente para fechar mais quadrados que seu rival.',
    players: '2 jogadores',
    modalities: ['Modo Local', 'Contra IA', 'Multiplayer'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    featured: true,
    accentFrom: '#16386F',
    accentTo: '#0B1D47',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'grade',
        label: 'Tamanho da grade',
        choices: [
          { value: '3', label: '3×3 Rápido' },
          { value: '4', label: '4×4 Clássico' },
          { value: '5', label: '5×5 Estratégico' },
          { value: '6', label: '6×6 Mestre' },
        ],
        defaultValue: '4',
      },
    ],
  },
  {
    id: 'damas',
    slug: 'damas',
    name: 'Damas Clássicas',
    category: 'Tabuleiro',
    description: 'Tabuleiro 8x8 com captura obrigatória configurável e torneios rápidos.',
    players: '2 jogadores',
    modalities: ['Contra IA', 'Local', 'Multiplayer'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'ligar-4',
    slug: 'ligar-4',
    name: 'Ligar 4',
    category: 'Estratégia',
    description: 'Solte peças nas colunas e alinhe quatro antes do rival, contra a IA ou em duelo local.',
    players: '2 jogadores',
    modalities: ['Contra IA', '2 Jogadores Local', 'Multiplayer'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    featured: true,
    accentFrom: '#16386F',
    accentTo: '#0A183D',
    recentProgress: 'Jogável agora no modo Offline!',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'reversi',
    slug: 'reversi',
    name: 'Reversi',
    category: 'Tabuleiro',
    description: 'Cerque peças do rival para virá-las e termine a partida com mais peças no tabuleiro 8×8.',
    players: '2 jogadores',
    modalities: ['Contra IA', '2 Jogadores Local', 'Multiplayer'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    featured: true,
    accentFrom: '#14532D',
    accentTo: '#081331',
    recentProgress: 'Jogável agora no modo Offline!',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'batalha-naval',
    slug: 'batalha-naval',
    name: 'Batalha Naval',
    category: 'Estratégia',
    description: 'Posicione sua frota e descubra coordenadas adversárias em turnos táticos.',
    players: '2 jogadores',
    modalities: ['Contra IA', 'Salas Privadas'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em desenvolvimento',
    accentFrom: '#143366',
    accentTo: '#0A183D',
  },
  {
    id: 'memoria',
    slug: 'memoria',
    name: 'Memória Tática',
    category: 'Lógica',
    description: 'Desafios cronometrados para treinar foco e velocidade de associação.',
    players: '1 a 2 jogadores',
    modalities: ['Solo Offline', 'Duelo'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#143366',
    accentTo: '#0A183D',
  },
  {
    id: 'quiz-starker',
    slug: 'quiz-starker',
    name: 'Quiz Arena',
    category: 'Palavras',
    description: 'Desafios temáticos de conhecimentos gerais em rodadas rápidas.',
    players: '2 a 8 jogadores',
    modalities: ['Salas Públicas', 'Eventos'],
    supportsOnline: true,
    supportsOffline: false,
    status: 'Em desenvolvimento',
    accentFrom: '#143366',
    accentTo: '#0A183D',
  },
  {
    id: 'cartas-starker',
    slug: 'cartas-starker',
    name: 'Cartas Starker',
    category: 'Cartas',
    description: 'Jogo de cartas com regras autorais do clube, sem elementos de cassino.',
    players: '2 a 4 jogadores',
    modalities: ['Clássico', 'Duplas'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em desenvolvimento',
    accentFrom: '#143366',
    accentTo: '#0A183D',
  },
  {
    id: 'uno-starker',
    slug: 'uno-starker',
    name: 'UNO Starker',
    category: 'Cartas',
    description: 'Combine cor ou número, use coringas e seja o primeiro a esvaziar a mão.',
    players: '2 jogadores',
    modalities: ['Contra IA', 'Salas'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [2] },
  },
  {
    id: 'truco',
    slug: 'truco',
    name: 'Truco do Clube',
    category: 'Cartas',
    description: 'Truco Paulista simplificado com rodadas, pedidos de truco e disputa até 12 pontos.',
    players: '2 jogadores',
    modalities: ['Contra IA', 'Local'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [2] },
  },
  {
    id: 'vinte-e-um',
    slug: 'vinte-e-um',
    name: '21 Blackjack',
    category: 'Cartas',
    description: 'Chegue perto de 21 sem estourar e vença a banca no melhor estilo clube.',
    players: '1 jogador',
    modalities: ['Solo', 'Contra Banca'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [1] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'pares-de-3',
    slug: 'pares-de-3',
    name: 'Pares de 3',
    category: 'Cartas',
    description: 'Compre e descarte cartas para formar 3 pares antes do adversário.',
    players: '2 jogadores',
    modalities: ['Contra IA', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [2], local: [2] },
  },
];

export const INITIAL_ROOMS: RoomItem[] = [
  {
    id: 'rm-101',
    name: 'Mesa Clássica de Dominó',
    gameId: 'domino',
    gameName: 'Dominó',
    mode: 'Gratuita',
    creator: 'Lucas M.',
    playersCurrent: 3,
    playersMax: 4,
    isPrivate: false,
    status: 'Aguardando',
  },
  {
    id: 'rm-102',
    name: 'Xadrez Rápido 5+0',
    gameId: 'xadrez',
    gameName: 'Xadrez',
    mode: 'Premium',
    creator: 'Helena R.',
    playersCurrent: 1,
    playersMax: 2,
    isPrivate: false,
    status: 'Aguardando',
  },
  {
    id: 'rm-103',
    name: 'Desafio Pontos & Quadrados',
    gameId: 'pontos-e-quadrados',
    gameName: 'Pontos e Quadrados',
    mode: 'Competitiva (Demo)',
    creator: 'Rafael S.',
    playersCurrent: 1,
    playersMax: 2,
    isPrivate: true,
    status: 'Aguardando',
  },
];

export const ONLINE_FRIENDS: FriendItem[] = [
  {
    id: 'fr-1',
    name: 'Marina Costa',
    tag: '#4821',
    level: 19,
    online: true,
    activity: 'No lobby de Xadrez',
    premiumFrame: true,
  },
  {
    id: 'fr-2',
    name: 'Pedro Alves',
    tag: '#1190',
    level: 12,
    online: true,
    activity: 'Disponível para Dominó',
  },
  {
    id: 'fr-3',
    name: 'Camila Duarte',
    tag: '#7704',
    level: 22,
    online: true,
    activity: 'Em torneio Arena',
    premiumFrame: true,
  },
  {
    id: 'fr-4',
    name: 'Bruno Teixeira',
    tag: '#3055',
    level: 8,
    online: false,
    activity: 'Visto há 2h',
  },
];

export const FEATURED_TOURNAMENTS: TournamentItem[] = [
  {
    id: 'trn-1',
    name: 'Taça Starker de Dominó',
    gameName: 'Dominó',
    format: 'Eliminatória • 16 jogadores',
    participants: '12 / 16',
    startsIn: 'Hoje • 20:00 (Demo)',
    status: 'Inscrições abertas',
    entryType: 'Inscrição gratuita',
  },
  {
    id: 'trn-2',
    name: 'Liga Estratégica de Xadrez',
    gameName: 'Xadrez',
    format: 'Pontos corridos • 8 rodadas',
    participants: '24 / 32',
    startsIn: 'Em andamento',
    status: 'Em andamento',
    entryType: 'Evento do Clube',
  },
];

export const FEATURED_STORE_ITEMS: StoreItem[] = [
  {
    id: 'st-1',
    name: 'Moldura Coroa Dourada',
    category: 'Molduras',
    rarity: 'Épico',
    priceCoins: 650,
    description: 'Realce metálico dourado ao redor do seu avatar em lobbies e rankings.',
  },
  {
    id: 'st-2',
    name: 'Tabuleiro Marinho Imperial',
    category: 'Temas de tabuleiro',
    rarity: 'Lendário',
    priceCoins: 1200,
    description: 'Tema exclusivo azul-marinho e ouro para partidas de Xadrez e Dominó.',
  },
  {
    id: 'st-3',
    name: 'Emblema Estrategista S',
    category: 'Emblemas',
    rarity: 'Raro',
    priceCoins: 350,
    description: 'Distintivo exibido ao lado do nome na comunidade STARKER.',
  },
];

export const NEWS_UPDATES = [
  {
    id: 'news-1',
    tag: 'PLATAFORMA',
    title: 'Identidade oficial STARKER GAMES implementada',
    summary: 'Design System azul-marinho & dourado preparado para Web e Android via Capacitor.',
  },
  {
    id: 'news-2',
    tag: 'OFFLINE',
    title: 'Motor local de Jogo da Velha já jogável',
    summary: 'Desafie a inteligência artificial ou jogue localmente sem depender de internet.',
  },
  {
    id: 'news-3',
    tag: 'SEGURANÇA',
    title: 'Proteção de menores e transparência financeira',
    summary: 'Moedas virtuais separadas de funções comerciais; operações reais desativadas nesta etapa.',
  },
];

// ---------------------------------------------------------------------------
// Coleções do Menu Jogos (cards que agrupam os jogos por família)
// ---------------------------------------------------------------------------

export type GameCollectionIcon =
  | 'board'
  | 'cards'
  | 'retro'
  | 'logic'
  | 'misc'
  | 'party'
  | 'words'
  | 'puzzle'
  | 'business'
  | 'solo';

export interface GameCollectionItem {
  id: string;
  name: string;
  /** Slug usado para arte e para abrir o jogo real no catálogo, quando existir. */
  slug?: string;
  status: GameAvailability;
  players: string;
  modalities: string[];
}

export interface GameCollection {
  id: string;
  name: string;
  tagline: string;
  icon: GameCollectionIcon;
  items: GameCollectionItem[];
}

export const GAME_COLLECTIONS: GameCollection[] = [
  {
    id: 'tabuleiro',
    name: 'Tabuleiro Clássico',
    tagline: 'Clássicos de mesa para jogar sozinho, no mesmo aparelho ou online.',
    icon: 'board',
    items: [
      { id: 'domino', name: 'Dominó', slug: 'domino', status: 'Disponível', players: '2 a 4 jogadores', modalities: ['Solo', 'Local', 'Online'] },
      { id: 'xadrez', name: 'Xadrez', slug: 'xadrez', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local', 'Online'] },
      { id: 'damas', name: 'Damas Clássicas', slug: 'damas', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local', 'Online'] },
      { id: 'reversi', name: 'Reversi', slug: 'reversi', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local', 'Online'] },
    ],
  },
  {
    id: 'cartas',
    name: 'Cartas & Baralho',
    tagline: 'Jogos de baralho, blefe e rodadas com amigos ao redor da mesa.',
    icon: 'cards',
    items: [
      { id: 'uno-starker', name: 'UNO Starker', slug: 'uno-starker', status: 'Disponível', players: '2 jogadores hoje · 2 a 10 planejado', modalities: ['Solo', 'Online'] },
      { id: 'cartas-starker', name: 'Cartas Starker', slug: 'cartas-starker', status: 'Em desenvolvimento', players: '2 a 4 jogadores', modalities: ['Local', 'Online'] },
      { id: 'truco', name: 'Truco do Clube', slug: 'truco', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'vinte-e-um', name: '21 Blackjack', slug: 'vinte-e-um', status: 'Disponível', players: '1 jogador', modalities: ['Solo'] },
      { id: 'pares-de-3', name: 'Pares de 3', slug: 'pares-de-3', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local'] },
    ],
  },
  {
    id: 'retro',
    name: 'Retrô & Videogames Antigos',
    tagline: 'Homenagem aos videogames clássicos: PS1, PS2, Nintendo e Mega Drive.',
    icon: 'retro',
    items: [
      { id: 'retro-ps1', name: 'Clássicos PS1', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-ps2', name: 'Clássicos PS2', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-n64', name: 'Nintendo 64', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-snes', name: 'Super Nintendo', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-mega', name: 'Mega Drive', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
    ],
  },
  {
    id: 'logica',
    name: 'Lógica & Raciocínio',
    tagline: 'Desafios rápidos para treinar a mente, sozinho ou em duelo.',
    icon: 'logic',
    items: [
      { id: 'jogo-da-velha', name: 'Jogo da Velha', slug: 'jogo-da-velha', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local', 'Online'] },
      { id: 'pontos-e-quadrados', name: 'Pontos e Quadrados', slug: 'pontos-e-quadrados', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local', 'Online'] },
      { id: 'memoria', name: 'Memória Tática', slug: 'memoria', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
    ],
  },
  {
    id: 'diversos',
    name: 'Diversos & Arena',
    tagline: 'Estratégia, conhecimento e desafios que fogem das categorias tradicionais.',
    icon: 'misc',
    items: [
      { id: 'batalha-naval', name: 'Batalha Naval', slug: 'batalha-naval', status: 'Em desenvolvimento', players: '2 jogadores', modalities: ['Solo', 'Online'] },
      { id: 'quiz-starker', name: 'Quiz Arena', slug: 'quiz-starker', status: 'Em desenvolvimento', players: '2 a 8 jogadores', modalities: ['Online'] },
    ],
  },
  {
    id: 'festa',
    name: 'Festa & Blefe',
    tagline: 'Rodadas de grupo, mentiras divertidas e muita conversa para 3 a 12 jogadores.',
    icon: 'party',
    items: [
      { id: 'quem-esta-mentindo', name: 'Quem Está Mentindo?', status: 'Em breve', players: '3 a 8 jogadores', modalities: ['Local', 'Online'] },
      { id: 'mimica', name: 'Mímica Starker', status: 'Em breve', players: '4 a 10 jogadores', modalities: ['Local', 'Online'] },
      { id: 'impostor', name: 'Impostor', status: 'Em breve', players: '4 a 12 jogadores', modalities: ['Local', 'Online'] },
      { id: 'eu-nunca', name: 'Eu Nunca Starker', status: 'Em breve', players: '3 a 10 jogadores', modalities: ['Local'] },
    ],
  },
  {
    id: 'palavras',
    name: 'Palavras',
    tagline: 'Forca, stop e cruzadas para quem gosta de desafiar o vocabulário.',
    icon: 'words',
    items: [
      { id: 'forca', name: 'Forca Starker', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'stop', name: 'Stop / Adedonha', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
      { id: 'caca-palavras', name: 'Caça-palavras', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'palavras-cruzadas', name: 'Palavras Cruzadas', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
    ],
  },
  {
    id: 'puzzle-arcade',
    name: 'Puzzle & Arcade',
    tagline: 'Desafios rápidos e viciantes, do raciocínio puro à ação clássica.',
    icon: 'puzzle',
    items: [
      { id: '2048', name: '2048 Starker', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'ligar-4', name: 'Ligar 4', slug: 'ligar-4', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local', 'Online'] },
      { id: 'quebra-cabeca', name: 'Quebra-cabeça Deslizante', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'snake', name: 'Snake Starker', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'pong', name: 'Pong Estilizado', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'sudoku', name: 'Sudoku Starker', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
    ],
  },
  {
    id: 'imobiliario',
    name: 'Imobiliário & Negócios',
    tagline: 'Compre, negocie e vença rodadas de tabuleiro com dinheiro de mentira.',
    icon: 'business',
    items: [
      { id: 'banco-imobiliario', name: 'Banco Imobiliário', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
      { id: 'jogo-da-vida', name: 'Jogo da Vida', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
      { id: 'detetive', name: 'Detetive Starker', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
    ],
  },
  {
    id: 'solo',
    name: 'Duelos Solo',
    tagline: 'Partidas individuais, paciências e desafios diários com ranking.',
    icon: 'solo',
    items: [
      { id: 'paciencia', name: 'Paciência Clássica', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'paciencia-spider', name: 'Paciência Spider', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'desafio-diario', name: 'Desafio Diário', status: 'Em breve', players: '1 jogador', modalities: ['Solo', 'Ranking'] },
    ],
  },
];

// ---------------------------------------------------------------------------
// Temas de mesa 3D (o padrão do clube já é 3D; a loja vende variações)
// ---------------------------------------------------------------------------

export type TableThemeVariant = 'classic' | 'imperial' | 'marble' | 'emerald' | 'neon';

export interface TableTheme {
  id: string;
  name: string;
  description: string;
  priceCoins: number;
  rarity: 'Padrão' | 'Épico' | 'Lendário';
  variant: TableThemeVariant;
  isDefault?: boolean;
}

export const DEFAULT_TABLE_THEME_ID = 'table-classic';

export const TABLE_THEMES: TableTheme[] = [
  {
    id: 'table-classic',
    name: 'Mesa Clássica 3D',
    description:
      'Mesa padrão do clube: madeira nobre envernizada, feltro verde e acabamento em ouro.',
    priceCoins: 0,
    rarity: 'Padrão',
    variant: 'classic',
    isDefault: true,
  },
  {
    id: 'st-table-imperial',
    name: 'Mesa Imperial Ouro & Ébano',
    description:
      'Madeira escura de ébano com detalhes em ouro polido. Um clássico sofisticado do clube.',
    priceCoins: 900,
    rarity: 'Lendário',
    variant: 'imperial',
  },
  {
    id: 'st-table-marble',
    name: 'Mesa de Mármore Nobre',
    description:
      'Tampo de mármore claro com veios naturais e base em madeira nobre. Elegância atemporal.',
    priceCoins: 800,
    rarity: 'Épico',
    variant: 'marble',
  },
  {
    id: 'st-table-emerald',
    name: 'Mesa Esmeralda do Clube',
    description:
      'Feltro esmeralda profundo com moldura dourada. A cara da Starker Arena.',
    priceCoins: 700,
    rarity: 'Épico',
    variant: 'emerald',
  },
  {
    id: 'st-table-neon',
    name: 'Mesa Neon Arena',
    description:
      'Acabamento escuro com brilhos neon ciano e magenta. Para quem gosta de partidas com estilo.',
    priceCoins: 650,
    rarity: 'Épico',
    variant: 'neon',
  },
];

export function getTableTheme(id: string | undefined): TableTheme {
  return TABLE_THEMES.find((theme) => theme.id === id) ?? TABLE_THEMES[0];
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'Sistema',
    title: 'Bem-vindo à STARKER GAMES',
    message: 'Protótipo navegável ativo com modo demonstrativo e jogos offline.',
    time: 'Agora',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'Convite',
    title: 'Pedro Alves convidou você',
    message: 'Sala "Mesa Clássica de Dominó" aguardando mais 1 jogador.',
    time: '5 min',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'Conquista',
    title: 'Título desbloqueado: Estrategista',
    message: 'Você alcançou o nível 14 no perfil demonstrativo do clube.',
    time: '1h',
    read: true,
  },
];
