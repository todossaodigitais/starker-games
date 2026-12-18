import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, WifiOff } from 'lucide-react';
import { GameActionModal } from '@/components/games/GameActionModal';
import { GameArtThumb } from '@/components/games/GameArtThumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/States';
import { GAMES_CATALOG, type GameCatalogItem, type GameCategory } from '@/services/demoData';

const CATEGORIES: Array<'Todos' | GameCategory> = [
  'Todos',
  'Tabuleiro',
  'Estratégia',
  'Lógica',
  'Cartas',
  'Palavras',
];

export function GamesCatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todos' | GameCategory>('Todos');
  const [modeFilter, setModeFilter] = useState<'all' | 'online' | 'offline'>(
    searchParams.get('modo') === 'offline' ? 'offline' : 'all'
  );
  const [selectedGame, setSelectedGame] = useState<GameCatalogItem | null>(null);

  const filteredGames = useMemo(() => {
    return GAMES_CATALOG.filter((game) => {
      const matchesQuery =
        !query.trim() ||
        game.name.toLowerCase().includes(query.toLowerCase()) ||
        game.description.toLowerCase().includes(query.toLowerCase());
      const matchesCat = category === 'Todos' || game.category === category;
      const matchesMode =
        modeFilter === 'all' ||
        (modeFilter === 'online' && game.supportsOnline) ||
        (modeFilter === 'offline' && game.supportsOffline);

      return matchesQuery && matchesCat && matchesMode;
    });
  }, [query, category, modeFilter]);

  const handleModeChange = (next: 'all' | 'online' | 'offline') => {
    setModeFilter(next);
    if (next === 'offline') {
      setSearchParams({ modo: 'offline' });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="gold">BIBLIOTECA OFICIAL</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
            Catálogo de Jogos
          </h1>
          <p className="mt-1 text-xs text-[#A9B4C7]">
            Toque em qualquer card para escolher jogar contra a IA, modo local de 2 jogadores ou criar sala online.
          </p>
        </div>

        {/* Filtro de Modo (Todos, Online, Offline) */}
        <div className="flex flex-wrap gap-2">
          {([
            { id: 'all', label: 'Todos' },
            { id: 'online', label: 'Online' },
            { id: 'offline', label: 'Offline' },
          ] as const).map((tab) => (
            <Button
              key={tab.id}
              variant={modeFilter === tab.id ? 'premium' : 'secondary'}
              size="sm"
              onClick={() => handleModeChange(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Busca e Filtros de Categorias */}
      <Card padding="sm" className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A9B4C7]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome (ex.: Dominó, Xadrez, Velha, Damas)..."
            className="w-full rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#A9B4C7]/60"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-[#D4A94F] text-[#0A183D] font-bold shadow-sm'
                  : 'bg-[#0A183D] text-[#A9B4C7] border border-[#A9B4C7]/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Card>

      {/* Grid de Cards Quadrados Compactos */}
      {filteredGames.length === 0 ? (
        <EmptyState
          title="Nenhum jogo encontrado"
          description="Ajuste sua busca ou limpe os filtros de categoria e modalidade."
          actionLabel="Limpar filtros"
          onAction={() => {
            setQuery('');
            setCategory('Todos');
            handleModeChange('all');
          }}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {filteredGames.map((game) => {
            const isAvailable = game.status === 'Disponível';
            return (
              <button
                key={game.id}
                type="button"
                onClick={() => setSelectedGame(game)}
                className="group relative flex flex-col items-center justify-between rounded-2xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/60 p-3.5 text-center transition-all hover:-translate-y-1 hover:border-[#D4A94F]/70 hover:bg-[#0F2A5A]/90 hover:shadow-lg focus:outline-none"
              >
                {/* Badges de Topo */}
                <div className="w-full flex items-center justify-between gap-1 mb-2">
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                      isAvailable
                        ? 'bg-[#22C55E]/15 text-[#4ADE80] border border-[#22C55E]/30'
                        : 'bg-[#F5D37A]/15 text-[#F5D37A] border border-[#D4A94F]/30'
                    }`}
                  >
                    {isAvailable ? 'Jogável' : 'Em breve'}
                  </span>

                  {game.supportsOffline && (
                    <span className="flex items-center gap-0.5 text-[9px] text-[#A9B4C7]">
                      <WifiOff className="h-2.5 w-2.5 text-[#F5D37A]" />
                    </span>
                  )}
                </div>

                {/* Arte Marcante do Jogo */}
                <div className="my-1.5">
                  <GameArtThumb
                    slug={game.slug}
                    size="md"
                    className="transition-transform duration-200 group-hover:scale-105"
                  />
                </div>

                {/* Título e Categoria */}
                <div className="w-full mt-2">
                  <h3 className="font-display text-sm font-bold text-white group-hover:text-[#F5D37A] truncate">
                    {game.name}
                  </h3>
                  <p className="text-[10px] text-[#A9B4C7] truncate">{game.category}</p>
                </div>

                {/* Ação rápida / pill */}
                <div className="mt-2.5 w-full">
                  <span className="block w-full rounded-xl bg-[#0A183D]/80 py-1 text-[11px] font-semibold text-[#F5D37A] border border-[#D4A94F]/25 group-hover:bg-[#D4A94F] group-hover:text-[#0A183D] transition-colors">
                    {isAvailable ? 'Opções' : 'Ver'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Modal de Ação Rápida ao clicar no Card */}
      <GameActionModal
        game={selectedGame}
        open={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
