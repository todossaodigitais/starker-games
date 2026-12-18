import { useState } from 'react';
import {
  Ban,
  Check,
  Flag,
  MessageCircle,
  Search,
  UserMinus,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/services/appContext';
import { ONLINE_FRIENDS, type FriendItem } from '@/services/demoData';

export function CommunityFriendsPage() {
  const { notify } = useApp();
  const [friends, setFriends] = useState<FriendItem[]>(ONLINE_FRIENDS);
  const [pendingRequests, setPendingRequests] = useState([
    { id: 'req-1', name: 'Gabriel Nunes', tag: '#8820', level: 15 },
    { id: 'req-2', name: 'Sofia Lima', tag: '#2041', level: 11 },
  ]);
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [searchTag, setSearchTag] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<FriendItem | null>(null);
  const [chatTarget, setChatTarget] = useState<FriendItem | null>(null);
  const [dmText, setDmText] = useState('');
  const [dmLog, setDmLog] = useState<Record<string, string[]>>({});

  const visibleFriends = friends.filter(
    (f) =>
      !blockedIds.includes(f.id) &&
      (!searchTag.trim() ||
        f.name.toLowerCase().includes(searchTag.toLowerCase()) ||
        f.tag.includes(searchTag))
  );

  const handleAddByTag = () => {
    if (!searchTag.trim()) return;
    notify('Solicitação enviada (Demo)', `Convite enviado para "${searchTag.trim()}".`, 'success');
    setSearchTag('');
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="gold">COMUNIDADE & SOCIAL</Badge>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
          Amigos, Grupos e Perfis
        </h1>
        <p className="mt-1 text-sm text-[#A9B4C7]">
          Gerencie amizades, solicitações, mensagens demonstrativas e ferramentas de proteção/bloqueio.
        </p>
      </div>

      {/* Add Friend / Search */}
      <Card padding="sm" className="flex flex-wrap gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A9B4C7]" />
          <input
            type="text"
            value={searchTag}
            onChange={(e) => setSearchTag(e.target.value)}
            placeholder="Filtrar amigos ou adicionar por #tag (ex.: #4821)..."
            className="w-full rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] py-2.5 pr-4 pl-10 text-sm text-white"
          />
        </div>
        <Button variant="premium" leftIcon={<UserPlus className="h-4 w-4" />} onClick={handleAddByTag}>
          Enviar solicitação
        </Button>
      </Card>

      {/* Pending Requests */}
      {pendingRequests.length > 0 ? (
        <Card variant="gold">
          <CardHeader title="Solicitações pendentes" subtitle="Aceite ou recuse pedidos de amizade" />
          <div className="grid gap-3 md:grid-cols-2">
            {pendingRequests.map((req) => (
              <div
                key={req.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/75 p-3"
              >
                <div className="flex items-center gap-2.5">
                  <Avatar name={req.name} size="sm" />
                  <div>
                    <p className="text-xs font-bold text-white">
                      {req.name} <span className="text-[#A9B4C7]">{req.tag}</span>
                    </p>
                    <p className="text-[11px] text-[#A9B4C7]">Nível {req.level}</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setFriends((prev) => [
                        {
                          id: req.id,
                          name: req.name,
                          tag: req.tag,
                          level: req.level,
                          online: true,
                          activity: 'Novo amigo no clube',
                        },
                        ...prev,
                      ]);
                      setPendingRequests((prev) => prev.filter((r) => r.id !== req.id));
                      notify('Amizade confirmada', `${req.name} adicionado à sua lista.`, 'success');
                    }}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setPendingRequests((prev) => prev.filter((r) => r.id !== req.id))
                    }
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {/* Friends Grid */}
      <div className="grid gap-3 md:grid-cols-2">
        {visibleFriends.map((f) => (
          <Card key={f.id} className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelectedProfile(f)}
              className="flex items-center gap-3 text-left"
            >
              <Avatar name={f.name} online={f.online} premiumFrame={f.premiumFrame} />
              <div>
                <p className="font-display text-sm font-bold text-white hover:text-[#F5D37A]">
                  {f.name} <span className="text-xs font-normal text-[#A9B4C7]">{f.tag}</span>
                </p>
                <p className="text-xs text-[#A9B4C7]">
                  Nível {f.level} • {f.activity}
                </p>
              </div>
            </button>

            <div className="flex gap-1.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setChatTarget(f)}
                aria-label={`Mensagem para ${f.name}`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={!f.online}
                onClick={() =>
                  notify('Convite enviado (Demo)', `${f.name} foi convidado para jogar.`, 'info')
                }
              >
                <Users className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                aria-label={`Remover ${f.name}`}
                onClick={() => {
                  setFriends((prev) => prev.filter((item) => item.id !== f.id));
                  notify('Amigo removido', `${f.name} foi removido da sua lista.`, 'info');
                }}
              >
                <UserMinus className="h-3.5 w-3.5" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Public Profile Modal */}
      <Modal
        open={selectedProfile !== null}
        onClose={() => setSelectedProfile(null)}
        title="Perfil Público (Demonstração)"
        footer={
          selectedProfile ? (
            <>
              <Button
                variant="danger"
                size="sm"
                leftIcon={<Ban className="h-4 w-4" />}
                onClick={() => {
                  setBlockedIds((prev) => [...prev, selectedProfile.id]);
                  notify('Usuário bloqueado', `${selectedProfile.name} foi bloqueado.`, 'warning');
                  setSelectedProfile(null);
                }}
              >
                Bloquear
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Flag className="h-4 w-4" />}
                onClick={() => {
                  notify('Denúncia registrada (Demo)', `Protocolo aberto para ${selectedProfile.name}.`, 'info');
                  setSelectedProfile(null);
                }}
              >
                Denunciar
              </Button>
            </>
          ) : null
        }
      >
        {selectedProfile ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar
                name={selectedProfile.name}
                size="lg"
                online={selectedProfile.online}
                premiumFrame={selectedProfile.premiumFrame}
              />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {selectedProfile.name} {selectedProfile.tag}
                </h3>
                <p className="text-xs text-[#F5D37A]">Nível {selectedProfile.level} • Estrategista</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-3 text-center text-xs">
              <div>
                <p className="font-display text-base font-bold text-[#F5D37A]">42</p>
                <p className="text-[#A9B4C7]">Vitórias (Demo)</p>
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">18</p>
                <p className="text-[#A9B4C7]">Derrotas (Demo)</p>
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">5</p>
                <p className="text-[#A9B4C7]">Medalhas</p>
              </div>
            </div>
            <p className="text-xs text-[#A9B4C7]">
              Jogos favoritos: Dominó, Xadrez. Controles de privacidade respeitam regras de proteção e LGPD.
            </p>
          </div>
        ) : null}
      </Modal>

      {/* Direct Message Modal */}
      <Modal
        open={chatTarget !== null}
        onClose={() => setChatTarget(null)}
        title={chatTarget ? `Mensagem — ${chatTarget.name}` : 'Chat'}
      >
        {chatTarget ? (
          <div className="space-y-3">
            <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-3 text-xs">
              <p className="text-[#A9B4C7]">Conversa demonstrativa com {chatTarget.name}:</p>
              {(dmLog[chatTarget.id] || []).map((msg, i) => (
                <div key={i} className="rounded-lg bg-[#0F2A5A] px-3 py-1.5 text-white">
                  Você: {msg}
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={dmText}
                onChange={(e) => setDmText(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1 rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-xs text-white"
              />
              <Button
                variant="premium"
                size="sm"
                onClick={() => {
                  if (!dmText.trim()) return;
                  setDmLog((prev) => ({
                    ...prev,
                    [chatTarget.id]: [...(prev[chatTarget.id] || []), dmText.trim()],
                  }));
                  setDmText('');
                }}
              >
                Enviar
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
