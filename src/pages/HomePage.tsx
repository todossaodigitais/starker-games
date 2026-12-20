import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Gamepad2,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import { StarkerLogo } from '@/components/brand/StarkerLogo';
import { GameActionModal } from '@/components/games/GameActionModal';
import { GameArtThumb } from '@/components/games/GameArtThumb';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/States';
import {
  GAMES_CATALOG,
  HERO_SLIDES,
  ONLINE_FRIENDS,
  type GameCatalogItem,
} from '@/services/demoData';
import { getAllSavedMatches } from '@/offline/offlineStorage';

const MODE_LABELS: Record<string, string> = {
  ai: 'Contra IA',
  local: '2 Jogadores Local',
  online: 'Sala Online',
};

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function formatSavedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} às ${date.toLocaleTimeString(
    'pt-BR',
    { hour: '2-digit', minute: '2-digit' }
  )}`;
}

export function HomePage() {
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedGame, setSelectedGame] = useState<GameCatalogItem | null>(null);
  const [continueOpen, setContinueOpen] = useState(false);
  const [popularOpen, setPopularOpen] = useState(false);

  const activeSlide = HERO_SLIDES[slideIndex];
  const popularGames = GAMES_CATALOG.filter((g) => g.featured);
  const savedMatches = getAllSavedMatches();
  const onlineFriends = ONLINE_FRIENDS.filter((f) => f.online);

  return (
    <div className="space-y-5">
      {/* 1. Banner Principal Compacto de Destaque */}
      <section aria-label="Destaques STARKER GAMES">
        <Card variant="gold" padding="none" className="relative overflow-hidden">
          <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2">
                <Badge variant="gold" icon={<Sparkles className="h-3 w-3" />}>
                  {activeSlide.badge}
                </Badge>
              </div>
              <h1 className="font-display text-xl leading-tight font-extrabold text-white sm:text-2xl">
                {activeSlide.title}
              </h1>
              <p className="text-xs leading-relaxed text-[#A9B4C7]">
                {activeSlide.subtitle}
              </p>
              <div className="pt-1">
                <Button
                  variant="premium"
                  size="sm"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate(activeSlide.ctaPath)}
                >
                  {activeSlide.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="hidden shrink-0 flex-col items-center justify-center rounded-2xl border border-[#D4A94F]/25 bg-[#0A183D]/70 p-4 text-center sm:flex">
              <StarkerLogo variant="emblem" size="md" showSlogan={false} />
              <div className="mt-3 flex items-center gap-1.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Ir para destaque ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideIndex ? 'w-5 bg-[#D4A94F]' : 'w-1.5 bg-[#A9B4C7]/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* 2. Continue Jogando */}
      <section aria-label="Continue Jogando">
        {/* Card: Continue Jogando */}
        <Card
          interactive
          className="flex flex-col justify-between"
          onClick={() => setContinueOpen(true)}
        >
          <div>
            <div className="flex items-center justify-between">
              <Badge variant="gold" icon={<Play className="h-3 w-3" />}>
                CONTINUE JOGANDO
              </Badge>
              <Badge variant={savedMatches.length > 0 ? 'success' : 'neutral'}>
                {savedMatches.length > 0
                  ? `${savedMatches.length} em andamento`
                  : 'Nenhuma partida'}
              </Badge>
            </div>

            <div className="mt-3.5 space-y-2">
              {savedMatches.length > 0 ? (
                savedMatches.slice(0, 2).map((match) => {
                  const game = GAMES_CATALOG.find((g) => g.slug === match.gameSlug);
                  return (
                    <div
                      key={match.gameSlug}
                      className="flex items-center gap-2.5 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 p-2"
                    >
                      <GameArtThumb slug={match.gameSlug} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-bold text-white">
                          {game?.name ?? match.gameSlug}
                        </p>
                        <p className="text-[10px] text-[#A9B4C7]">
                          {MODE_LABELS[match.mode] ?? match.mode} • {formatElapsed(match.elapsedSeconds)}
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs leading-relaxed text-[#A9B4C7]">
                  Nenhuma partida salva ainda. Ao salvar uma partida, ela aparece aqui para você
                  continuar de onde parou.
                </p>
              )}
              {savedMatches.length > 2 ? (
                <p className="text-[11px] font-semibold text-[#F5D37A]">
                  +{savedMatches.length - 2} outras partidas salvas
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#A9B4C7]/15 pt-3">
            <span className="text-xs font-semibold text-[#A9B4C7]">Retome de onde parou</span>
            <Button
              variant="premium"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={(e) => {
                e.stopPropagation();
                setContinueOpen(true);
              }}
            >
              Ver Partidas
            </Button>
          </div>
        </Card>
      </section>

      {/* 3. Jogos Populares — Caixa clicável que abre todos os jogos populares */}
      <section aria-label="Jogos Populares">
        <Card interactive onClick={() => setPopularOpen(true)}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A94F]/20 text-[#F5D37A]">
                <Gamepad2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-white">Jogos Populares</h2>
                <p className="text-xs text-[#A9B4C7]">
                  Toque para ver todos os jogos mais jogados do clube
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#F5D37A]" />
          </div>

          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {popularGames.map((game) => (
              <div
                key={game.id}
                className="flex shrink-0 items-center gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/80 p-2 pr-3"
              >
                <GameArtThumb slug={game.slug} size="sm" />
                <div>
                  <p className="text-xs font-semibold text-white leading-tight">{game.name}</p>
                  <p className="text-[10px] text-[#A9B4C7]">{game.category}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* 4. Amigos Online */}
      <section aria-label="Amigos Online">
        <Card
          interactive
          className="flex flex-col justify-between"
          onClick={() => navigate('/amigos')}
        >
          <div>
            <div className="flex items-center justify-between">
              <Badge variant="gold" icon={<Users className="h-3 w-3" />}>
                AMIGOS ONLINE
              </Badge>
              <Badge variant="success">{onlineFriends.length} online</Badge>
            </div>

            <div className="mt-3.5 flex items-center gap-2">
              {onlineFriends.map((friend) => (
                <Avatar
                  key={friend.id}
                  name={friend.name}
                  size="sm"
                  online={friend.online}
                  premiumFrame={friend.premiumFrame}
                />
              ))}
              <div className="ml-1 min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  {onlineFriends.map((f) => f.name.split(' ')[0]).join(', ')}
                </p>
                <p className="text-[10px] text-[#22C55E]">Disponíveis para jogar agora</p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#A9B4C7]">
              Veja quem está online, convide amigos para a mesa e acompanhe suas solicitações.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#A9B4C7]/15 pt-3">
            <span className="text-xs font-semibold text-[#A9B4C7]">
              {ONLINE_FRIENDS.length} amigos no clube
            </span>
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={(e) => {
                e.stopPropagation();
                navigate('/amigos');
              }}
            >
              Ver Amigos
            </Button>
          </div>
        </Card>
      </section>

      {/* Modal: Continue Jogando (todas as partidas em andamento) */}
      <Modal
        open={continueOpen}
        onClose={() => setContinueOpen(false)}
        title="Continue Jogando"
        subtitle="Todas as suas partidas salvas neste aparelho"
        footer={
          <Button variant="ghost" onClick={() => setContinueOpen(false)}>
            Fechar
          </Button>
        }
      >
        {savedMatches.length === 0 ? (
          <EmptyState
            title="Nenhuma partida em andamento"
            description="Inicie um jogo contra a IA ou com 2 jogadores locais e salve a partida para continuar depois, mesmo sem internet."
            actionLabel="Explorar Jogos"
            onAction={() => {
              setContinueOpen(false);
              navigate('/jogos');
            }}
            icon={<Gamepad2 className="h-6 w-6" />}
          />
        ) : (
          <div className="space-y-2.5">
            {savedMatches.map((match) => {
              const game = GAMES_CATALOG.find((g) => g.slug === match.gameSlug);
              return (
                <div
                  key={match.gameSlug}
                  className="flex flex-wrap items-center gap-3 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 p-3"
                >
                  <GameArtThumb slug={match.gameSlug} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-white">
                      {game?.name ?? match.gameSlug}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-[#A9B4C7]">
                      <Clock className="h-3 w-3" />
                      {MODE_LABELS[match.mode] ?? match.mode} • {formatElapsed(match.elapsedSeconds)}{' '}
                      jogados
                    </p>
                    <p className="text-[10px] text-[#A9B4C7]/70">
                      Salvo em {formatSavedAt(match.savedAt)}
                    </p>
                  </div>
                  <Button
                    variant="premium"
                    size="sm"
                    leftIcon={<Play className="h-3.5 w-3.5" />}
                    onClick={() => {
                      setContinueOpen(false);
                      navigate(`/jogar/${match.gameSlug}`);
                    }}
                  >
                    Continuar
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </Modal>

      {/* Modal: Jogos Populares (todos os jogos mais jogados) */}
      <Modal
        open={popularOpen}
        onClose={() => setPopularOpen(false)}
        title="Jogos Populares"
        subtitle="Os jogos mais jogados do clube STARKER"
        maxWidth="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setPopularOpen(false)}>
              Fechar
            </Button>
            <Button
              variant="secondary"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => {
                setPopularOpen(false);
                navigate('/jogos');
              }}
            >
              Catálogo Completo
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {popularGames.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                setPopularOpen(false);
                setSelectedGame(game);
              }}
              className="group flex flex-col items-center justify-center rounded-2xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/60 p-3 text-center transition-all hover:-translate-y-1 hover:border-[#D4A94F]/60 hover:bg-[#0F2A5A]/90 hover:shadow-lg focus:outline-none"
            >
              <GameArtThumb
                slug={game.slug}
                size="md"
                className="transition-transform group-hover:scale-105"
              />
              <h3 className="mt-2.5 font-display text-sm font-bold text-white group-hover:text-[#F5D37A]">
                {game.name}
              </h3>
              <span className="text-[10px] text-[#A9B4C7]">{game.category}</span>
              <span className="mt-1.5 rounded-full bg-[#D4A94F]/15 px-2 py-0.5 text-[9px] font-semibold text-[#F5D37A]">
                Jogar
              </span>
            </button>
          ))}
        </div>
      </Modal>

      {/* Modal de Ação Rápida ao clicar em qualquer jogo */}
      <GameActionModal
        game={selectedGame}
        open={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
