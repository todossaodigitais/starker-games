import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Coins,
  Gamepad2,
  Play,
  ShoppingBag,
  Sparkles,
  Trophy,
  Users,
  WifiOff,
} from 'lucide-react';
import { StarkerLogo } from '@/components/brand/StarkerLogo';
import { GameActionModal } from '@/components/games/GameActionModal';
import { GameArtThumb } from '@/components/games/GameArtThumb';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  GAMES_CATALOG,
  HERO_SLIDES,
  ONLINE_FRIENDS,
  type GameCatalogItem,
} from '@/services/demoData';
import { useApp } from '@/services/appContext';

export function HomePage() {
  const { virtualCoins, notify } = useApp();
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedGame, setSelectedGame] = useState<GameCatalogItem | null>(null);

  const activeSlide = HERO_SLIDES[slideIndex];
  const popularGames = GAMES_CATALOG.filter((g) => g.featured);
  const lastPlayedGame = GAMES_CATALOG.find((g) => g.slug === 'domino') || GAMES_CATALOG[0];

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

      {/* Grid de 2 Cards Principais: Continue Jogando + Explore Torneios */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Card: Continue Jogando */}
        <Card interactive className="flex flex-col justify-between" onClick={() => setSelectedGame(lastPlayedGame)}>
          <div>
            <div className="flex items-center justify-between">
              <Badge variant="gold" icon={<Play className="h-3 w-3" />}>
                CONTINUE JOGANDO
              </Badge>
              <Badge variant="navy" icon={<WifiOff className="h-3 w-3" />}>
                Offline
              </Badge>
            </div>

            <div className="mt-3.5 flex items-center gap-3.5">
              <GameArtThumb slug={lastPlayedGame.slug} size="sm" />
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {lastPlayedGame.name}
                </h3>
                <p className="text-xs text-[#F5D37A]">Última partida salva contra IA</p>
                <p className="text-[11px] text-[#A9B4C7]">Toque para continuar ou abrir opções</p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#A9B4C7]/15 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#A9B4C7]">Partida Rápida</span>
            <Button
              variant="premium"
              size="sm"
              leftIcon={<Play className="h-3.5 w-3.5" />}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/jogar/${lastPlayedGame.slug}`);
              }}
            >
              Jogar Agora
            </Button>
          </div>
        </Card>

        {/* Card: Explore Torneios (Starker Arena) */}
        <Card interactive className="flex flex-col justify-between" onClick={() => navigate('/torneios')}>
          <div>
            <div className="flex items-center justify-between">
              <Badge variant="gold" icon={<Trophy className="h-3 w-3" />}>
                STARKER ARENA
              </Badge>
              <span className="text-[11px] font-semibold text-[#22C55E]">Inscrições Abertas</span>
            </div>

            <div className="mt-3.5 space-y-1">
              <h3 className="font-display text-base font-bold text-white">
                Copa Clube Starker de Jogos
              </h3>
              <p className="text-xs text-[#A9B4C7] leading-relaxed">
                Dispute chaveamentos demonstrativos de Dominó e Xadrez, suba no ranking do clube e conquiste troféus.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#A9B4C7]/15 flex items-center justify-between">
            <span className="text-xs text-[#F5D37A]">8 a 16 Competidores</span>
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={(e) => {
                e.stopPropagation();
                navigate('/torneios');
              }}
            >
              Ver Torneios
            </Button>
          </div>
        </Card>
      </div>

      {/* 3. Jogos Populares — Cards Menores e Quadrados com Arte Marcante */}
      <section aria-label="Jogos Populares">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-4 w-4 text-[#F5D37A]" />
            <h2 className="font-display text-base font-extrabold text-white">Jogos Populares</h2>
          </div>
          <Link
            to="/jogos"
            className="flex items-center gap-1 text-xs font-semibold text-[#F5D37A] hover:underline"
          >
            Ver todos ({GAMES_CATALOG.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Grid de Cards Quadrados Compactos */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {popularGames.slice(0, 5).map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => setSelectedGame(game)}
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
      </section>

      {/* 4. Amigos Online — Card Horizontal Limpo */}
      <section aria-label="Amigos Online">
        <Card padding="sm" className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#F5D37A]" />
              <h2 className="font-display text-sm font-bold text-white">Amigos Online</h2>
            </div>
            <Link
              to="/amigos"
              className="text-xs font-semibold text-[#F5D37A] hover:underline"
            >
              Ver Comunidade
            </Link>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
            {ONLINE_FRIENDS.map((friend) => (
              <div
                key={friend.id}
                className="flex shrink-0 items-center gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/80 p-2 pr-3"
              >
                <Avatar name={friend.name} size="sm" online={friend.online} premiumFrame={friend.premiumFrame} />
                <div>
                  <p className="text-xs font-semibold text-white leading-tight">{friend.name}</p>
                  <p className="text-[10px] text-[#22C55E]">Online</p>
                </div>
                <button
                  type="button"
                  onClick={() => notify(`Convite enviado`, `Você convidou ${friend.name} para uma partida.`, 'success')}
                  className="ml-1 rounded-lg bg-[#D4A94F]/15 px-2 py-1 text-[10px] font-bold text-[#F5D37A] transition hover:bg-[#D4A94F] hover:text-[#0A183D]"
                >
                  Convidar
                </button>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* 5. Loja do App (Loja de Jogos / Clube) */}
      <section aria-label="Loja do Clube">
        <Card interactive onClick={() => navigate('/loja')} className="flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A94F]/20 text-[#F5D37A]">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-white">Loja do App & Cosméticos</h2>
                <p className="text-xs text-[#A9B4C7]">
                  Personalize tabuleiros, molduras e peças com suas moedas virtuais.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-xl border border-[#D4A94F]/30 bg-[#0A183D] px-3 py-1.5">
                <Coins className="h-4 w-4 text-[#D4A94F]" />
                <span className="font-display text-xs font-extrabold text-[#F5D37A]">
                  {virtualCoins} moedas
                </span>
              </div>
              <Button variant="premium" size="sm">
                Acessar Loja
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Modal de Ação Rápida ao clicar em qualquer jogo */}
      <GameActionModal
        game={selectedGame}
        open={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
