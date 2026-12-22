import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { CollectionIcon } from '@/components/games/CollectionIcon';
import { GameActionModal } from '@/components/games/GameActionModal';
import { GameTile } from '@/components/games/GameTile';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/States';
import { useApp } from '@/services/appContext';
import {
  GAME_COLLECTIONS,
  GAMES_CATALOG,
  type GameCatalogItem,
  type GameCollectionItem,
} from '@/services/demoData';

export function GamesCatalogPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { notify } = useApp();

  const [query, setQuery] = useState('');
  const [modeFilter, setModeFilter] = useState<'all' | 'online' | 'offline'>(
    searchParams.get('modo') === 'offline' ? 'offline' : 'all'
  );
  const [selectedGame, setSelectedGame] = useState<GameCatalogItem | null>(null);

  const filteredCollections = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return GAME_COLLECTIONS.map((collection) => ({
      ...collection,
      items: collection.items.filter((item) => {
        const matchesQuery =
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          collection.name.toLowerCase().includes(normalizedQuery);
        const matchesMode =
          modeFilter === 'all' ||
          (modeFilter === 'online' && item.modalities.includes('Online')) ||
          (modeFilter === 'offline' &&
            (item.modalities.includes('Solo') || item.modalities.includes('Local')));

        return matchesQuery && matchesMode;
      }),
    })).filter((collection) => collection.items.length > 0);
  }, [query, modeFilter]);

  const totalGames = GAME_COLLECTIONS.reduce((total, c) => total + c.items.length, 0);
  const availableGames = GAME_COLLECTIONS.reduce(
    (total, c) => total + c.items.filter((item) => item.status === 'Disponível').length,
    0
  );

  const handleModeChange = (next: 'all' | 'online' | 'offline') => {
    setModeFilter(next);
    if (next === 'offline') {
      setSearchParams({ modo: 'offline' });
    } else {
      setSearchParams({});
    }
  };

  const handleItemClick = (item: GameCollectionItem) => {
    const catalogGame = GAMES_CATALOG.find(
      (game) => game.slug === item.slug || game.id === item.id || game.slug === item.id
    );

    if (catalogGame) {
      setSelectedGame(catalogGame);
      return;
    }

    notify(
      'Em breve no clube',
      `"${item.name}" está no roadmap e chega em uma próxima etapa da STARKER GAMES.`,
      'info'
    );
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
            Escolha uma coleção e toque no jogo: contra a IA, modo local ou sala online.{' '}
            <span className="text-[#F5D37A]">{availableGames} jogáveis agora</span> •{' '}
            {totalGames} títulos no roadmap.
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

      {/* Busca */}
      <Card padding="sm">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A9B4C7]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por jogo ou coleção (ex.: Dominó, UNO, Retrô, Xadrez)..."
            className="w-full rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#A9B4C7]/60"
          />
        </div>
      </Card>

      {/* Cards de Coleções com prévia de 2 jogos */}
      {filteredCollections.length === 0 ? (
        <EmptyState
          title="Nenhum jogo encontrado"
          description="Ajuste sua busca ou limpe o filtro de modalidade."
          actionLabel="Limpar filtros"
          onAction={() => {
            setQuery('');
            handleModeChange('all');
          }}
        />
      ) : (
        <div className="space-y-4">
          {filteredCollections.map((collection) => {
            const availableCount = collection.items.filter(
              (item) => item.status === 'Disponível'
            ).length;
            const collectionPath = `/jogos/${collection.id}`;

            return (
              <section key={collection.id} aria-label={collection.name}>
                <Card
                  interactive
                  className="cursor-pointer space-y-4"
                  onClick={() => navigate(collectionPath)}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4A94F]/20 text-[#F5D37A]">
                        <CollectionIcon icon={collection.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-base font-extrabold text-white">
                          {collection.name}
                        </h2>
                        <p className="text-xs text-[#A9B4C7]">{collection.tagline}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="gold">{collection.items.length} jogos</Badge>
                      {availableCount > 0 ? (
                        <Badge variant="success">
                          {availableCount} jogável{availableCount > 1 ? 'is' : ''}
                        </Badge>
                      ) : (
                        <Badge variant="neutral">Em breve</Badge>
                      )}
                      <ArrowRight className="h-4 w-4 text-[#F5D37A]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                    {collection.items.slice(0, 2).map((item) => (
                      <GameTile
                        key={item.id}
                        item={item}
                        onClick={() => handleItemClick(item)}
                      />
                    ))}
                  </div>

                  <div className="flex justify-center border-t border-[#A9B4C7]/15 pt-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      rightIcon={<ChevronRight className="h-3.5 w-3.5" />}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(collectionPath);
                      }}
                    >
                      Ver todos os jogos ({collection.items.length})
                    </Button>
                  </div>
                </Card>
              </section>
            );
          })}
        </div>
      )}

      <p className="text-center text-[11px] text-[#A9B4C7]/70">
        Novas coleções e jogos entram no catálogo conforme as etapas do clube avançam.
      </p>

      {/* Modal de Ação Rápida ao clicar no Card */}
      <GameActionModal
        game={selectedGame}
        open={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
