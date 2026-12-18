import { useState } from 'react';
import { Bell, Lock, ShieldCheck, Smartphone, Volume2, WifiOff } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/services/appContext';

export function SettingsFullPage() {
  const { simulatedOffline, toggleSimulatedOffline, notify } = useApp();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [minorProtection, setMinorProtection] = useState(true);
  const [language, setLanguage] = useState('pt-BR');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="gold">PREFERÊNCIAS & CONTA</Badge>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-white">Configurações</h1>
        <p className="mt-1 text-sm text-[#A9B4C7]">
          Privacidade, proteção de menores, autenticação em duas etapas, áudio, idioma e modo offline.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="space-y-4">
          <CardHeader title="Experiência e Dispositivo" />

          <div className="flex items-center justify-between gap-3 border-b border-[#A9B4C7]/15 pb-3">
            <div className="flex items-center gap-2.5">
              <WifiOff className="h-4 w-4 text-[#D4A94F]" />
              <div>
                <p className="text-sm font-semibold text-white">Simular Modo Offline</p>
                <p className="text-xs text-[#A9B4C7]">Teste jogos locais sem internet</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={toggleSimulatedOffline}>
              {simulatedOffline ? 'Ativado' : 'Desativado'}
            </Button>
          </div>

          <div className="flex items-center justify-between gap-3 border-b border-[#A9B4C7]/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Volume2 className="h-4 w-4 text-[#D4A94F]" />
              <div>
                <p className="text-sm font-semibold text-white">Efeitos Sonoros</p>
                <p className="text-xs text-[#A9B4C7]">Sons discretos nos tabuleiros</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setSoundEnabled((s) => !s)}>
              {soundEnabled ? 'Ligado' : 'Silenciado'}
            </Button>
          </div>

          <div className="flex items-center justify-between gap-3 border-b border-[#A9B4C7]/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Bell className="h-4 w-4 text-[#D4A94F]" />
              <div>
                <p className="text-sm font-semibold text-white">Notificações Push (Web/Android)</p>
                <p className="text-xs text-[#A9B4C7]">Convites de sala e torneios</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setPushEnabled((p) => !p)}>
              {pushEnabled ? 'Ativas' : 'Pausadas'}
            </Button>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Smartphone className="h-4 w-4 text-[#D4A94F]" />
              <div>
                <p className="text-sm font-semibold text-white">Idioma da Interface</p>
                <p className="text-xs text-[#A9B4C7]">Padrão brasileiro configurado</p>
              </div>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-1.5 text-xs text-white"
            >
              <option value="pt-BR">Português (BR)</option>
              <option value="en">English (Planejado)</option>
              <option value="es">Español (Planejado)</option>
            </select>
          </div>
        </Card>

        <Card className="space-y-4">
          <CardHeader title="Segurança, Privacidade e LGPD" />

          <div className="flex items-center justify-between gap-3 border-b border-[#A9B4C7]/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-[#D4A94F]" />
              <div>
                <p className="text-sm font-semibold text-white">Autenticação em Duas Etapas (2FA)</p>
                <p className="text-xs text-[#A9B4C7]">Camada extra de proteção de conta</p>
              </div>
            </div>
            <Button
              variant={twoFactorEnabled ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => {
                setTwoFactorEnabled((v) => !v);
                notify('Segurança 2FA (Demo)', 'Preferência de 2FA atualizada.', 'success');
              }}
            >
              {twoFactorEnabled ? 'Ativada' : 'Ativar 2FA'}
            </Button>
          </div>

          <div className="flex items-center justify-between gap-3 border-b border-[#A9B4C7]/15 pb-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
              <div>
                <p className="text-sm font-semibold text-white">Proteção Infantil / Menores</p>
                <p className="text-xs text-[#A9B4C7]">Filtro de chat e bloqueio financeiro por idade</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setMinorProtection((m) => !m)}>
              {minorProtection ? 'Ativa' : 'Personalizada'}
            </Button>
          </div>

          <div className="pt-2">
            <Button variant="danger" size="sm" onClick={() => setDeleteModalOpen(true)}>
              Solicitar exclusão de conta (LGPD)
            </Button>
          </div>
        </Card>
      </div>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Exclusão de Conta (Demonstração LGPD)"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteModalOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setDeleteModalOpen(false);
                notify('Solicitação demonstrativa', 'Nenhuma conta real foi excluída no protótipo.', 'info');
              }}
            >
              Confirmar solicitação demo
            </Button>
          </>
        }
      >
        <p className="text-xs leading-relaxed text-[#A9B4C7]">
          Em produção, o titular pode solicitar exclusão ou portabilidade de seus dados pessoais conforme a Lei Geral de Proteção de Dados (LGPD).
        </p>
      </Modal>
    </div>
  );
}
