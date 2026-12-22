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
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'grade',
        label: 'Tamanho do oceano',
        choices: [
          { value: '8', label: '8×8 Rápido' },
          { value: '10', label: '10×10 Clássico' },
        ],
        defaultValue: '10',
      },
    ],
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
    playerOptions: { local: [1, 2] },
    setupOptions: [
      {
        id: 'tempo',
        label: 'Tempo por rodada',
        choices: [
          { value: '60', label: '60 segundos' },
          { value: '90', label: '90 segundos' },
          { value: '120', label: '120 segundos' },
        ],
        defaultValue: '90',
      },
    ],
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
    playerOptions: { local: [1, 2, 3, 4, 5, 6, 7, 8], online: [2, 3, 4, 5, 6, 7, 8] },
    setupOptions: [
      {
        id: 'rodadas',
        label: 'Perguntas por partida',
        choices: [
          { value: '5', label: '5 perguntas' },
          { value: '10', label: '10 perguntas' },
          { value: '15', label: '15 perguntas' },
        ],
        defaultValue: '10',
      },
    ],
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
    playerOptions: { ai: [2, 3, 4], local: [2, 3, 4], online: [2, 3, 4] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'uno-starker',
    slug: 'uno-starker',
    name: 'UNO Starker',
    category: 'Cartas',
    description: 'Combine cor ou número, use coringas e seja o primeiro a esvaziar a mão.',
    players: '2 jogadores',
    modalities: ['Contra IA', '2 Jogadores Local', 'Salas'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'truco',
    slug: 'truco',
    name: 'Truco do Clube',
    category: 'Cartas',
    description: 'Truco Paulista simplificado com rodadas, pedidos de truco e disputa até 12 pontos.',
    players: '2 jogadores',
    modalities: ['Contra IA', '2 Jogadores Local', 'Salas'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [2], local: [2], online: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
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
    modalities: ['Contra IA', '2 Jogadores Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Disponível',
    accentFrom: '#143366',
    accentTo: '#0A183D',
    playerOptions: { ai: [2], local: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'retro-32',
    slug: 'retro-32',
    name: 'Clássicos 32 Bits',
    category: 'Estratégia',
    description: 'Seleção de mini-jogos originais inspirados na era dos videogames 32 bits.',
    players: '1 a 2 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#1F2937',
    accentTo: '#0A183D',
    playerOptions: { local: [1, 2] },
  },
  {
    id: 'retro-3d',
    slug: 'retro-3d',
    name: 'Clássicos 3D',
    category: 'Estratégia',
    description: 'Mini-jogos originais de ação e aventura para até quatro jogadores no sofá.',
    players: '1 a 4 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#1E3A8A',
    accentTo: '#0A183D',
    playerOptions: { local: [1, 2, 3, 4] },
  },
  {
    id: 'retro-64',
    slug: 'retro-64',
    name: 'Clássicos 64 Bits',
    category: 'Estratégia',
    description: 'Coletânea de desafios originais em 3D com diversão para até quatro jogadores.',
    players: '1 a 4 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#14532D',
    accentTo: '#0A183D',
    playerOptions: { local: [1, 2, 3, 4] },
  },
  {
    id: 'retro-16',
    slug: 'retro-16',
    name: 'Clássicos 16 Bits',
    category: 'Estratégia',
    description: 'Mini-jogos originais de plataforma e corrida no clima dos 16 bits.',
    players: '1 a 2 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#4C1D95',
    accentTo: '#0A183D',
    playerOptions: { local: [1, 2] },
  },
  {
    id: 'retro-arcade',
    slug: 'retro-arcade',
    name: 'Clássicos Arcade',
    category: 'Estratégia',
    description: 'Desafios originais de ação acelerada com multiplayer local para dois jogadores.',
    players: '1 a 2 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#0F172A',
    accentTo: '#0A183D',
    playerOptions: { local: [1, 2] },
  },
  {
    id: 'quem-esta-mentindo',
    slug: 'quem-esta-mentindo',
    name: 'Quem Está Mentindo?',
    category: 'Estratégia',
    description: 'Todos recebem uma palavra, mas um jogador tem uma versão diferente: descubra quem blefa.',
    players: '3 a 8 jogadores',
    modalities: ['Local', 'Online'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#4C1D95',
    accentTo: '#0A183D',
    playerOptions: { local: [3, 4, 5, 6, 7, 8], online: [3, 4, 5, 6, 7, 8] },
  },
  {
    id: 'mimica',
    slug: 'mimica',
    name: 'Mímica Starker',
    category: 'Estratégia',
    description: 'Gesticule e improvise para a equipe adivinhar o maior número de palavras no tempo.',
    players: '4 a 10 jogadores',
    modalities: ['Local', 'Online'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#7C2D12',
    accentTo: '#0A183D',
    playerOptions: { local: [4, 5, 6, 7, 8, 9, 10], online: [4, 5, 6, 7, 8, 9, 10] },
    setupOptions: [
      {
        id: 'tempo',
        label: 'Tempo por rodada',
        choices: [
          { value: '60', label: '60 segundos' },
          { value: '90', label: '90 segundos' },
        ],
        defaultValue: '60',
      },
    ],
  },
  {
    id: 'impostor',
    slug: 'impostor',
    name: 'Impostor',
    category: 'Estratégia',
    description: 'Dê pistas sobre a palavra secreta sem entregar o impostor infiltrado no grupo.',
    players: '4 a 12 jogadores',
    modalities: ['Local', 'Online'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#3F1D5E',
    accentTo: '#0A183D',
    playerOptions: { local: [4, 5, 6, 7, 8, 9, 10, 11, 12], online: [4, 5, 6, 7, 8, 9, 10, 11, 12] },
  },
  {
    id: 'eu-nunca',
    slug: 'eu-nunca',
    name: 'Eu Nunca Starker',
    category: 'Estratégia',
    description: 'Complete as frases e descubra quem já viveu cada situação em rodadas leves de grupo.',
    players: '3 a 10 jogadores',
    modalities: ['Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#831843',
    accentTo: '#0A183D',
    playerOptions: { local: [3, 4, 5, 6, 7, 8, 9, 10] },
  },
  {
    id: 'forca',
    slug: 'forca',
    name: 'Forca Starker',
    category: 'Palavras',
    description: 'Descubra a palavra secreta letra por letra antes que o boneco se complete.',
    players: '1 a 4 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#1D4ED8',
    accentTo: '#0A183D',
    playerOptions: { ai: [1], local: [1, 2, 3, 4] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'tema',
        label: 'Categoria de palavras',
        choices: [
          { value: 'geral', label: 'Conhecimentos gerais' },
          { value: 'clube', label: 'Clube Starker' },
          { value: 'natureza', label: 'Natureza' },
        ],
        defaultValue: 'geral',
      },
    ],
  },
  {
    id: 'stop',
    slug: 'stop',
    name: 'Stop / Adedonha',
    category: 'Palavras',
    description: 'Preencha categorias com a letra sorteada e marque pontos com respostas únicas.',
    players: '2 a 6 jogadores',
    modalities: ['Local', 'Online'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#0E7490',
    accentTo: '#0A183D',
    playerOptions: { local: [2, 3, 4, 5, 6], online: [2, 3, 4, 5, 6] },
    setupOptions: [
      {
        id: 'tempo',
        label: 'Tempo por rodada',
        choices: [
          { value: '60', label: '60 segundos' },
          { value: '90', label: '90 segundos' },
          { value: '120', label: '120 segundos' },
        ],
        defaultValue: '90',
      },
    ],
  },
  {
    id: 'caca-palavras',
    slug: 'caca-palavras',
    name: 'Caça-palavras',
    category: 'Palavras',
    description: 'Encontre todas as palavras escondidas na grade antes do tempo acabar.',
    players: '1 jogador',
    modalities: ['Solo'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#115E59',
    accentTo: '#0A183D',
    playerOptions: { local: [1] },
    setupOptions: [
      {
        id: 'grade',
        label: 'Tamanho da grade',
        choices: [
          { value: '10', label: '10×10' },
          { value: '12', label: '12×12' },
          { value: '14', label: '14×14' },
        ],
        defaultValue: '10',
      },
    ],
  },
  {
    id: 'palavras-cruzadas',
    slug: 'palavras-cruzadas',
    name: 'Palavras Cruzadas',
    category: 'Palavras',
    description: 'Preencha a grade com palavras que cruzam entre si a partir de dicas numeradas.',
    players: '1 jogador',
    modalities: ['Solo'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#1E40AF',
    accentTo: '#0A183D',
    playerOptions: { local: [1] },
    setupOptions: [
      {
        id: 'dificuldade',
        label: 'Dificuldade',
        choices: [
          { value: 'facil', label: 'Fácil' },
          { value: 'medio', label: 'Médio' },
          { value: 'avancado', label: 'Avançado' },
        ],
        defaultValue: 'facil',
      },
    ],
  },
  {
    id: '2048',
    slug: '2048',
    name: '2048 Starker',
    category: 'Lógica',
    description: 'Deslize os blocos, junte números iguais e alcance a peça 2048.',
    players: '1 jogador',
    modalities: ['Solo'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#B45309',
    accentTo: '#0A183D',
    playerOptions: { local: [1] },
    setupOptions: [
      {
        id: 'tabuleiro',
        label: 'Tabuleiro',
        choices: [
          { value: '4', label: '4×4 Clássico' },
          { value: '5', label: '5×5 Desafiador' },
        ],
        defaultValue: '4',
      },
    ],
  },
  {
    id: 'quebra-cabeca',
    slug: 'quebra-cabeca',
    name: 'Quebra-cabeça Deslizante',
    category: 'Lógica',
    description: 'Deslize as peças numeradas e reorganize o tabuleiro na ordem correta.',
    players: '1 jogador',
    modalities: ['Solo'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#0369A1',
    accentTo: '#0A183D',
    playerOptions: { local: [1] },
    setupOptions: [
      {
        id: 'grade',
        label: 'Tamanho',
        choices: [
          { value: '3', label: '3×3' },
          { value: '4', label: '4×4' },
          { value: '5', label: '5×5' },
        ],
        defaultValue: '4',
      },
    ],
  },
  {
    id: 'snake',
    slug: 'snake',
    name: 'Snake Starker',
    category: 'Lógica',
    description: 'Cresça a cobra coletando alimentos e evite colidir nas paredes ou no próprio corpo.',
    players: '1 a 4 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#166534',
    accentTo: '#0A183D',
    playerOptions: { local: [1, 2, 3, 4] },
    setupOptions: [
      {
        id: 'velocidade',
        label: 'Velocidade',
        choices: [
          { value: 'lenta', label: 'Lenta' },
          { value: 'normal', label: 'Normal' },
          { value: 'rapida', label: 'Rápida' },
        ],
        defaultValue: 'normal',
      },
    ],
  },
  {
    id: 'pong',
    slug: 'pong',
    name: 'Pong Estilizado',
    category: 'Lógica',
    description: 'Rebata a bola com sua raquete e faça pontos antes do adversário.',
    players: '1 a 2 jogadores',
    modalities: ['Solo', 'Local'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#1E3A8A',
    accentTo: '#0A183D',
    playerOptions: { ai: [1, 2], local: [2] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'pontos',
        label: 'Pontos para vencer',
        choices: [
          { value: '5', label: '5 pontos' },
          { value: '7', label: '7 pontos' },
          { value: '11', label: '11 pontos' },
        ],
        defaultValue: '7',
      },
    ],
  },
  {
    id: 'sudoku',
    slug: 'sudoku',
    name: 'Sudoku Starker',
    category: 'Lógica',
    description: 'Preencha a grade 9×9 sem repetir números nas linhas, colunas e blocos 3×3.',
    players: '1 jogador',
    modalities: ['Solo'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#0F766E',
    accentTo: '#0A183D',
    playerOptions: { local: [1] },
    setupOptions: [
      {
        id: 'dificuldade',
        label: 'Dificuldade',
        choices: [
          { value: 'facil', label: 'Fácil' },
          { value: 'medio', label: 'Médio' },
          { value: 'avancado', label: 'Avançado' },
        ],
        defaultValue: 'facil',
      },
    ],
  },
  {
    id: 'mercado-imobiliario',
    slug: 'mercado-imobiliario',
    name: 'Mercado Imobiliário',
    category: 'Tabuleiro',
    description: 'Compre propriedades, cobre aluguéis e negocie para ser o último jogador com saldo.',
    players: '2 a 6 jogadores',
    modalities: ['Local', 'Online'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#15803D',
    accentTo: '#0A183D',
    playerOptions: { ai: [2, 3, 4], local: [2, 3, 4, 5, 6], online: [2, 3, 4, 5, 6] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'saldo',
        label: 'Saldo inicial (moedas virtuais)',
        choices: [
          { value: '1500', label: '1.500' },
          { value: '2000', label: '2.000' },
          { value: '3000', label: '3.000' },
        ],
        defaultValue: '1500',
      },
    ],
  },
  {
    id: 'jornada-da-vida',
    slug: 'jornada-da-vida',
    name: 'Jornada da Vida',
    category: 'Tabuleiro',
    description: 'Avance pelo tabuleiro, faça escolhas de carreira e família e acumule a maior pontuação.',
    players: '2 a 6 jogadores',
    modalities: ['Local', 'Online'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#0891B2',
    accentTo: '#0A183D',
    playerOptions: { ai: [2, 3, 4], local: [2, 3, 4, 5, 6], online: [2, 3, 4, 5, 6] },
    aiLevels: ['facil', 'medio', 'avancado'],
    setupOptions: [
      {
        id: 'meta',
        label: 'Duração da partida',
        choices: [
          { value: 'curta', label: 'Curta' },
          { value: 'classica', label: 'Clássica' },
        ],
        defaultValue: 'classica',
      },
    ],
  },
  {
    id: 'misterio-starker',
    slug: 'misterio-starker',
    name: 'Mistério Starker',
    category: 'Tabuleiro',
    description: 'Desvende o crime: descubra o cômodo, a arma e o suspeito antes dos outros investigadores.',
    players: '2 a 6 jogadores',
    modalities: ['Local', 'Online'],
    supportsOnline: true,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#7F1D1D',
    accentTo: '#0A183D',
    playerOptions: { ai: [3, 4], local: [2, 3, 4, 5, 6], online: [2, 3, 4, 5, 6] },
    aiLevels: ['facil', 'medio', 'avancado'],
  },
  {
    id: 'paciencia',
    slug: 'paciencia',
    name: 'Paciência Clássica',
    category: 'Cartas',
    description: 'Paciência Klondike: ordene os naipes nas fundações usando as pilhas do tableau.',
    players: '1 jogador',
    modalities: ['Solo'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#166534',
    accentTo: '#0A183D',
    playerOptions: { local: [1] },
    setupOptions: [
      {
        id: 'compra',
        label: 'Modo de compra do monte',
        choices: [
          { value: '1', label: '1 carta por vez' },
          { value: '3', label: '3 cartas por vez' },
        ],
        defaultValue: '1',
      },
    ],
  },
  {
    id: 'paciencia-spider',
    slug: 'paciencia-spider',
    name: 'Paciência Spider',
    category: 'Cartas',
    description: 'Monte sequências em 10 colunas e remova todos os naipes em ordem para vencer.',
    players: '1 jogador',
    modalities: ['Solo'],
    supportsOnline: false,
    supportsOffline: true,
    status: 'Em breve',
    accentFrom: '#1E3A8A',
    accentTo: '#0A183D',
    playerOptions: { local: [1] },
    setupOptions: [
      {
        id: 'naipes',
        label: 'Naipes',
        choices: [
          { value: '1', label: '1 naipe' },
          { value: '2', label: '2 naipes' },
          { value: '4', label: '4 naipes' },
        ],
        defaultValue: '1',
      },
    ],
  },
  {
    id: 'desafio-diario',
    slug: 'desafio-diario',
    name: 'Desafio Diário',
    category: 'Lógica',
    description: 'Um desafio surpresa por dia com regras fixas e pontuação para o ranking do clube.',
    players: '1 jogador',
    modalities: ['Solo', 'Ranking'],
    supportsOnline: true,
    supportsOffline: false,
    status: 'Em breve',
    accentFrom: '#92400E',
    accentTo: '#0A183D',
    playerOptions: { local: [1], online: [1] },
    setupOptions: [
      {
        id: 'formato',
        label: 'Formato do dia',
        choices: [
          { value: 'classico', label: 'Clássico' },
          { value: 'relampago', label: 'Relâmpago' },
        ],
        defaultValue: 'classico',
      },
    ],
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
    tagline: 'Mini-jogos originais inspirados nas eras 8, 16, 32 e 64 bits dos videogames clássicos.',
    icon: 'retro',
    items: [
      { id: 'retro-32', name: 'Clássicos 32 Bits', slug: 'retro-32', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-3d', name: 'Clássicos 3D', slug: 'retro-3d', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-64', name: 'Clássicos 64 Bits', slug: 'retro-64', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-16', name: 'Clássicos 16 Bits', slug: 'retro-16', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'retro-arcade', name: 'Clássicos Arcade', slug: 'retro-arcade', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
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
      { id: 'quem-esta-mentindo', name: 'Quem Está Mentindo?', slug: 'quem-esta-mentindo', status: 'Em breve', players: '3 a 8 jogadores', modalities: ['Local', 'Online'] },
      { id: 'mimica', name: 'Mímica Starker', slug: 'mimica', status: 'Em breve', players: '4 a 10 jogadores', modalities: ['Local', 'Online'] },
      { id: 'impostor', name: 'Impostor', slug: 'impostor', status: 'Em breve', players: '4 a 12 jogadores', modalities: ['Local', 'Online'] },
      { id: 'eu-nunca', name: 'Eu Nunca Starker', slug: 'eu-nunca', status: 'Em breve', players: '3 a 10 jogadores', modalities: ['Local'] },
    ],
  },
  {
    id: 'palavras',
    name: 'Palavras',
    tagline: 'Forca, stop e cruzadas para quem gosta de desafiar o vocabulário.',
    icon: 'words',
    items: [
      { id: 'forca', name: 'Forca Starker', slug: 'forca', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'stop', name: 'Stop / Adedonha', slug: 'stop', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
      { id: 'caca-palavras', name: 'Caça-palavras', slug: 'caca-palavras', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'palavras-cruzadas', name: 'Palavras Cruzadas', slug: 'palavras-cruzadas', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
    ],
  },
  {
    id: 'puzzle-arcade',
    name: 'Puzzle & Arcade',
    tagline: 'Desafios rápidos e viciantes, do raciocínio puro à ação clássica.',
    icon: 'puzzle',
    items: [
      { id: '2048', name: '2048 Starker', slug: '2048', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'ligar-4', name: 'Ligar 4', slug: 'ligar-4', status: 'Disponível', players: '2 jogadores', modalities: ['Solo', 'Local', 'Online'] },
      { id: 'quebra-cabeca', name: 'Quebra-cabeça Deslizante', slug: 'quebra-cabeca', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'snake', name: 'Snake Starker', slug: 'snake', status: 'Em breve', players: '1 a 4 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'pong', name: 'Pong Estilizado', slug: 'pong', status: 'Em breve', players: '1 a 2 jogadores', modalities: ['Solo', 'Local'] },
      { id: 'sudoku', name: 'Sudoku Starker', slug: 'sudoku', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
    ],
  },
  {
    id: 'imobiliario',
    name: 'Imobiliário & Negócios',
    tagline: 'Compre, negocie e vença rodadas de tabuleiro com dinheiro de mentira.',
    icon: 'business',
    items: [
      { id: 'mercado-imobiliario', name: 'Mercado Imobiliário', slug: 'mercado-imobiliario', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
      { id: 'jornada-da-vida', name: 'Jornada da Vida', slug: 'jornada-da-vida', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
      { id: 'misterio-starker', name: 'Mistério Starker', slug: 'misterio-starker', status: 'Em breve', players: '2 a 6 jogadores', modalities: ['Local', 'Online'] },
    ],
  },
  {
    id: 'solo',
    name: 'Duelos Solo',
    tagline: 'Partidas individuais, paciências e desafios diários com ranking.',
    icon: 'solo',
    items: [
      { id: 'paciencia', name: 'Paciência Clássica', slug: 'paciencia', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'paciencia-spider', name: 'Paciência Spider', slug: 'paciencia-spider', status: 'Em breve', players: '1 jogador', modalities: ['Solo'] },
      { id: 'desafio-diario', name: 'Desafio Diário', slug: 'desafio-diario', status: 'Em breve', players: '1 jogador', modalities: ['Solo', 'Ranking'] },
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
