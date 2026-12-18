import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Coins,
  FileText,
  Lock,
  QrCode,
  ShieldCheck,
  Swords,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/services/appContext';

export function StarkerWalletPage() {
  const { virtualCoins, notify } = useApp();
  const [pixAmount, setPixAmount] = useState('25');
  const [pixKey, setPixKey] = useState('');
  const [receiptOpen, setReceiptOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="danger" icon={<Lock className="h-3 w-3" />}>
          ESTRUTURA DEMONSTRATIVA • DINHEIRO REAL DESATIVADO NESTA FASE
        </Badge>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
          Starker Wallet & Competição P2P (Protótipo)
        </h1>
        <p className="mt-1 text-sm text-[#A9B4C7]">
          Separação total entre (1) Moedas Virtuais, (2) Pagamentos Comerciais e (3) Eventuais Valores de Competição mediante aprovação jurídica e financeira.
        </p>
      </div>

      {/* 3 Isolated Pillars (Prompt Section 17) */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card variant="gold">
          <p className="flex items-center gap-1.5 text-xs text-[#F5D37A]">
            <Coins className="h-4 w-4" /> 1. Moedas Virtuais (Não sacáveis)
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold text-white">
            {virtualCoins.toLocaleString('pt-BR')}
          </p>
          <p className="mt-1 text-[11px] text-[#A9B4C7]">Uso exclusivo em itens cosméticos na Loja.</p>
        </Card>

        <Card>
          <p className="text-xs text-[#A9B4C7]">2. Saldo Financeiro Disponível</p>
          <p className="mt-2 font-display text-2xl font-extrabold text-white">R$ 0,00</p>
          <p className="mt-1 text-[11px] text-[#A9B4C7]">
            Reservado: R$ 0,00 • Custódia desativada nesta etapa.
          </p>
        </Card>

        <Card>
          <p className="flex items-center gap-1.5 text-xs text-[#A9B4C7]">
            <ShieldCheck className="h-4 w-4 text-[#22C55E]" /> 3. Conformidade e Segurança
          </p>
          <p className="mt-2 font-display text-sm font-bold text-[#F5D37A]">
            Aguardando integração jurídica/financeira
          </p>
          <p className="mt-1 text-[11px] text-[#A9B4C7]">
            Restrito a maiores de 18 anos com KYC futuro.
          </p>
        </Card>
      </div>

      {/* Pix Deposit & Withdraw Prototypes */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Protótipo Visual — Depósito Pix"
            subtitle="Apenas demonstração de fluxo (sem geração de cobrança real)"
          />
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {['25', '50', '100', '200'].map((val) => (
                <Button
                  key={val}
                  variant={pixAmount === val ? 'premium' : 'secondary'}
                  size="sm"
                  onClick={() => setPixAmount(val)}
                >
                  R$ {val}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-dashed border-[#D4A94F]/40 bg-[#0A183D] p-4">
              <QrCode className="h-14 w-14 shrink-0 text-[#F5D37A]" />
              <div className="text-xs text-[#A9B4C7]">
                <p className="font-semibold text-white">
                  Pré-visualização Pix Demonstrativa (R$ {pixAmount},00)
                </p>
                <p className="mt-1">
                  Nenhuma transação financeira é processada. Função reservada para integração futura autorizada.
                </p>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ArrowDownLeft className="h-4 w-4" />}
              onClick={() =>
                notify(
                  'Fluxo Pix desativado',
                  'Este é um protótipo visual. Nenhum valor real foi movimentado.',
                  'info'
                )
              }
            >
              Simular aviso de cobrança demo
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Protótipo Visual — Saque Pix"
            subtitle="Validação de identidade, limites e prevenção de duplicidade"
          />
          <div className="space-y-3">
            <input
              type="text"
              value={pixKey}
              onChange={(e) => setPixKey(e.target.value)}
              placeholder="Chave Pix (CPF, e-mail ou aleatória — apenas visual)"
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2.5 text-sm text-white"
            />
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<ArrowUpRight className="h-4 w-4" />}
                onClick={() =>
                  notify(
                    'Saque indisponível no protótipo',
                    'Operações financeiras reais exigem aprovação regulatória e integração bancária.',
                    'warning'
                  )
                }
              >
                Solicitar saque (Desativado)
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<FileText className="h-4 w-4" />}
                onClick={() => setReceiptOpen(true)}
              >
                Ver modelo de comprovante
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* P2P Competition Structural Preview (Prompt Section 16) */}
      <Card variant="gold">
        <CardHeader
          title="Sala Competitiva P2P — Prévia Estrutural (Demo)"
          subtitle="Ambiente preparado para disputas entre jogadores com regras auditáveis"
        />
        <div className="grid gap-4 md:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-2 text-xs text-[#A9B4C7]">
            <p className="flex items-center gap-2 text-sm font-bold text-white">
              <Swords className="h-4 w-4 text-[#D4A94F]" /> Desafio Demonstrativo de Xadrez Rápido
            </p>
            <p>
              Criador: <strong className="text-white">Rafael S.</strong> • Condição: Melhor de 1 (5+0) • Validação futura pelo servidor.
            </p>
            <p>
              Regras de proteção: tratamento de desconexões, registro auditável, análise de colusão e direito de contestação de resultado.
            </p>
          </div>
          <div className="rounded-xl border border-[#D4A94F]/35 bg-[#0A183D] p-3.5 text-xs">
            <p className="text-[#A9B4C7]">Participação (Demo): <strong className="text-white">Desativada</strong></p>
            <p className="mt-1 text-[#A9B4C7]">Comissão prevista: <strong className="text-[#F5D37A]">Transparente (modelo futuro)</strong></p>
            <Button
              variant="secondary"
              size="sm"
              fullWidth
              className="mt-3"
              onClick={() =>
                notify(
                  'Competição P2P em modo demonstrativo',
                  'A modalidade financeira permanece bloqueada até aprovação jurídica.',
                  'info'
                )
              }
            >
              Consultar regulamento P2P
            </Button>
          </div>
        </div>
      </Card>

      <Modal
        open={receiptOpen}
        onClose={() => setReceiptOpen(false)}
        title="Comprovante Demonstrativo"
        subtitle="Modelo estrutural de auditoria e conciliação"
      >
        <div className="space-y-2 rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] p-4 text-xs text-[#A9B4C7]">
          <p><strong className="text-white">ID de Auditoria:</strong> DEMO-TRX-0001</p>
          <p><strong className="text-white">Natureza:</strong> Registro ilustrativo de interface</p>
          <p><strong className="text-white">Status:</strong> Operação real não executada</p>
        </div>
      </Modal>
    </div>
  );
}
