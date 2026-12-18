import { useNavigate } from 'react-router-dom';
import { Bot, DoorOpen, Globe, Users, WifiOff } from 'lucide-react';
import { GameArtThumb } from '@/components/games/GameArtThumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import type { GameCatalogItem } from '@/services/demoData';

interface GameActionModalProps {
  game: GameCatalogItem | null;
  open: boolean;
  onClose: () => void;
}

export function GameActionModal({ game, open, onClose }: GameActionModalProps) {
  const navigate = useNavigate();

  if (!game) return null;

  const isAvailable = game.status === 'Disponível';

  const handlePlayAi = () => {
    onClose();
    navigate(`/jogar/${game.slug}`);
  };

  const handlePlayLocal = () => {
    onClose();
    navigate(`/jogar/${game.slug}?modo=local`);
  };

  const handleCreateRoom = () => {
    onClose();
    navigate(`/salas?criar=${game.id}`);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={game.name}
      subtitle={`${game.category} • ${game.players}`}
      footer={
        <Button variant="ghost" onClick={onClose}>
          Fechar
        </Button>
      }
    >
      <div className="space-y-4">
        {/* Banner com a arte centralizada do jogo */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D4A94F]/25 bg-[#09173B] p-5 text-center">
          <GameArtThumb slug={game.slug} size="lg" className="shadow-lg" />
          <h3 className="mt-3 font-display text-lg font-bold text-white">{game.name}</h3>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#A9B4C7]">
            {game.description}
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            <Badge variant={isAvailable ? 'success' : 'gold'}>{game.status}</Badge>
            {game.supportsOffline && (
              <Badge variant="gold" icon={<WifiOff className="h-3 w-3" />}>
                Offline Ativo
              </Badge>
            )}
            {game.supportsOnline && (
              <Badge variant="navy" icon={<Globe className="h-3 w-3" />}>
                Salas Online
              </Badge>
            )}
          </div>
        </div>

        {/* Opções de Jogo */}
        {isAvailable ? (
          <div className="space-y-2">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#A9B4C7]">
              Escolha como deseja jogar:
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button
                variant="premium"
                leftIcon={<Bot className="h-4 w-4" />}
                onClick={handlePlayAi}
                className="w-full justify-start py-3"
              >
                <div className="text-left">
                  <p className="text-xs font-bold">Contra a IA (Offline)</p>
                  <p className="text-[10px] text-[#0A183D]/80">Partida instantânea em tela cheia</p>
                </div>
              </Button>

              <Button
                variant="secondary"
                leftIcon={<Users className="h-4 w-4" />}
                onClick={handlePlayLocal}
                className="w-full justify-start py-3"
              >
                <div className="text-left">
                  <p className="text-xs font-bold">2 Jogadores Local</p>
                  <p className="text-[10px] text-[#A9B4C7]">Passa o celular no mesmo aparelho</p>
                </div>
              </Button>
            </div>

            <Button
              variant="secondary"
              leftIcon={<DoorOpen className="h-4 w-4 text-[#F5D37A]" />}
              onClick={handleCreateRoom}
              className="w-full justify-center py-2.5"
            >
              Criar Sala Online para Amigos
            </Button>
          </div>
        ) : (
          <div className="rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-4 text-center">
            <p className="text-xs text-[#A9B4C7]">
              Este jogo está em desenvolvimento no Roadmap. Em breve disponível para disputas no clube!
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}
