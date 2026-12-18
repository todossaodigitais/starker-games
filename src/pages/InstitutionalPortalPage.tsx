import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, HelpCircle, Info, Mail, ShieldCheck } from 'lucide-react';
import { StarkerLogo } from '@/components/brand/StarkerLogo';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useApp } from '@/services/appContext';

const SECTIONS = ['Sobre', 'Como funciona', 'FAQ', 'Termos & Privacidade', 'Contato'] as const;

export function InstitutionalPortalPage() {
  const navigate = useNavigate();
  const { notify } = useApp();
  const [tab, setTab] = useState<(typeof SECTIONS)[number]>('Sobre');

  return (
    <div className="space-y-6">
      <Card variant="gold" className="flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl space-y-3">
          <Badge variant="gold">INSTITUCIONAL STARKER GAMES</Badge>
          <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            STARKER — Uma plataforma. Várias formas de jogar.
          </h1>
          <p className="text-sm leading-relaxed text-[#A9B4C7]">
            Clube digital de jogos focado em entretenimento, comunidade, estratégia e competições saudáveis para Web e Android.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="premium" onClick={() => navigate('/jogos')}>
              Explorar Jogos
            </Button>
            <Button variant="secondary" onClick={() => navigate('/premium')}>
              Ver Planos
            </Button>
          </div>
        </div>
        <StarkerLogo variant="emblem" size="lg" showSlogan />
      </Card>

      <div className="flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <Button
            key={s}
            variant={tab === s ? 'premium' : 'secondary'}
            size="sm"
            onClick={() => setTab(s)}
          >
            {s}
          </Button>
        ))}
      </div>

      {tab === 'Sobre' ? (
        <Card className="space-y-3 text-sm leading-relaxed text-[#A9B4C7]">
          <p className="flex items-center gap-2 font-display font-bold text-white">
            <Info className="h-4 w-4 text-[#D4A94F]" /> Posicionamento Oficial
          </p>
          <p>
            A <strong className="text-white">STARKER GAMES</strong> não é cassino nem casa de apostas. É um clube moderno de jogos de tabuleiro, lógica e estratégia para jogar sozinho contra IA, com amigos no mesmo dispositivo ou em salas e torneios.
          </p>
        </Card>
      ) : null}

      {tab === 'Como funciona' ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: '1. Escolha seu modo', desc: 'Jogue offline contra a IA ou entre em salas com amigos.' },
            { title: '2. Evolua no Clube', desc: 'Ganhe XP, desbloqueie medalhas, títulos e itens cosméticos.' },
            { title: '3. Participe da Arena', desc: 'Dispute torneios organizados com regras claras e auditáveis.' },
          ].map((step) => (
            <Card key={step.title}>
              <h2 className="font-display text-base font-bold text-[#F5D37A]">{step.title}</h2>
              <p className="mt-2 text-xs text-[#A9B4C7]">{step.desc}</p>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === 'FAQ' ? (
        <Card className="space-y-4">
          {[
            {
              q: 'Posso jogar sem internet?',
              a: 'Sim. Dominó, Xadrez, Jogo da Velha e Pontos e Quadrados rodam localmente no dispositivo e salvam progresso offline.',
            },
            {
              q: 'As moedas virtuais valem dinheiro?',
              a: 'Não. Moedas virtuais servem apenas para personalizações cosméticas dentro da Starker Store e nunca podem ser sacadas.',
            },
            {
              q: 'Há dinheiro real ativo nesta versão?',
              a: 'Não. Toda a área financeira e P2P está em modo puramente demonstrativo/estrutural.',
            },
          ].map((faq) => (
            <div key={faq.q} className="border-b border-[#A9B4C7]/15 pb-3 last:border-none last:pb-0">
              <p className="flex items-center gap-2 font-display text-sm font-bold text-white">
                <HelpCircle className="h-4 w-4 text-[#D4A94F]" /> {faq.q}
              </p>
              <p className="mt-1 text-xs text-[#A9B4C7]">{faq.a}</p>
            </div>
          ))}
        </Card>
      ) : null}

      {tab === 'Termos & Privacidade' ? (
        <Card className="space-y-3 text-xs leading-relaxed text-[#A9B4C7]">
          <p className="flex items-center gap-2 font-display text-sm font-bold text-white">
            <ShieldCheck className="h-4 w-4 text-[#22C55E]" /> Regras da Comunidade, Termos e LGPD
          </p>
          <p>
            Respeito mútuo, jogo limpo e proteção de crianças e adolescentes são obrigatórios nos ambientes gratuitos. Qualquer futura funcionalidade financeira exigirá verificação de maioridade e aprovação jurídica específica.
          </p>
          <p className="flex items-center gap-2 text-[#F5D37A]">
            <BookOpen className="h-4 w-4" /> Documentação completa de protótipo disponível no menu Segurança e Configurações.
          </p>
        </Card>
      ) : null}

      {tab === 'Contato' ? (
        <Card className="space-y-3">
          <p className="flex items-center gap-2 font-display text-sm font-bold text-white">
            <Mail className="h-4 w-4 text-[#D4A94F]" /> Canal Oficial de Atendimento (Demonstração)
          </p>
          <p className="text-xs text-[#A9B4C7]">
            Envie dúvidas, sugestões ou suporte técnico da plataforma STARKER GAMES.
          </p>
          <Button
            variant="premium"
            size="sm"
            onClick={() => notify('Mensagem simulada', 'Atendimento demonstrativo registrado.', 'success')}
          >
            Abrir chamado de suporte (Demo)
          </Button>
        </Card>
      ) : null}
    </div>
  );
}
