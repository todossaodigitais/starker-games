import { CheckCircle2, Crown, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useApp } from '@/services/appContext';

const COMPARISON_ROWS = [
  { feature: 'Jogos gratuitos (Online e Offline)', free: 'Sim', premium: 'Sim' },
  { feature: 'Salas públicas e privadas básicas', free: 'Sim', premium: 'Ilimitadas + Temas' },
  { feature: 'Amigos, perfil e rankings', free: 'Sim', premium: 'Sim + Estatísticas avançadas' },
  { feature: 'Molduras douradas e temas exclusivos', free: 'Padrão', premium: 'Incluso' },
  { feature: 'Publicidade reduzida (conforme regras)', free: 'Padrão', premium: 'Reduzida' },
  { feature: 'Vantagem nas regras das partidas', free: 'Nenhuma', premium: 'Nenhuma (100% justo)' },
];

export function StarkerPremiumPage() {
  const { notify } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="gold" icon={<Crown className="h-3 w-3" />}>
          STARKER PREMIUM
        </Badge>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
          Planos e Benefícios do Clube
        </h1>
        <p className="mt-1 text-sm text-[#A9B4C7]">
          Assinatura focada em personalização, salas exclusivas e estatísticas — zero vantagem injusta em jogo.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <Badge variant="navy">PLANO ATUAL (DEMO)</Badge>
          <h2 className="mt-3 font-display text-xl font-bold text-white">Plano Gratuito</h2>
          <p className="mt-1 text-xs text-[#A9B4C7]">
            Acesso completo aos jogos gratuitos, salas básicas, amigos, rankings e conquistas.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-[#A9B4C7]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#22C55E]" /> Jogos offline contra IA e 2P local
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#22C55E]" /> Criação gratuita de salas e torneios abertos
            </li>
          </ul>
        </Card>

        <Card variant="gold">
          <Badge variant="gold">RECOMENDADO • DEMONSTRAÇÃO</Badge>
          <h2 className="mt-3 font-display text-xl font-bold text-[#F5D37A]">Starker Premium</h2>
          <p className="mt-1 text-xs text-[#A9B4C7]">
            Experiência elevada com personalização visual e painéis estatísticos avançados.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-white">
            <li className="flex items-center gap-2">
              <Crown className="h-4 w-4 text-[#D4A94F]" /> Temas exclusivos de tabuleiro e molduras especiais
            </li>
            <li className="flex items-center gap-2">
              <Crown className="h-4 w-4 text-[#D4A94F]" /> Estatísticas avançadas e menos anúncios
            </li>
          </ul>
          <Button
            variant="premium"
            size="sm"
            className="mt-5"
            onClick={() =>
              notify(
                'Assinatura demonstrativa',
                'Cobranças comerciais serão integradas em etapa futura aprovada.',
                'info'
              )
            }
          >
            Simular assinatura Premium (Demo)
          </Button>
        </Card>
      </div>

      {/* Comparison Table */}
      <Card>
        <div className="mb-3 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#D4A94F]" />
          <h2 className="font-display text-base font-bold text-white">Comparativo Transparente</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#A9B4C7]/20 text-[#A9B4C7]">
                <th className="py-2.5 pr-4">Recurso</th>
                <th className="py-2.5 pr-4">Gratuito</th>
                <th className="py-2.5">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#A9B4C7]/10">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-3 pr-4 font-medium text-white">{row.feature}</td>
                  <td className="py-3 pr-4 text-[#A9B4C7]">{row.free}</td>
                  <td className="py-3 font-semibold text-[#F5D37A]">{row.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
