import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Gamepad2, Plus } from 'lucide-react';
import { CollectionIcon } from '@/components/games/CollectionIcon';
import { GameActionModal } from '@/components/games/GameActionModal';
import { GameTile } from '@/components/games/GameTile';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { useApp } from '@/services/appContext';
import {
  GAME_COLLECTIONS,
  GAMES_CATALOG,
  type GameCatalogItem,
  type GameCollectionItem,
} from '@/services/demoData';

export function GameCollectionPage() {
  const { collectionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { notify } = useApp();
  const [selectedGame, setSelectedGame] = useState<GameCatalogItem | null>(null);

  const collection = GAME_COLLECTIONS.find((item) => item.id === collectionId);

  /**
   * Voltar sem empilhar telas: se houver histórico dentro do app, apenas
   * retrocede; em acesso direto (deep link), volta para o catálogo.
   */
  const handleBack = () => {
    if (location.key !== 'default') {
      navigate(-1);
    } else {
      navigate('/jogos', { replace: true });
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

  if (!collection) {
    return (
      <div className="space-y-5">
        <Button
          variant="ghost"
          size="sm"
          leftIcon={<ArrowLeft className="h-4 w-4" />}
          onClick={() => navigate('/jogos', { replace: true })}
        >
          Voltar para Jogos
        </Button>
        <EmptyState
          title="Coleção não encontrada"
          description="Esta coleção não existe ou foi movida. Volte ao catálogo para ver todas as coleções disponíveis."
          actionLabel="Abrir Catálogo"
          onAction={() => navigate('/jogos', { replace: true })}
          icon={<Gamepad2 className="h-6 w-6" />}
        />
      </div>
    );
  }

  const availableCount = collection.items.filter((item) => item.status === 'Disponível').length;

  return (
    <div className="space-y-5">
      {/* Navegação de volta */}
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/60 px-3 py-2 text-xs font-semibold text-[#A9B4C7] transition hover:border-[#D4A94F]/45 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para Jogos
      </button>

      {/* Cabeçalho da Coleção */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4A94F]/20 text-[#F5D37A]">
            <CollectionIcon icon={collection.icon} className="h-6 w-6" />
          </div>
          <div>
            <Badge variant="gold">COLEÇÃO DE JOGOS</Badge>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-white">
              {collection.name}
            </h1>
            <p className="text-xs text-[#A9B4C7]">{collection.tagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="gold">{collection.items.length} jogos</Badge>
          {availableCount > 0 ? (
            <Badge variant="success">
              {availableCount} jogável{availableCount > 1 ? 'is' : ''} agora
            </Badge>
          ) : (
            <Badge variant="neutral">Em breve</Badge>
          )}
        </div>
      </div>

      {/* Todos os jogos da coleção */}
      <div
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
        aria-label={`Jogos da coleção ${collection.name}`}
      >
        {collection.items.map((item) => (
          <GameTile key={item.id} item={item} onClick={() => handleItemClick(item)} />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-[#A9B4C7]/20 bg-[#0F2A5A]/35 px-4 py-3">
        <p className="text-[11px] text-[#A9B4C7]">
          Novos jogos serão adicionados a esta coleção com o tempo.
        </p>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Plus className="h-3.5 w-3.5" />}
          onClick={() => navigate('/jogos', { replace: true })}
        >
          Ver outras coleções
        </Button>
      </div>

      <GameActionModal
        game={selectedGame}
        open={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
