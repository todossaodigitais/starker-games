import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Bot, DoorOpen, Globe, Play, User, Users, WifiOff } from 'lucide-react';
import { GameArtThumb } from '@/components/games/GameArtThumb';
import { GameRulesModal } from '@/components/games/GameRulesModal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import {
  AI_DIFFICULTIES,
  AI_DIFFICULTY_LABELS,
  type AiDifficulty,
} from '@/games/difficulty';
import type { GameCatalogItem } from '@/services/demoData';

interface GameActionModalProps {
  game: GameCatalogItem | null;
  open: boolean;
  onClose: () => void;
}

type SetupMode = 'ai' | 'local' | 'online';

const MODE_META: Record<SetupMode, { label: string; hint: string; icon: typeof Bot }> = {
  ai: {
    label: 'Contra IA',
    hint: 'Offline contra a máquina',
    icon: Bot,
  },
  local: {
    label: 'Local',
    hint: 'No mesmo aparelho',
    icon: Users,
  },
  online: {
    label: 'Sala Online',
    hint: 'Jogue com amigos',
    icon: Globe,
  },
};

const MODE_ORDER: SetupMode[] = ['ai', 'local', 'online'];

export function GameActionModal({ game, open, onClose }: GameActionModalProps) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<SetupMode>('ai');
  const [players, setPlayers] = useState(2);
  const [difficulty, setDifficulty] = useState<AiDifficulty>('medio');
  const [setupValues, setSetupValues] = useState<Record<string, string>>({});
  const [rulesOpen, setRulesOpen] = useState(false);

  const playerOptions = game?.playerOptions;
  const configuredModes = MODE_ORDER.filter(
    (option) => (playerOptions?.[option]?.length ?? 0) > 0
  );
  const availableModes = configuredModes.length > 0 ? configuredModes : MODE_ORDER;
  const activeMode = availableModes.includes(mode) ? mode : availableModes[0];
  const countOptions =
    playerOptions?.[activeMode] && playerOptions[activeMode].length > 0
      ? playerOptions[activeMode]
      : [2];
  const activePlayers = countOptions.includes(players) ? players : countOptions[0];

  const setupOptions = game?.setupOptions ?? [];
  const aiLevels = AI_DIFFICULTIES.filter((level) => game?.aiLevels?.includes(level));
  const hasDifficulty = aiLevels.length > 0;
  const activeDifficulty: AiDifficulty =
    difficulty && aiLevels.includes(difficulty) ? difficulty : (aiLevels[0] ?? 'medio');

  const isSoloLocal =
    activeMode === 'local' && countOptions.every((count) => count === 1);

  // Reinicia a configuração ao trocar de jogo.
  useEffect(() => {
    setMode('ai');
    setPlayers(2);
    setDifficulty('medio');
    setSetupValues({});
    setRulesOpen(false);
  }, [game?.id]);

  if (!game) return null;

  const isAvailable = game.status === 'Disponível';

  const handleModeChange = (next: SetupMode) => {
    setMode(next);
    const nextOptions = playerOptions?.[next];
    setPlayers(nextOptions?.[0] ?? 2);
  };

  const handleStart = () => {
    if (!isAvailable) return;
    onClose();
    if (activeMode === 'online') {
      navigate(`/salas?criar=${game.id}&jogadores=${activePlayers}`);
      return;
    }

    const params = new URLSearchParams({
      modo: activeMode,
      jogadores: String(activePlayers),
    });
    if (hasDifficulty && activeMode === 'ai') {
      params.set('nivel', activeDifficulty);
    }
    for (const option of setupOptions) {
      params.set(option.id, setupValues[option.id] ?? option.defaultValue);
    }
    navigate(`/jogar/${game.slug}?${params.toString()}`);
  };

  const modeMeta = (option: SetupMode) => {
    if (
      option === 'local' &&
      (playerOptions?.local ?? []).length > 0 &&
      playerOptions!.local!.every((count) => count === 1)
    ) {
      return { label: 'Solo', hint: 'Um jogador', icon: User };
    }
    return MODE_META[option];
  };

  const playersHint =
    activeMode === 'ai'
      ? activePlayers <= 1
        ? 'Partida solo'
        : activePlayers === 2
          ? 'Você contra 1 IA'
          : `Você contra ${activePlayers - 1} IAs`
      : activeMode === 'local'
        ? isSoloLocal
          ? 'Partida solo'
          : `${activePlayers} jogador${activePlayers > 1 ? 'es' : ''} no mesmo aparelho`
        : `${activePlayers} vaga${activePlayers > 1 ? 's' : ''} na sala online`;

  const disabledControlClasses =
    'disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-[#A9B4C7]/25 disabled:hover:text-[#A9B4C7]';

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        title={game.name}
        subtitle={`${game.category} • ${game.players}`}
        footer={
          isAvailable ? (
            <>
              <Button variant="ghost" onClick={onClose}>
                Cancelar
              </Button>
              <Button
                variant="premium"
                leftIcon={
                  activeMode === 'online' ? (
                    <DoorOpen className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )
                }
                onClick={handleStart}
              >
                {activeMode === 'online' ? 'Criar Sala' : 'Iniciar Partida'}
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                leftIcon={<BookOpen className="h-4 w-4" />}
                onClick={() => setRulesOpen(true)}
              >
                Ver regras
              </Button>
              <Button variant="ghost" onClick={onClose}>
                Fechar
              </Button>
            </>
          )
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

            <Button
              variant="secondary"
              size="sm"
              className="mt-3"
              leftIcon={<BookOpen className="h-4 w-4" />}
              onClick={() => setRulesOpen(true)}
            >
              Ver regras
            </Button>
          </div>

          {/* Aviso para jogos do roadmap */}
          {!isAvailable ? (
            <div className="rounded-xl border border-[#D4A94F]/25 bg-[#D4A94F]/10 px-3 py-2 text-[11px] leading-relaxed text-[#F5D37A]">
              Este jogo está em desenvolvimento no Roadmap. As regras já estão disponíveis e a
              configuração abaixo mostra como a partida será montada quando for liberada.
            </div>
          ) : null}

          <fieldset
            disabled={!isAvailable}
            aria-label={`Configuração da partida de ${game.name}`}
            className={`min-w-0 space-y-4 border-0 p-0 ${isAvailable ? '' : 'opacity-90'}`}
          >
            {/* Modo de jogo */}
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#A9B4C7]">
                Como deseja jogar?
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {availableModes.map((option) => {
                  const meta = modeMeta(option);
                  const Icon = meta.icon;
                  const selected = activeMode === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleModeChange(option)}
                      className={`flex flex-col items-start gap-1 rounded-xl border p-2.5 text-left transition ${
                        selected
                          ? 'border-[#D4A94F] bg-[#D4A94F]/12 shadow-sm'
                          : `border-[#A9B4C7]/20 bg-[#0A183D]/60 hover:border-[#D4A94F]/45 ${disabledControlClasses}`
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-xs font-bold text-white">
                        <Icon className="h-3.5 w-3.5 text-[#F5D37A]" />
                        {meta.label}
                      </span>
                      <span className="text-[10px] text-[#A9B4C7]">{meta.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantidade de jogadores */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#A9B4C7]">
                  Quantidade de jogadores
                </p>
                <span className="text-[10px] font-semibold text-[#F5D37A]">{playersHint}</span>
              </div>

              {countOptions.length > 1 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {countOptions.map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setPlayers(count)}
                      className={`flex h-9 min-w-9 items-center justify-center rounded-xl border px-3 text-sm font-bold transition ${
                        activePlayers === count
                          ? 'border-[#D4A94F] bg-[#D4A94F] text-[#0A183D]'
                          : `border-[#A9B4C7]/25 bg-[#0A183D] text-[#A9B4C7] hover:text-white ${disabledControlClasses}`
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-1.5 text-xs text-[#A9B4C7]">
                  {countOptions[0]} jogador{countOptions[0] > 1 ? 'es' : ''}
                </p>
              )}
            </div>

            {/* Nível da IA */}
            {hasDifficulty && activeMode === 'ai' ? (
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#A9B4C7]">
                  Nível da IA
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {aiLevels.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      className={`rounded-xl border px-2 py-2 text-xs font-bold transition ${
                        activeDifficulty === level
                          ? 'border-[#D4A94F] bg-[#D4A94F] text-[#0A183D]'
                          : `border-[#A9B4C7]/25 bg-[#0A183D] text-[#A9B4C7] hover:text-white ${disabledControlClasses}`
                      }`}
                    >
                      {AI_DIFFICULTY_LABELS[level]}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Regras extras do jogo (grade, relógio, meta, variante...) */}
            {setupOptions.map((option) => {
              const currentValue = setupValues[option.id] ?? option.defaultValue;
              return (
                <div key={option.id}>
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-[#A9B4C7]">
                    {option.label}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {option.choices.map((choice) => (
                      <button
                        key={choice.value}
                        type="button"
                        onClick={() =>
                          setSetupValues((prev) => ({ ...prev, [option.id]: choice.value }))
                        }
                        className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                          currentValue === choice.value
                            ? 'border-[#D4A94F] bg-[#D4A94F] text-[#0A183D]'
                            : `border-[#A9B4C7]/25 bg-[#0A183D] text-[#A9B4C7] hover:text-white ${disabledControlClasses}`
                        }`}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </fieldset>

          {isAvailable ? (
            <p className="rounded-xl border border-[#D4A94F]/25 bg-[#D4A94F]/10 px-3 py-2 text-[11px] leading-relaxed text-[#F5D37A]">
              Ao iniciar, o jogo abre em tela cheia, ocupando todo o espaço do aparelho.
            </p>
          ) : (
            <div className="rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-4 text-center">
              <p className="text-xs text-[#A9B4C7]">
                Este jogo está em desenvolvimento no Roadmap. Em breve disponível para disputas no
                clube!
              </p>
            </div>
          )}
        </div>
      </Modal>

      <GameRulesModal slug={game.slug} open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </>
  );
}
