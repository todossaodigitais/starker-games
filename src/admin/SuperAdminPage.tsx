import { useState } from 'react';
import {
  Activity,
  Gamepad2,
  Lock,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Trophy,
  Users,
  Wallet,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { useApp } from '@/services/appContext';
import { GAMES_CATALOG } from '@/services/demoData';

const ADMIN_MODULES = [
  'Dashboard',
  'Usuários',
  'Jogos',
  'Salas',
  'Torneios',
  'Loja',
  'Assinaturas',
  'Publicidade',
  'Financeiro',
  'Segurança',
  'Configurações',
] as const;

type AdminModule = (typeof ADMIN_MODULES)[number];

export function SuperAdminPage() {
  const { rooms, notify } = useApp();
  const [activeTab, setActiveTab] = useState<AdminModule>('Dashboard');
  const [role, setRole] = useState<'master' | 'moderacao'>('master');
  const [userSearch, setUserSearch] = useState('');
  const [usersList, setUsersList] = useState([
    { id: 'u1', name: 'Marina Costa', tag: '#4821', status: 'Ativo', level: 19 },
    { id: 'u2', name: 'Pedro Alves', tag: '#1190', status: 'Ativo', level: 12 },
    { id: 'u3', name: 'Bruno Teixeira', tag: '#3055', status: 'Em revisão', level: 8 },
  ]);

  const filteredUsers = usersList.filter(
    (u) =>
      !userSearch.trim() ||
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.tag.includes(userSearch)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Badge variant="gold" icon={<Shield className="h-3 w-3" />}>
            PAINEL SUPER ADMIN SEPARADO • DEMONSTRAÇÃO
          </Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
            Administração STARKER GAMES
          </h1>
          <p className="mt-1 text-sm text-[#A9B4C7]">
            Controle granular por nível de acesso para operação, moderação, catálogo e auditoria.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={role === 'master' ? 'premium' : 'secondary'}
            size="sm"
            onClick={() => setRole('master')}
          >
            Perfil: Admin Master
          </Button>
          <Button
            variant={role === 'moderacao' ? 'premium' : 'secondary'}
            size="sm"
            onClick={() => setRole('moderacao')}
          >
            Perfil: Moderação
          </Button>
        </div>
      </div>

      {/* Module Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {ADMIN_MODULES.map((mod) => (
          <button
            key={mod}
            type="button"
            onClick={() => setActiveTab(mod)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              activeTab === mod
                ? 'bg-[#D4A94F] font-semibold text-[#0A183D]'
                : 'border border-[#A9B4C7]/20 bg-[#0F2A5A]/70 text-[#A9B4C7] hover:text-white'
            }`}
          >
            {mod}
          </button>
        ))}
      </div>

      {activeTab === 'Dashboard' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: 'Usuários (Demo)', value: '1.284', icon: Users },
            { label: 'Online agora', value: '142', icon: Activity },
            { label: 'Partidas hoje', value: '418', icon: Gamepad2 },
            { label: 'Salas ativas', value: String(rooms.length), icon: Trophy },
            { label: 'Incidentes', value: '1', icon: ShieldAlert },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card key={kpi.label}>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A9B4C7]">{kpi.label}</span>
                  <Icon className="h-4 w-4 text-[#D4A94F]" />
                </div>
                <p className="mt-2 font-display text-2xl font-extrabold text-[#F5D37A]">
                  {kpi.value}
                </p>
              </Card>
            );
          })}
        </div>
      ) : null}

      {activeTab === 'Usuários' ? (
        <Card>
          <CardHeader title="Gestão de Usuários (Demo)" subtitle="Pesquisa, status e bloqueio preventivo" />
          <div className="mb-4 relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A9B4C7]" />
            <input
              type="text"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Buscar usuário por nome ou #tag..."
              className="w-full rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] py-2 pr-4 pl-10 text-sm text-white"
            />
          </div>
          <div className="space-y-2">
            {filteredUsers.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-4 py-3 text-xs"
              >
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    {u.name} <span className="text-[#A9B4C7]">{u.tag}</span>
                  </p>
                  <p className="text-[#A9B4C7]">Nível {u.level} • Status: {u.status}</p>
                </div>
                <Button
                  variant={u.status === 'Bloqueado' ? 'secondary' : 'danger'}
                  size="sm"
                  onClick={() => {
                    const nextStatus = u.status === 'Bloqueado' ? 'Ativo' : 'Bloqueado';
                    setUsersList((prev) =>
                      prev.map((item) => (item.id === u.id ? { ...item, status: nextStatus } : item))
                    );
                    notify('Ação administrativa (Demo)', `${u.name} marcado como ${nextStatus}.`, 'info');
                  }}
                >
                  {u.status === 'Bloqueado' ? 'Desbloquear' : 'Bloquear'}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {activeTab === 'Jogos' ? (
        <Card>
          <CardHeader title="Catálogo e Disponibilidade" subtitle="Ativação e status dos jogos na plataforma" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GAMES_CATALOG.map((g) => (
              <div
                key={g.id}
                className="flex items-center justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 p-3 text-xs"
              >
                <div>
                  <p className="font-display font-bold text-white">{g.name}</p>
                  <p className="text-[#A9B4C7]">{g.category}</p>
                </div>
                <Badge variant={g.status === 'Disponível' ? 'success' : 'gold'}>{g.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {activeTab === 'Financeiro' ? (
        <Card variant="gold">
          <CardHeader
            title="Módulo Financeiro e Auditoria"
            subtitle="Acesso restrito exclusivamente a administradores autorizados"
          />
          {role !== 'master' ? (
            <div className="flex items-center gap-3 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-4 text-xs text-[#FCA5A5]">
              <Lock className="h-5 w-5 shrink-0" />
              <span>
                Acesso bloqueado para o perfil <strong>Moderação</strong>. Apenas <strong>Admin Master</strong> autorizado pode visualizar relatórios financeiros sensíveis.
              </span>
            </div>
          ) : (
            <div className="space-y-3 text-xs text-[#A9B4C7]">
              <p className="flex items-center gap-2 text-sm font-bold text-white">
                <Wallet className="h-4 w-4 text-[#D4A94F]" /> Conciliação & Auditoria (Demonstrativo)
              </p>
              <p>Operações financeiras reais e custódia permanecem desativadas nesta fase do protótipo.</p>
            </div>
          )}
        </Card>
      ) : null}

      {activeTab !== 'Dashboard' &&
      activeTab !== 'Usuários' &&
      activeTab !== 'Jogos' &&
      activeTab !== 'Financeiro' ? (
        <Card>
          <CardHeader
            title={`Módulo ${activeTab}`}
            subtitle="Estrutura administrativa preparada para integração com API Node.js/PostgreSQL"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 p-4 text-xs text-[#A9B4C7]">
            <span className="flex items-center gap-2">
              {activeTab === 'Loja' ? (
                <ShoppingBag className="h-4 w-4 text-[#D4A94F]" />
              ) : (
                <Settings className="h-4 w-4 text-[#D4A94F]" />
              )}
              Painel demonstrativo de <strong>{activeTab}</strong> ativo e pronto para configuração.
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                notify(`Módulo ${activeTab}`, 'Configuração demonstrativa salva localmente.', 'success')
              }
            >
              Salvar ajustes demo
            </Button>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
