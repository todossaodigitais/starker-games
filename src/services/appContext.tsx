import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_TABLE_THEME_ID,
  DEMO_USER,
  INITIAL_NOTIFICATIONS,
  INITIAL_ROOMS,
  TABLE_THEMES,
  type NotificationItem,
  type RoomItem,
} from './demoData';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'info' | 'success' | 'warning';
}

export interface ExtendedRoom extends RoomItem {
  description?: string;
  timeLimit?: string;
  rules?: string;
  hasPassword?: boolean;
}

export interface AdRewardEntry {
  id: string;
  amount: number;
  date: string;
  label: string;
}

interface AppContextValue {
  user: typeof DEMO_USER;
  virtualCoins: number;
  xp: number;
  rooms: ExtendedRoom[];
  notifications: NotificationItem[];
  unreadCount: number;
  inventoryIds: string[];
  equippedFrameId: string;
  equippedTitle: string;
  equippedBoardTheme: string;
  /** Tema de mesa 3D equipado (padrão do clube ou comprado na loja). */
  equippedTableThemeId: string;
  adHistory: AdRewardEntry[];
  isOnline: boolean;
  isOffline: boolean;
  simulatedOffline: boolean;
  toggleSimulatedOffline: () => void;
  showSplash: boolean;
  dismissSplash: () => void;
  addCoins: (amount: number, reason: string) => void;
  spendCoins: (amount: number, itemName: string, itemId?: string) => boolean;
  equipInventoryItem: (itemId: string, category: string, name: string) => void;
  equipTitle: (title: string) => void;
  recordAdReward: (amount: number, label: string) => void;
  addXp: (amount: number) => void;
  createRoom: (room: Omit<ExtendedRoom, 'id' | 'playersCurrent' | 'status'>) => ExtendedRoom;
  markAllNotificationsRead: () => void;
  notify: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const SPLASH_STORAGE_KEY = 'starker_seen_splash_v1';
const PLAYER_PROFILE_KEY = 'starker_player_profile_v2';

interface StoredPlayerProfile {
  virtualCoins: number;
  inventoryIds: string[];
  equippedFrameId: string;
  equippedBoardTheme: string;
  equippedTableThemeId: string;
}

function loadPlayerProfile(): Partial<StoredPlayerProfile> {
  try {
    const raw = localStorage.getItem(PLAYER_PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Partial<StoredPlayerProfile>) : {};
  } catch {
    return {};
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const { isOnline, isOffline, simulatedOffline, toggleSimulatedOffline } = useOnlineStatus();
  const [storedProfile] = useState<Partial<StoredPlayerProfile>>(() => loadPlayerProfile());
  const [virtualCoins, setVirtualCoins] = useState(
    () => storedProfile.virtualCoins ?? DEMO_USER.virtualCoins
  );
  const [xp, setXp] = useState(DEMO_USER.xp);
  const [rooms, setRooms] = useState<ExtendedRoom[]>(INITIAL_ROOMS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [inventoryIds, setInventoryIds] = useState<string[]>(
    () => storedProfile.inventoryIds ?? ['st-frame-default', 'st-theme-navy']
  );
  const [equippedFrameId, setEquippedFrameId] = useState(
    () => storedProfile.equippedFrameId ?? 'st-frame-default'
  );
  const [equippedTitle, setEquippedTitle] = useState(DEMO_USER.title);
  const [equippedBoardTheme, setEquippedBoardTheme] = useState(
    () => storedProfile.equippedBoardTheme ?? 'Marinho Clássico'
  );
  const [equippedTableThemeId, setEquippedTableThemeId] = useState(
    () => storedProfile.equippedTableThemeId ?? DEFAULT_TABLE_THEME_ID
  );
  const [adHistory, setAdHistory] = useState<AdRewardEntry[]>([
    { id: 'ad-1', amount: 100, date: 'Hoje • 19:20', label: 'Boas-vindas Clube (Demo)' },
  ]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [showSplash, setShowSplash] = useState(() => {
    try {
      return sessionStorage.getItem(SPLASH_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const dismissSplash = useCallback(() => {
    setShowSplash(false);
    try {
      sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!showSplash) return;
    const timer = window.setTimeout(dismissSplash, 1500);
    return () => window.clearTimeout(timer);
  }, [showSplash, dismissSplash]);

  // A posse dos cosméticos é do jogador deste aparelho: comprou, ficou.
  useEffect(() => {
    try {
      localStorage.setItem(
        PLAYER_PROFILE_KEY,
        JSON.stringify({
          virtualCoins,
          inventoryIds,
          equippedFrameId,
          equippedBoardTheme,
          equippedTableThemeId,
        } satisfies StoredPlayerProfile)
      );
    } catch {
      // ignore quota errors
    }
  }, [
    virtualCoins,
    inventoryIds,
    equippedFrameId,
    equippedBoardTheme,
    equippedTableThemeId,
  ]);

  const notify = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const addCoins = useCallback(
    (amount: number, reason: string) => {
      setVirtualCoins((prev) => prev + amount);
      notify(`+${amount} moedas virtuais`, reason, 'success');
    },
    [notify]
  );

  const spendCoins = useCallback(
    (amount: number, itemName: string, itemId?: string) => {
      if (itemId && inventoryIds.includes(itemId)) {
        notify('Item já na coleção', `${itemName} já está no seu inventário.`, 'info');
        return true;
      }
      if (virtualCoins < amount) {
        notify('Saldo virtual insuficiente', `Você precisa de ${amount} moedas para ${itemName}.`, 'warning');
        return false;
      }
      setVirtualCoins((prev) => prev - amount);
      if (itemId) {
        setInventoryIds((prev) => [...prev, itemId]);
      }
      notify('Item adquirido (Demo)', `${itemName} adicionado ao seu inventário.`, 'success');
      return true;
    },
    [virtualCoins, inventoryIds, notify]
  );

  const equipInventoryItem = useCallback(
    (itemId: string, category: string, name: string) => {
      if (category === 'Molduras') setEquippedFrameId(itemId);
      if (category === 'Temas de tabuleiro') {
        setEquippedBoardTheme(name);
        const theme = TABLE_THEMES.find((item) => item.id === itemId);
        if (theme) setEquippedTableThemeId(theme.id);
      }
      notify('Item equipado', `${name} agora está ativo no seu perfil.`, 'success');
    },
    [notify]
  );

  const equipTitle = useCallback(
    (title: string) => {
      setEquippedTitle(title);
      notify('Título atualizado', `Título "${title}" exibido no perfil.`, 'success');
    },
    [notify]
  );

  const recordAdReward = useCallback(
    (amount: number, label: string) => {
      setVirtualCoins((prev) => prev + amount);
      setAdHistory((prev) => [
        { id: `ad-${Date.now()}`, amount, date: 'Agora', label },
        ...prev,
      ]);
      notify(`+${amount} moedas virtuais`, label, 'success');
    },
    [notify]
  );

  const addXp = useCallback((amount: number) => {
    setXp((prev) => prev + amount);
  }, []);

  const createRoom = useCallback(
    (roomInput: Omit<ExtendedRoom, 'id' | 'playersCurrent' | 'status'>) => {
      const created: ExtendedRoom = {
        ...roomInput,
        id: `rm-${Date.now().toString().slice(-4)}`,
        playersCurrent: 1,
        status: 'Aguardando',
      };
      setRooms((prev) => [created, ...prev]);
      notify('Sala criada (Demonstração)', `"${created.name}" está pronta no lobby.`, 'success');
      return created;
    },
    [notify]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      user: { ...DEMO_USER, title: equippedTitle },
      virtualCoins,
      xp,
      rooms,
      notifications,
      unreadCount,
      inventoryIds,
      equippedFrameId,
      equippedTitle,
      equippedBoardTheme,
      equippedTableThemeId,
      adHistory,
      isOnline,
      isOffline,
      simulatedOffline,
      toggleSimulatedOffline,
      showSplash,
      dismissSplash,
      addCoins,
      spendCoins,
      equipInventoryItem,
      equipTitle,
      recordAdReward,
      addXp,
      createRoom,
      markAllNotificationsRead,
      notify,
    }),
    [
      equippedTitle,
      virtualCoins,
      xp,
      rooms,
      notifications,
      unreadCount,
      inventoryIds,
      equippedFrameId,
      equippedBoardTheme,
      equippedTableThemeId,
      adHistory,
      isOnline,
      isOffline,
      simulatedOffline,
      toggleSimulatedOffline,
      showSplash,
      dismissSplash,
      addCoins,
      spendCoins,
      equipInventoryItem,
      equipTitle,
      recordAdReward,
      addXp,
      createRoom,
      markAllNotificationsRead,
      notify,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-20 z-50 flex w-full max-w-sm flex-col gap-2 md:bottom-5"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-xl border px-4 py-3 text-xs shadow-xl backdrop-blur-md transition-all ${
              toast.tone === 'success'
                ? 'border-[#22C55E]/45 bg-[#0F2A5A]/95 text-white'
                : toast.tone === 'warning'
                  ? 'border-[#EF4444]/45 bg-[#2A1424]/95 text-white'
                  : 'border-[#D4A94F]/45 bg-[#0F2A5A]/95 text-white'
            }`}
          >
            <p className="font-display font-bold text-[#F5D37A]">{toast.title}</p>
            {toast.description ? (
              <p className="mt-0.5 text-[#A9B4C7]">{toast.description}</p>
            ) : null}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp deve ser usado dentro de AppProvider');
  return ctx;
}
