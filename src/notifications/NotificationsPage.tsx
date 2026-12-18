import { Bell, CheckCheck } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/States';
import { useApp } from '@/services/appContext';

export function NotificationsPage() {
  const { notifications, markAllNotificationsRead } = useApp();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge variant="gold">CENTRAL DE AVISOS</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white">Notificações</h1>
          <p className="mt-1 text-xs text-[#A9B4C7]">
            Convites, amigos, partidas, torneios, conquistas, loja, segurança e atualizações (Web + Push Android futuro).
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<CheckCheck className="h-4 w-4" />}
          onClick={markAllNotificationsRead}
        >
          Marcar todas como lidas
        </Button>
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          title="Nenhuma notificação"
          description="Quando houver convites de sala, conquistas ou avisos de torneio, eles aparecerão aqui."
        />
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <Card key={n.id} variant={n.read ? 'default' : 'gold'} className="flex items-start gap-3">
              <Bell className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A94F]" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <p className="font-display text-sm font-bold text-white">{n.title}</p>
                    <Badge variant="navy">{n.type}</Badge>
                  </div>
                  <span className="text-[11px] text-[#A9B4C7]">{n.time}</span>
                </div>
                <p className="mt-1 text-xs text-[#A9B4C7]">{n.message}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
