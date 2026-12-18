import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, Loader2, WifiOff } from 'lucide-react';
import { Button } from './Button';

export function LoadingState({ message = 'Carregando experiência STARKER...' }: { message?: string }) {
  return (
    <div className="starker-surface flex flex-col items-center justify-center rounded-2xl p-10 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-[#D4A94F]" aria-hidden="true" />
      <p className="mt-3 text-sm text-[#A9B4C7]">{message}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
}) {
  return (
    <div className="starker-surface flex flex-col items-center justify-center rounded-2xl border-dashed p-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#173A78]/60 text-[#F5D37A]">
        {icon || <Inbox className="h-6 w-6" />}
      </div>
      <h3 className="mt-4 font-display text-base font-bold text-white">{title}</h3>
      <p className="mt-1 max-w-md text-xs leading-relaxed text-[#A9B4C7]">{description}</p>
      {actionLabel && onAction ? (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

export function ErrorState({
  title = 'Não foi possível carregar os dados',
  description = 'Verifique sua conexão ou tente novamente em instantes.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-6 text-center">
      <AlertTriangle className="mx-auto h-7 w-7 text-[#EF4444]" aria-hidden="true" />
      <h3 className="mt-3 font-display text-base font-bold text-white">{title}</h3>
      <p className="mt-1 text-xs text-[#FCA5A5]">{description}</p>
      {onRetry ? (
        <Button variant="danger" size="sm" className="mt-4" onClick={onRetry}>
          Tentar novamente
        </Button>
      ) : null}
    </div>
  );
}

export function OfflineBanner({
  isOffline,
  onGoOfflineGames,
}: {
  isOffline: boolean;
  onGoOfflineGames?: () => void;
}) {
  if (!isOffline) return null;

  return (
    <div
      role="status"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4A94F]/45 bg-[#0F2A5A]/95 px-4 py-2.5 text-xs text-white shadow-lg"
    >
      <div className="flex items-center gap-2.5">
        <WifiOff className="h-4 w-4 shrink-0 text-[#F5D37A]" aria-hidden="true" />
        <span>
          <strong>Modo Offline ativo:</strong> jogos locais contra IA e progresso salvo continuam disponíveis. Recursos online exigem internet.
        </span>
      </div>
      {onGoOfflineGames ? (
        <Button variant="secondary" size="sm" onClick={onGoOfflineGames}>
          Ver jogos offline
        </Button>
      ) : null}
    </div>
  );
}
