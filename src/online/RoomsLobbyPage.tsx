import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Check,
  DoorOpen,
  KeyRound,
  Lock,
  MessageSquare,
  Play,
  Plus,
  Send,
  Share2,
  Users,
} from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useApp, type ExtendedRoom } from '@/services/appContext';
import { GAMES_CATALOG } from '@/services/demoData';

export function RoomsLobbyPage() {
  const { rooms, createRoom, user, notify } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Create Modal state
  const [createModalOpen, setCreateModalOpen] = useState(
    Boolean(searchParams.get('criar'))
  );
  const [gameId, setGameId] = useState(searchParams.get('criar') || 'domino');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [playersMax, setPlayersMax] = useState(4);
  const [mode, setMode] = useState<'Gratuita' | 'Premium' | 'Competitiva (Demo)'>('Gratuita');
  const [isPrivate, setIsPrivate] = useState(false);
  const [password, setPassword] = useState('');
  const [timeLimit, setTimeLimit] = useState('10 min');
  const [rules, setRules] = useState('Regras oficiais do clube');

  // Quick join code state
  const [roomCodeInput, setRoomCodeInput] = useState('');

  // Filters
  const [filterMode, setFilterMode] = useState<'all' | 'free' | 'game'>('all');
  const [selectedGameFilter, setSelectedGameFilter] = useState('todos');

  // Active lobby modal
  const [activeRoom, setActiveRoom] = useState<ExtendedRoom | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string }>>([
    { sender: 'Sistema Starker', text: 'Lobby conectado. Combine as regras no chat antes de iniciar!' },
    { sender: 'Marina Costa', text: 'Pronta para começar quando todos confirmarem.' },
  ]);

  const handleCreate = () => {
    const selected = GAMES_CATALOG.find((g) => g.id === gameId) || GAMES_CATALOG[0];
    const created = createRoom({
      name: name.trim() || `Mesa ${selected.name}`,
      description: description.trim() || `Partida de ${selected.name} com ${rules}.`,
      gameId: selected.id,
      gameName: selected.name,
      mode,
      creator: user.name,
      playersMax,
      isPrivate,
      hasPassword: isPrivate && password.trim().length > 0,
      timeLimit,
      rules,
    });
    setName('');
    setDescription('');
    setPassword('');
    setCreateModalOpen(false);
    setActiveRoom(created);
    setIsReady(true);
    notify('Sala criada com sucesso', 'Você agora é o anfitrião do lobby.', 'success');
  };

  const handleQuickJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomCodeInput.trim()) return;
    const found = rooms.find(
      (r) => r.id.toLowerCase().includes(roomCodeInput.trim().toLowerCase())
    ) || rooms[0];

    if (found) {
      setActiveRoom(found);
      setIsReady(false);
      setRoomCodeInput('');
      notify('Conectado à sala', `Entrando no lobby de ${found.name}.`, 'success');
    }
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [...prev, { sender: user.name, text: chatInput.trim() }]);
    setChatInput('');
  };

  const filteredRooms = rooms.filter((room) => {
    if (filterMode === 'free' && room.mode !== 'Gratuita') return false;
    if (filterMode === 'game' && selectedGameFilter !== 'todos' && room.gameId !== selectedGameFilter)
      return false;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="gold">SALAS & LOBBY</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
            Salas de Partida
          </h1>
          <p className="mt-1 text-xs text-[#A9B4C7]">
            Crie sua própria mesa online ou entre em salas abertas e privadas por código ou link.
          </p>
        </div>
      </div>

      {/* Cards de Ação Rápida: Criar Sala + Entrar por Código */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Card 1: Criar Sala */}
        <Card interactive onClick={() => setCreateModalOpen(true)} className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4A94F]/20 text-[#F5D37A]">
              <Plus className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-white">Criar Nova Sala</h3>
              <p className="text-xs text-[#A9B4C7]">Configure regras, tempo e privacidade</p>
            </div>
          </div>
          <Button variant="premium" size="sm">
            Criar
          </Button>
        </Card>

        {/* Card 2: Entrar por Código ou Link */}
        <Card className="p-4">
          <form onSubmit={handleQuickJoin} className="flex items-center gap-2">
            <div className="relative flex-1">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A9B4C7]" />
              <input
                type="text"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value)}
                placeholder="Código ou link da sala..."
                className="w-full rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] py-2 pr-3 pl-9 text-xs text-white placeholder:text-[#A9B4C7]/60"
              />
            </div>
            <Button variant="secondary" size="sm" type="submit">
              Entrar
            </Button>
          </form>
        </Card>
      </div>

      {/* Abas e Filtros de Salas */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A9B4C7]/15 pb-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              filterMode === 'all'
                ? 'bg-[#0F2A5A] text-[#F5D37A] border border-[#D4A94F]/40'
                : 'text-[#A9B4C7] hover:text-white'
            }`}
          >
            Todas as Salas ({rooms.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('free')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              filterMode === 'free'
                ? 'bg-[#0F2A5A] text-[#F5D37A] border border-[#D4A94F]/40'
                : 'text-[#A9B4C7] hover:text-white'
            }`}
          >
            Salas Gratuitas
          </button>
        </div>

        {/* Filtro por Jogo */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#A9B4C7]">Jogo:</span>
          <select
            value={selectedGameFilter}
            onChange={(e) => {
              setSelectedGameFilter(e.target.value);
              setFilterMode(e.target.value === 'todos' ? 'all' : 'game');
            }}
            className="rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] px-2.5 py-1 text-xs text-white"
          >
            <option value="todos">Todos os Jogos</option>
            {GAMES_CATALOG.filter((g) => g.status === 'Disponível').map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lista de Salas em Cards Compactos */}
      <div className="grid gap-3 sm:grid-cols-2">
        {filteredRooms.map((room) => (
          <Card key={room.id} interactive className="flex flex-col justify-between gap-3 p-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <DoorOpen className="h-4 w-4 text-[#D4A94F]" />
                  <span className="font-display text-sm font-bold text-white truncate max-w-[180px]">
                    {room.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant={room.mode === 'Premium' ? 'gold' : 'navy'}>{room.mode}</Badge>
                  {room.isPrivate && (
                    <Badge variant="neutral" icon={<Lock className="h-2.5 w-2.5" />}>
                      Privada
                    </Badge>
                  )}
                </div>
              </div>

              <p className="mt-1.5 text-xs text-[#F5D37A] font-medium">
                {room.gameName}
              </p>
              <p className="text-[11px] text-[#A9B4C7]">
                Criada por {room.creator} • {room.rules || 'Regras padrão'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#A9B4C7]/15">
              <span className="text-xs text-[#A9B4C7] flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {room.playersCurrent} / {room.playersMax} vagas
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setActiveRoom(room);
                  setIsReady(false);
                }}
              >
                Entrar no Lobby
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal Limpo de Criação de Sala */}
      <Modal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Criar Sala de Jogo"
        subtitle="Configure as regras e privacidade da sua mesa"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreateModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="premium" leftIcon={<Plus className="h-4 w-4" />} onClick={handleCreate}>
              Criar e Abrir Lobby
            </Button>
          </>
        }
      >
        <div className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Jogo</label>
            <select
              value={gameId}
              onChange={(e) => setGameId(e.target.value)}
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            >
              {GAMES_CATALOG.filter((g) => g.status === 'Disponível').map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Nome da Sala</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Mesa dos Amigos, Treino Rápido..."
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Regras Específicas</label>
            <input
              type="text"
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              placeholder="Ex.: Regras oficiais do clube"
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Modalidade</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as typeof mode)}
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-xs text-white"
              >
                <option value="Gratuita">Gratuita</option>
                <option value="Premium">Premium</option>
                <option value="Competitiva (Demo)">Competitiva (Demo)</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Jogadores</label>
              <select
                value={playersMax}
                onChange={(e) => setPlayersMax(Number(e.target.value))}
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-xs text-white"
              >
                <option value={2}>2 Jogadores</option>
                <option value={4}>4 Jogadores (Duplas)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Tempo por Lance</label>
              <select
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-xs text-white"
              >
                <option value="5 min">5 min (Rápido)</option>
                <option value="10 min">10 min (Padrão)</option>
                <option value="15 min">15 min (Clássico)</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Privacidade</label>
              <button
                type="button"
                onClick={() => setIsPrivate((p) => !p)}
                className={`w-full rounded-xl border py-2 text-xs font-medium transition ${
                  isPrivate
                    ? 'border-[#D4A94F] bg-[#D4A94F]/15 text-[#F5D37A]'
                    : 'border-[#A9B4C7]/25 bg-[#0A183D] text-[#A9B4C7]'
                }`}
              >
                {isPrivate ? 'Privada (com senha)' : 'Pública (Aberta)'}
              </button>
            </div>
          </div>

          {isPrivate && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#A9B4C7]">Senha de Acesso</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite a senha para os convidados..."
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
              />
            </div>
          )}
        </div>
      </Modal>

      {/* Interactive Lobby Modal */}
      <Modal
        open={activeRoom !== null}
        onClose={() => setActiveRoom(null)}
        title={activeRoom ? `Lobby — ${activeRoom.name}` : 'Lobby'}
        subtitle={
          activeRoom
            ? `${activeRoom.gameName} • ${activeRoom.mode} • Criador: ${activeRoom.creator}`
            : ''
        }
        maxWidth="lg"
        footer={
          activeRoom ? (
            <>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Share2 className="h-4 w-4" />}
                onClick={() => {
                  navigator.clipboard?.writeText?.(window.location.href);
                  notify('Link copiado', 'Compartilhe com seus amigos para entrarem no lobby.', 'success');
                }}
              >
                Compartilhar
              </Button>
              <Button
                variant={isReady ? 'primary' : 'premium'}
                size="sm"
                leftIcon={<Check className="h-4 w-4" />}
                onClick={() => setIsReady((r) => !r)}
              >
                {isReady ? 'Confirmado (Pronto)' : 'Estou Pronto'}
              </Button>
              <Button
                variant="premium"
                size="sm"
                leftIcon={<Play className="h-4 w-4" />}
                onClick={() => {
                  const slug = GAMES_CATALOG.find((g) => g.id === activeRoom.gameId)?.slug || 'domino';
                  setActiveRoom(null);
                  navigate(`/jogar/${slug}`);
                }}
              >
                Iniciar Partida
              </Button>
            </>
          ) : null
        }
      >
        {activeRoom ? (
          <div className="grid gap-4 md:grid-cols-2">
            {/* Participants */}
            <div className="space-y-3">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                Mesa ({activeRoom.playersCurrent}/{activeRoom.playersMax} Jogadores)
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-[#D4A94F]/30 bg-[#0A183D] p-2.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={user.name} size="sm" online premiumFrame />
                    <div>
                      <p className="text-xs font-bold text-white">{user.name} (Você)</p>
                      <p className="text-[10px] text-[#F5D37A]">Anfitrião</p>
                    </div>
                  </div>
                  <Badge variant={isReady ? 'success' : 'navy'}>
                    {isReady ? 'Pronto' : 'Aguardando'}
                  </Badge>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/60 p-2.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar name="Marina Costa" size="sm" online />
                    <div>
                      <p className="text-xs font-bold text-white">Marina Costa</p>
                      <p className="text-[10px] text-[#A9B4C7]">Jogador 2</p>
                    </div>
                  </div>
                  <Badge variant="success">Pronto</Badge>
                </div>

                {Array.from({ length: Math.max(0, activeRoom.playersMax - 2) }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-center rounded-xl border border-dashed border-[#A9B4C7]/20 p-3 text-xs text-[#A9B4C7]"
                  >
                    Vaga Aberta • Aguardando jogador...
                  </div>
                ))}
              </div>
            </div>

            {/* In-lobby chat */}
            <div className="flex flex-col justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-3">
              <div className="flex items-center gap-2 border-b border-[#A9B4C7]/15 pb-2">
                <MessageSquare className="h-4 w-4 text-[#D4A94F]" />
                <h3 className="font-display text-xs font-bold text-white uppercase">Chat da Mesa</h3>
              </div>
              <div className="my-2 max-h-48 flex-1 space-y-2 overflow-y-auto text-xs pr-1">
                {chatMessages.map((msg, i) => (
                  <div key={i} className="rounded-lg bg-[#0F2A5A]/50 p-2">
                    <span className="font-bold text-[#F5D37A]">{msg.sender}: </span>
                    <span className="text-[#A9B4C7]">{msg.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2 border-t border-[#A9B4C7]/15">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  placeholder="Mensagem para o lobby..."
                  className="flex-1 rounded-xl border border-[#A9B4C7]/25 bg-[#081331] px-3 py-1.5 text-xs text-white"
                />
                <Button variant="primary" size="sm" onClick={handleSendChat}>
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
