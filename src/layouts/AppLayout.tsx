import { useState, type ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Coins,
  Crown,
  DoorOpen,
  Gamepad2,
  Home,
  Info,
  Menu,
  Settings,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Trophy,
  User,
  Users,
  Wallet,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { StarkerLogo } from '@/components/brand/StarkerLogo';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { OfflineBanner } from '@/components/ui/States';
import { useNativeBackButton } from '@/hooks/useNativeBackButton';
import { useApp } from '@/services/appContext';

const PRIMARY_NAV = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/jogos', label: 'Jogos', icon: Gamepad2 },
  { to: '/salas', label: 'Salas', icon: DoorOpen },
  { to: '/amigos', label: 'Amigos', icon: Users },
  { to: '/torneios', label: 'Torneios', icon: Trophy },
  { to: '/loja', label: 'Loja', icon: ShoppingBag },
  { to: '/carteira', label: 'Carteira', icon: Wallet },
  { to: '/perfil', label: 'Perfil', icon: User },
  { to: '/notificacoes', label: 'Notificações', icon: Bell },
  { to: '/configuracoes', label: 'Configurações', icon: Settings },
];

const SECONDARY_NAV = [
  { to: '/premium', label: 'Starker Premium', icon: Crown },
  { to: '/seguranca', label: 'Starker Security', icon: ShieldAlert },
  { to: '/institucional', label: 'Institucional & FAQ', icon: Info },
  { to: '/admin', label: 'Painel Super Admin', icon: Shield },
];

