import { BookOpen, Clock, Lightbulb, Target, Users } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { getGameRules } from '@/data/gameRules';

interface GameRulesModalProps {
  slug: string | null;
  open: boolean;
  onClose: () => void;
}

export function GameRulesModal({ slug, open, onClose }: GameRulesModalProps) {
  const rules = slug ? getGameRules(slug) : null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={rules ? `Regras — ${rules.name}` : 'Regras do jogo'}
      subtitle="Objetivo, preparação e como jogar"
      maxWidth="lg"
      footer={
        <Button variant="premium" onClick={onClose}>
          Entendi
        </Button>
      }
    >
      {!rules ? (
        <p className="text-sm leading-relaxed text-[#A9B4C7]">
          As regras deste jogo ainda não foram cadastradas.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#D4A94F]/25 bg-[#09173B] p-4">
            <div className="flex items-start gap-2.5">
              <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#F5D37A]" />
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#F5D37A]">
                  Objetivo
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white">{rules.objective}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge variant="gold" icon={<Users className="h-3 w-3" />}>
                {rules.players}
              </Badge>
              <Badge variant="navy" icon={<Clock className="h-3 w-3" />}>
                {rules.duration}
              </Badge>
            </div>
          </div>

          {rules.sections.map((section) => (
            <section key={section.title} className="rounded-2xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 p-4">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-white">
                <BookOpen className="h-4 w-4 text-[#D4A94F]" />
                {section.title}
              </h4>

              {section.text ? (
                <p className="mt-2 text-xs leading-relaxed text-[#A9B4C7]">{section.text}</p>
              ) : null}

              {section.bullets?.length ? (
                <ul className="mt-2 space-y-1.5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2 text-xs leading-relaxed text-[#A9B4C7]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A94F]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {rules.tips?.length ? (
            <div className="rounded-2xl border border-[#22C55E]/30 bg-[#22C55E]/8 p-4">
              <h4 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#86EFAC]">
                <Lightbulb className="h-4 w-4" />
                Dicas do clube
              </h4>
              <ul className="mt-2 space-y-1.5">
                {rules.tips.map((tip) => (
                  <li key={tip} className="flex gap-2 text-xs leading-relaxed text-[#D1FAE5]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      )}
    </Modal>
  );
}
