import { useState } from 'react';
import { Award, Calendar, KeyRound, Medal, Plus, Trophy, Users } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/services/appContext';
import { FEATURED_TOURNAMENTS, GAMES_CATALOG, type TournamentItem } from '@/services/demoData';

const RANKING_DEMO = [
  { pos: 1, name: 'Camila Duarte', title: 'Campeã de Xadrez', pts: 2480, wins: 34 },
  { pos: 2, name: 'Marina Costa', title: 'Estrategista', pts: 2310, wins: 29 },
  { pos: 3, name: 'Jogador Starker', title: 'Estrategista', pts: 2140, wins: 31 },
  { pos: 4, name: 'Pedro Alves', title: 'Mestre do Dominó', pts: 1980, wins: 22 },
];

export function StarkerArenaPage() {
  const { notify } = useApp();
  const [tournaments, setTournaments] = useState<TournamentItem[]>([
    ...FEATURED_TOURNAMENTS,
    {
      id: 'trn-3',
      name: 'Copa Relâmpago Jogo da Velha',
      gameName: 'Jogo da Velha',
      format: 'Chaveamento • 8 jogadores',
      participants: '8 / 8',
      startsIn: 'Encerrado ontem',
      status: 'Encerrado',
      entryType: 'Inscrição gratuita',
    },
  ]);
  const [tab, setTab] = useState<'list' | 'bracket' | 'rankings'>('list');
  const [createOpen, setCreateOpen] = useState(false);
  const [privateCodeInput, setPrivateCodeInput] = useState('');

  const handleJoinPrivateTournament = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privateCodeInput.trim()) return;
    notify('Acesso concedido', `Conectando ao torneio privado #${privateCodeInput.trim()}.`, 'success');
    setPrivateCodeInput('');
  };

  // Create tournament fields (Prompt Section 15)
  const [tName, setTName] = useState('');
  const [tGame, setTGame] = useState('Dominó');
  const [tMode, setTMode] = useState('Individual');
  const [tFormat, setTFormat] = useState('Eliminatória');
  const [tMax, setTMax] = useState('16');
  const [tStart, setTStart] = useState('Amanhã • 20:00');

  const handleCreateTournament = () => {
    const created: TournamentItem = {
      id: `trn-${Date.now()}`,
      name: tName.trim() || `Copa Starker de ${tGame}`,
      gameName: tGame,
      format: `${tFormat} • ${tMode} • ${tMax} vagas`,
      participants: `1 / ${tMax}`,
      startsIn: `${tStart} (Demo)`,
      status: 'Inscrições abertas',
      entryType: 'Inscrição gratuita',
    };
    setTournaments((prev) => [created, ...prev]);
    setCreateOpen(false);
    setTName('');
    notify('Torneio criado (Demo)', `"${created.name}" publicado na Starker Arena.`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Badge variant="gold" icon={<Trophy className="h-3 w-3" />}>
            STARKER ARENA
          </Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
            Torneios, Chaveamentos e Rankings
          </h1>
          <p className="mt-1 text-sm text-[#A9B4C7]">
            Competições organizadas com formatos Eliminatória, Pontos Corridos, Grupos e Liga (ambiente demonstrativo).
          </p>
        </div>

        <Button
          variant="premium"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => setCreateOpen(true)}
        >
          Criar Torneio
        </Button>
      </div>

      {/* Quick Action Cards: Criar Torneio + Entrar com Código Privado */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Card interactive onClick={() => setCreateOpen(true)} className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4A94F]/20 text-[#F5D37A]">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-white">Criar Torneio Próprio</h3>
              <p className="text-xs text-[#A9B4C7]">Organize sua copa privada ou pública</p>
            </div>
          </div>
          <Button variant="premium" size="sm">
            Criar
          </Button>
        </Card>

        <Card className="p-4">
          <form onSubmit={handleJoinPrivateTournament} className="flex items-center gap-2">
            <div className="relative flex-1">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A9B4C7]" />
              <input
                type="text"
                value={privateCodeInput}
                onChange={(e) => setPrivateCodeInput(e.target.value)}
                placeholder="Código ou link de torneio privado..."
                className="w-full rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] py-2 pr-3 pl-9 text-xs text-white placeholder:text-[#A9B4C7]/60"
              />
            </div>
            <Button variant="secondary" size="sm" type="submit">
              Entrar
            </Button>
          </form>
        </Card>
      </div>

      {/* Arena Tabs */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={tab === 'list' ? 'premium' : 'secondary'}
          size="sm"
          onClick={() => setTab('list')}
        >
          Torneios ({tournaments.length})
        </Button>
        <Button
          variant={tab === 'bracket' ? 'premium' : 'secondary'}
          size="sm"
          onClick={() => setTab('bracket')}
        >
          Chaveamento Visual
        </Button>
        <Button
          variant={tab === 'rankings' ? 'premium' : 'secondary'}
          size="sm"
          onClick={() => setTab('rankings')}
        >
          Rankings do Clube
        </Button>
      </div>

      {tab === 'list' ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tournaments.map((t) => (
            <Card key={t.id} variant={t.status === 'Inscrições abertas' ? 'gold' : 'default'}>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="gold">{t.gameName}</Badge>
                <Badge
                  variant={
                    t.status === 'Inscrições abertas'
                      ? 'success'
                      : t.status === 'Em andamento'
                        ? 'navy'
                        : 'neutral'
                  }
                >
                  {t.status}
                </Badge>
              </div>
              <h2 className="mt-3 font-display text-base font-bold text-white">{t.name}</h2>
              <div className="mt-2 space-y-1 text-xs text-[#A9B4C7]">
                <p className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#D4A94F]" /> {t.format} ({t.participants})
                </p>
                <p className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#D4A94F]" /> {t.startsIn}
                </p>
              </div>
              <div className="mt-4 flex gap-2">
                <Button
                  variant={t.status === 'Inscrições abertas' ? 'premium' : 'secondary'}
                  size="sm"
                  className="flex-1"
                  disabled={t.status === 'Encerrado'}
                  onClick={() =>
                    notify('Inscrição confirmada (Demo)', `Você está inscrito em ${t.name}.`, 'success')
                  }
                >
                  {t.status === 'Inscrições abertas' ? `Inscrever (${t.entryType})` : t.status}
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setTab('bracket')}>
                  Chave
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === 'bracket' ? (
        <Card variant="gold">
          <CardHeader
            title="Chaveamento — Taça Starker de Dominó (Demo)"
            subtitle="Acompanhamento de Oitavas, Quartas, Semifinais, Final e Campeão"
          />
          <div className="grid gap-4 overflow-x-auto pb-2 md:grid-cols-4">
            {/* Quartas */}
            <div className="space-y-3">
              <p className="font-display text-xs font-bold text-[#F5D37A] uppercase">Quartas</p>
              {[
                ['Jogador Starker ✓', 'Bruno Teixeira'],
                ['Marina Costa ✓', 'Rafael S.'],
                ['Camila Duarte ✓', 'Lucas M.'],
                ['Pedro Alves ✓', 'Helena R.'],
              ].map(([p1, p2], i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] p-2.5 text-xs"
                >
                  <p className="font-semibold text-[#F5D37A]">{p1}</p>
                  <div className="my-1 h-px bg-[#A9B4C7]/15" />
                  <p className="text-[#A9B4C7]">{p2}</p>
                </div>
              ))}
            </div>

            {/* Semifinais */}
            <div className="space-y-6 md:pt-8">
              <p className="font-display text-xs font-bold text-[#F5D37A] uppercase">Semifinais</p>
              {[
                ['Jogador Starker ✓', 'Marina Costa'],
                ['Camila Duarte ✓', 'Pedro Alves'],
              ].map(([p1, p2], i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#D4A94F]/35 bg-[#0A183D] p-3 text-xs"
                >
                  <p className="font-semibold text-[#F5D37A]">{p1}</p>
                  <div className="my-1.5 h-px bg-[#A9B4C7]/15" />
                  <p className="text-[#A9B4C7]">{p2}</p>
                </div>
              ))}
            </div>

            {/* Final */}
            <div className="space-y-4 md:pt-20">
              <p className="font-display text-xs font-bold text-[#F5D37A] uppercase">Final</p>
              <div className="rounded-xl border border-[#D4A94F] bg-[#133166] p-3.5 text-xs shadow-lg">
                <p className="font-bold text-white">Jogador Starker</p>
                <div className="my-2 h-px bg-[#D4A94F]/30" />
                <p className="font-bold text-[#F5D37A]">Camila Duarte</p>
                <Badge variant="gold" className="mt-2">
                  Em breve (Demo)
                </Badge>
              </div>
            </div>

            {/* Campeão */}
            <div className="space-y-4 md:pt-20">
              <p className="font-display text-xs font-bold text-[#F5D37A] uppercase">Campeão</p>
              <div className="flex flex-col items-center rounded-2xl border border-[#D4A94F] bg-[#0A183D] p-5 text-center">
                <Award className="h-9 w-9 text-[#F5D37A]" />
                <p className="mt-2 font-display text-sm font-bold text-white">A definir</p>
                <p className="mt-1 text-[11px] text-[#A9B4C7]">Validação futura pelo servidor</p>
              </div>
            </div>
          </div>
        </Card>
      ) : null}

      {tab === 'rankings' ? (
        <Card>
          <CardHeader title="Ranking Geral (Demonstração)" subtitle="Pontuação de temporada do clube" />
          <div className="space-y-2">
            {RANKING_DEMO.map((r) => (
              <div
                key={r.pos}
                className="flex items-center justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/75 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4A94F]/20 font-display font-bold text-[#F5D37A]">
                    #{r.pos}
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-white">{r.name}</p>
                    <p className="text-[11px] text-[#A9B4C7]">{r.title}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="flex items-center justify-end gap-1 font-display font-bold text-[#F5D37A]">
                    <Medal className="h-3.5 w-3.5" /> {r.pts} pts
                  </p>
                  <p className="text-[11px] text-[#A9B4C7]">{r.wins} vitórias</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {/* Create Tournament Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Criar Torneio (Demonstração)"
        subtitle="Configure formato, modalidade e número de vagas"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>
              Cancelar
            </Button>
            <Button variant="premium" onClick={handleCreateTournament}>
              Publicar Torneio
            </Button>
          </>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs text-[#A9B4C7]">Nome do torneio</label>
            <input
              type="text"
              value={tName}
              onChange={(e) => setTName(e.target.value)}
              placeholder="Ex.: Copa Noturna Starker"
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#A9B4C7]">Jogo</label>
            <select
              value={tGame}
              onChange={(e) => setTGame(e.target.value)}
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            >
              {GAMES_CATALOG.filter((g) => g.status === 'Disponível').map((g) => (
                <option key={g.id} value={g.name}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#A9B4C7]">Modalidade</label>
            <select
              value={tMode}
              onChange={(e) => setTMode(e.target.value)}
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            >
              <option value="Individual">Individual</option>
              <option value="Duplas">Duplas</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#A9B4C7]">Formato</label>
            <select
              value={tFormat}
              onChange={(e) => setTFormat(e.target.value)}
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            >
              <option value="Eliminatória">Eliminatória</option>
              <option value="Pontos corridos">Pontos corridos</option>
              <option value="Grupos">Grupos</option>
              <option value="Chaveamento">Chaveamento</option>
              <option value="Liga">Liga</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#A9B4C7]">Participantes</label>
            <select
              value={tMax}
              onChange={(e) => setTMax(e.target.value)}
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            >
              <option value="8">8</option>
              <option value="16">16</option>
              <option value="32">32</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs text-[#A9B4C7]">Data de início</label>
            <input
              type="text"
              value={tStart}
              onChange={(e) => setTStart(e.target.value)}
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
