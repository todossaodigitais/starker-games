import { Check, Crown, Medal, Shield, Trophy } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { getAllOfflineStats } from '@/offline/offlineStorage';
import { useApp } from '@/services/appContext';

const AVAILABLE_TITLES = [
  'Mestre do Dominó',
  'Estrategista',
  'Campeão de Xadrez',
  'Jogador Veterano',
  'Colecionador',
  'Lenda Starker',
];

const MEDALS = [
  { name: 'Coroa Inicial', desc: 'Completou o primeiro acesso no clube', earned: true },
  { name: 'Estrategista', desc: 'Alcançou 2.500 XP na temporada demo', earned: true },
  { name: 'Mestre Offline', desc: 'Disputou partidas locais sem conexão', earned: true },
  { name: 'Campeão da Arena', desc: 'Vença um torneio Starker Arena', earned: false },
];

export function ProfileProgressionPage() {
  const { user, xp, equippedTitle, equipTitle, equippedBoardTheme, inventoryIds } = useApp();
  const offlineStats = Object.values(getAllOfflineStats());
  const xpPercent = Math.min(100, Math.round((xp / user.xpNext) * 100));

  return (
    <div className="space-y-6">
      <Card variant="gold" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={user.name} size="xl" online premiumFrame />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold">{equippedTitle}</Badge>
              <Badge variant="navy">Tema: {equippedBoardTheme}</Badge>
            </div>
            <h1 className="mt-1.5 font-display text-2xl font-extrabold text-white">{user.name}</h1>
            <p className="text-xs text-[#A9B4C7]">
              {user.handle} • Nível {user.level} • {xp} / {user.xpNext} XP (Dados demonstrativos)
            </p>
            <div className="mt-2.5 h-2 w-56 overflow-hidden rounded-full bg-[#0A183D]">
              <div
                className="starker-gold-gradient h-full rounded-full"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-5 text-center">
          <div>
            <p className="font-display text-2xl font-extrabold text-[#F5D37A]">{user.wins}</p>
            <p className="text-[11px] text-[#A9B4C7]">Vitórias (Demo)</p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-white">{user.matchesPlayed}</p>
            <p className="text-[11px] text-[#A9B4C7]">Partidas (Demo)</p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-white">{inventoryIds.length}</p>
            <p className="text-[11px] text-[#A9B4C7]">Itens</p>
          </div>
        </div>
      </Card>

      {/* Equipable Titles */}
      <Card>
        <CardHeader
          title="Títulos de Clube"
          subtitle="Selecione o título exibido no seu perfil público e lobbies"
        />
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_TITLES.map((t) => {
            const active = equippedTitle === t;
            return (
              <Button
                key={t}
                variant={active ? 'premium' : 'secondary'}
                size="sm"
                leftIcon={active ? <Check className="h-3.5 w-3.5" /> : <Crown className="h-3.5 w-3.5" />}
                onClick={() => equipTitle(t)}
              >
                {t}
              </Button>
            );
          })}
        </div>
      </Card>

      {/* Medals & Achievements */}
      <Card>
        <CardHeader title="Medalhas e Conquistas" subtitle="Progressão gratuita e cosmética" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MEDALS.map((m) => (
            <div
              key={m.name}
              className={`rounded-xl border p-4 ${
                m.earned
                  ? 'border-[#D4A94F]/45 bg-[#0A183D]/80'
                  : 'border-[#A9B4C7]/15 bg-[#0A183D]/40 opacity-65'
              }`}
            >
              <div className="flex items-center justify-between">
                {m.earned ? (
                  <Medal className="h-7 w-7 text-[#D4A94F]" />
                ) : (
                  <Shield className="h-7 w-7 text-[#A9B4C7]" />
                )}
                <Badge variant={m.earned ? 'success' : 'neutral'}>
                  {m.earned ? 'Desbloqueada' : 'Bloqueada'}
                </Badge>
              </div>
              <p className="mt-3 font-display text-sm font-bold text-white">{m.name}</p>
              <p className="mt-1 text-xs text-[#A9B4C7]">{m.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Real Local Offline Stats */}
      <Card>
        <CardHeader
          title="Estatísticas Offline Locais"
          subtitle="Dados reais gravados neste dispositivo em partidas contra IA ou locais"
        />
        {offlineStats.length === 0 ? (
          <p className="text-xs text-[#A9B4C7]">
            Nenhuma partida offline concluída ainda neste navegador. Jogue Dominó, Xadrez, Velha ou Pontos e Quadrados para registrar aqui!
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {offlineStats.map((st) => (
              <div
                key={st.gameSlug}
                className="rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#D4A94F]" />
                  <span className="font-display text-sm font-bold text-white capitalize">
                    {st.gameSlug.replace(/-/g, ' ')}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#A9B4C7]">
                  Partidas: <strong className="text-white">{st.played}</strong> • Vitórias:{' '}
                  <strong className="text-[#22C55E]">{st.wins}</strong> • Empates:{' '}
                  <strong className="text-white">{st.draws}</strong>
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
