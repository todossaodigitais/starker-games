export type GameAvailability = 'Disponível' | 'Em breve' | 'Em desenvolvimento';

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
    id: 'slide-arena',
    badge: 'STARKER ARENA • DEMONSTRAÇÃO',
    title: 'Copa Clube Starker de Dominó & Xadrez',
    subtitle:
      'Inscrições abertas no modo demonstrativo. Monte sua chave, acompanhe rankings e dispute partidas limpas.',
    ctaLabel: 'Explorar Torneios',
    ctaPath: '/torneios',
  },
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
    status: 'Em breve',
    accentFrom: '#143366',
    accentTo: '#0A183D',
  },
  {
    id: 'ludo',
    slug: 'ludo',
    name: 'Ludo Club Starker',
    category: 'Tabuleiro',
    description: 'Corrida estratégica para até 4 jogadores em salas temáticas do clube.',
    players: '2 a 4 jogadores',
    modalities: ['Salas', 'Contra IA'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#143366',
    accentTo: '#0A183D',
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
    id: 'gamao',
    slug: 'gamao',
    name: 'Gamão',
    category: 'Tabuleiro',
    description: 'Clássico milenar de estratégia e leitura probabilística.',
    players: '2 jogadores',
    modalities: ['Clássico', 'Ranking'],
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
