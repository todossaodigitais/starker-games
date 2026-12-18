import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileWarning, ShieldAlert } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { useApp } from '@/services/appContext';

const REPORT_CATEGORIES = [
  'Trapaça',
  'Fraude',
  'Assédio',
  'Abuso',
  'Perfil falso',
  'Manipulação de partidas',
];

export function StarkerSecurityPage() {
  const { notify } = useApp();
  const [category, setCategory] = useState(REPORT_CATEGORIES[0]);
  const [targetUser, setTargetUser] = useState('');
  const [details, setDetails] = useState('');
  const [reports, setReports] = useState([
    {
      id: 'SEC-1042',
      category: 'Manipulação de partidas',
      status: 'Em revisão justa',
      summary: 'Exemplo demonstrativo de trilha auditável com direito de contestação.',
    },
  ]);

  const handleSubmit = () => {
    const entry = {
      id: `SEC-${Math.floor(1100 + Math.random() * 800)}`,
      category,
      status: 'Protocolo registrado (Demo)',
      summary: `${targetUser || 'Usuário demonstrativo'} — ${details || 'Sem descrição adicional'}`,
    };
    setReports((prev) => [entry, ...prev]);
    setTargetUser('');
    setDetails('');
    notify('Denúncia registrada (Demo)', `Protocolo ${entry.id} encaminhado para análise.`, 'success');
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="gold" icon={<ShieldAlert className="h-3 w-3" />}>
          STARKER SECURITY & ANTIFRAUDE
        </Badge>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
          Central de Segurança, Moderação e Denúncias
        </h1>
        <p className="mt-1 text-sm text-[#A9B4C7]">
          Detecção de padrões suspeitos, proteção de menores, respeito à LGPD e direito à contestação antes de punições definitivas.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card variant="gold">
          <CardHeader
            title="Registrar Denúncia (Demonstração)"
            subtitle="Todas as ocorrências geram histórico auditável"
          />
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs text-[#A9B4C7]">Motivo</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2.5 text-sm text-white"
              >
                {REPORT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#A9B4C7]">Jogador / Sala</label>
              <input
                type="text"
                value={targetUser}
                onChange={(e) => setTargetUser(e.target.value)}
                placeholder="Ex.: @usuario ou ID da sala"
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#A9B4C7]">Relato</label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Descreva o ocorrido..."
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2.5 text-sm text-white"
              />
            </div>
            <Button variant="danger" leftIcon={<FileWarning className="h-4 w-4" />} onClick={handleSubmit}>
              Enviar denúncia
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Protocolos e Auditoria" subtitle="Acompanhamento de investigação e revisão" />
          <div className="space-y-3">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/75 p-3.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-[#F5D37A]">{rep.id} • {rep.category}</span>
                  <Badge variant="navy">{rep.status}</Badge>
                </div>
                <p className="mt-1.5 text-[#A9B4C7]">{rep.summary}</p>
              </div>
            ))}
            <div className="rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/10 p-3 text-xs text-[#A9B4C7]">
              <p className="flex items-center gap-1.5 font-semibold text-[#4ADE80]">
                <CheckCircle2 className="h-4 w-4" /> Garantia de Revisão
              </p>
              <p className="mt-1">
                Nenhuma conta sofre bloqueio permanente automático sem critérios objetivos e canal de contestação.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#A9B4C7]">
              <AlertTriangle className="h-3.5 w-3.5 text-[#D4A94F]" />
              Dados tratados conforme princípios de privacidade e LGPD.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