const MOBILE_BOTTOM_NAV = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/jogos', label: 'Jogos', icon: Gamepad2 },
  { to: '/salas', label: 'Salas', icon: DoorOpen },
  { to: '/torneios', label: 'Torneios', icon: Trophy },
  { to: '/perfil', label: 'Perfil', icon: User },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const {
    user,
    virtualCoins,
    unreadCount,
    isOffline,
    simulatedOffline,
    toggleSimulatedOffline,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  useNativeBackButton();
  const isGameView = location.pathname.startsWith('/jogar/');

  if (isGameView) {
    return (
      <div className="flex h-dvh w-full flex-col bg-[#050D24] text-white overflow-hidden select-none">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#0A183D] text-white lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#A9B4C7]/15 bg-[#081331]/95 lg:sticky lg:top-0 lg:flex lg:h-dvh">
        <div className="flex h-18 items-center border-b border-[#A9B4C7]/15 px-5">
          <NavLink to="/" className="focus:outline-none">
            <StarkerLogo variant="horizontal" size="sm" />
          </NavLink>
        </div>

        <nav aria-label="Navegação principal" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-1.5 font-display text-[10px] font-bold tracking-[0.18em] text-[#A9B4C7]/70 uppercase">
            Clube Starker
          </p>
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                replace
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F2A5A] text-[#F5D37A] border border-[#D4A94F]/35 shadow-sm'
                      : 'text-[#A9B4C7] hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.label}
                </span>
                {item.to === '/notificacoes' && unreadCount > 0 ? (
                  <span className="rounded-full bg-[#D4A94F] px-1.5 py-0.5 text-[10px] font-bold text-[#0A183D]">
                    {unreadCount}
                  </span>
                ) : null}
              </NavLink>
            );
          })}

          <div className="pt-4">
            <p className="px-3 pb-1.5 font-display text-[10px] font-bold tracking-[0.18em] text-[#A9B4C7]/70 uppercase">
              Ecossistema
            </p>
            {SECONDARY_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  replace
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0F2A5A] text-[#F5D37A] border border-[#D4A94F]/35'
                        : 'text-[#A9B4C7] hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-[#A9B4C7]/15 p-3">
          <button
            type="button"
            onClick={toggleSimulatedOffline}
            className="flex w-full items-center justify-between rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/60 px-3 py-2 text-xs text-[#A9B4C7] transition hover:border-[#D4A94F]/45 hover:text-white"
          >
            <span className="flex items-center gap-2">
              {isOffline ? (
                <WifiOff className="h-4 w-4 text-[#F5D37A]" />
              ) : (
                <Wifi className="h-4 w-4 text-[#22C55E]" />
              )}
              {simulatedOffline ? 'Offline (Simulado)' : isOffline ? 'Sem conexão' : 'Modo Online'}
            </span>
            <span className="text-[10px] font-semibold text-[#F5D37A]">Alternar</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#A9B4C7]/15 bg-[#0A183D]/90 px-4 backdrop-blur-md lg:h-18 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu completo"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/70 text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden">
              <NavLink to="/">
                <StarkerLogo variant="horizontal" size="sm" />
              </NavLink>
            </div>
            <div className="hidden items-center gap-2 lg:flex">
              <Badge variant="gold">PROTÓTIPO DEMONSTRATIVO</Badge>
              <Badge variant={isOffline ? 'danger' : 'success'}>
                {isOffline ? 'Offline' : 'Conectado'}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Virtual Coins */}
            <button
              type="button"
              onClick={() => navigate('/loja')}
              title="Saldo de moedas virtuais (não sacável)"
              className="flex items-center gap-1.5 rounded-xl border border-[#D4A94F]/40 bg-[#0F2A5A]/80 px-2.5 py-1.5 text-xs font-semibold text-[#F5D37A] transition hover:border-[#F5D37A]"
            >
              <Coins className="h-4 w-4 text-[#D4A94F]" aria-hidden="true" />
              <span>{virtualCoins.toLocaleString('pt-BR')}</span>
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={() => navigate('/notificacoes')}
              aria-label="Notificações"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/70 text-[#A9B4C7] transition hover:border-[#D4A94F]/45 hover:text-white"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 ? (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#D4A94F]" />
              ) : null}
            </button>

            {/* User Profile Pill */}
            <button
              type="button"
              onClick={() => navigate('/perfil')}
              className="flex items-center gap-2.5 rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/70 p-1 pr-2.5 transition hover:border-[#D4A94F]/45"
            >
              <Avatar name={user.name} size="sm" online={!isOffline} premiumFrame />
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-white">{user.name}</p>
                <p className="text-[10px] font-medium text-[#F5D37A]">Nível {user.level}</p>
              </div>
            </button>
          </div>
        </header>

        {/* Page body */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 px-4 pt-4 pb-24 sm:px-6 lg:py-6">
          <OfflineBanner
            isOffline={isOffline}
            onGoOfflineGames={() => navigate('/jogos?modo=offline')}
          />
          {children}
        </main>
      </div>

      {/* Mobile / Android Bottom Navigation (5 items exact from Prompt Section 5) */}
      <nav
        aria-label="Navegação inferior Android"
        className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-5 border-t border-[#A9B4C7]/15 bg-[#081331]/95 px-1 pt-1.5 pb-[calc(0.45rem+var(--safe-bottom))] backdrop-blur-lg lg:hidden"
      >
        {MOBILE_BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              replace
              className={({ isActive }) =>
                `flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-medium transition ${
                  isActive ? 'text-[#F5D37A]' : 'text-[#A9B4C7] hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Mobile Full Menu Drawer */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 flex bg-[#040A1C]/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-72 flex-col border-r border-[#A9B4C7]/20 bg-[#0A183D] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <StarkerLogo variant="horizontal" size="sm" />
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A9B4C7] hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto">
              {[...PRIMARY_NAV, ...SECONDARY_NAV].map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    replace
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-[#0F2A5A] text-[#F5D37A] border border-[#D4A94F]/35'
                          : 'text-[#A9B4C7] hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </NavLink>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                toggleSimulatedOffline();
                setMobileMenuOpen(false);
              }}
              className="mt-3 flex items-center justify-between rounded-xl border border-[#D4A94F]/35 bg-[#0F2A5A] px-3 py-2.5 text-xs text-white"
            >
              <span>{isOffline ? 'Voltar ao modo Online' : 'Simular modo Offline'}</span>
              {isOffline ? <WifiOff className="h-4 w-4 text-[#F5D37A]" /> : <Wifi className="h-4 w-4 text-[#22C55E]" />}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
