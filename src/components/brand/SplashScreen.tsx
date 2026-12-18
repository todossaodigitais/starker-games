import { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { StarkerLogo } from './StarkerLogo';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/services/appContext';

const FAVORITE_OPTIONS = ['Dominó', 'Xadrez', 'Jogo da Velha', 'Pontos e Quadrados'];

export function SplashScreen() {
  const { showSplash, dismissSplash, notify } = useApp();
  const [step, setStep] = useState<'splash' | 'onboarding' | 'auth'>('splash');
  const [nickname, setNickname] = useState('Jogador Starker');
  const [favorites, setFavorites] = useState<string[]>(['Dominó', 'Xadrez']);
  const [authTab, setAuthTab] = useState<'login' | 'signup' | 'recover'>('login');

  if (!showSplash) return null;

  const toggleFavorite = (game: string) => {
    setFavorites((prev) =>
      prev.includes(game) ? prev.filter((g) => g !== game) : [...prev, game]
    );
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-y-auto bg-[#0A183D] px-6 py-8 text-center"
      role="dialog"
      aria-label="Boas-vindas STARKER GAMES"
    >
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(212,169,79,0.16),transparent_60%)]" />

      <div className="relative w-full max-w-md">
        {step === 'splash' ? (
          <div className="flex flex-col items-center">
            <StarkerLogo variant="emblem" size="xl" showSlogan />
            <p className="mt-5 text-xs leading-relaxed text-[#A9B4C7]">
              Clube digital de jogos, desafios e torneios para Web e Android.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <Button variant="premium" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={dismissSplash}>
                Entrar no Clube
              </Button>
              <Button variant="secondary" onClick={() => setStep('onboarding')}>
                Personalizar Acesso
              </Button>
            </div>
          </div>
        ) : null}

        {step === 'onboarding' ? (
          <div className="starker-surface-gold space-y-4 rounded-2xl p-6 text-left">
            <div className="flex items-center justify-between">
              <Badge variant="gold" icon={<Sparkles className="h-3 w-3" />}>
                PRIMEIRO ACESSO
              </Badge>
              <button
                type="button"
                onClick={() => setStep('auth')}
                className="text-xs font-semibold text-[#F5D37A] hover:underline"
              >
                Login / Cadastro
              </button>
            </div>
            <h2 className="font-display text-lg font-extrabold text-white">
              Bem-vindo à STARKER GAMES
            </h2>
            <div>
              <label className="mb-1 block text-xs text-[#A9B4C7]">Nome de usuário (Demo)</label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#A9B4C7]">Jogos favoritos</label>
              <div className="flex flex-wrap gap-2">
                {FAVORITE_OPTIONS.map((g) => {
                  const active = favorites.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => toggleFavorite(g)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition ${
                        active
                          ? 'bg-[#D4A94F] font-semibold text-[#0A183D]'
                          : 'border border-[#A9B4C7]/20 bg-[#0A183D] text-[#A9B4C7]'
                      }`}
                    >
                      {active ? <Check className="h-3 w-3" /> : null}
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>
            <Button
              variant="premium"
              fullWidth
              onClick={() => {
                notify('Perfil demonstrativo pronto', `Bem-vindo, ${nickname}!`, 'success');
                dismissSplash();
              }}
            >
              Ir para a Home
            </Button>
          </div>
        ) : null}

        {step === 'auth' ? (
          <div className="starker-surface-gold space-y-4 rounded-2xl p-6 text-left">
            <div className="flex gap-2">
              {([
                { id: 'login', label: 'Entrar' },
                { id: 'signup', label: 'Cadastrar' },
                { id: 'recover', label: 'Recuperar' },
              ] as const).map((t) => (
                <Button
                  key={t.id}
                  variant={authTab === t.id ? 'premium' : 'ghost'}
                  size="sm"
                  onClick={() => setAuthTab(t.id)}
                >
                  {t.label}
                </Button>
              ))}
            </div>
            <input
              type="email"
              placeholder="seu@email.com (Demonstração)"
              className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
            />
            {authTab !== 'recover' ? (
              <input
                type="password"
                placeholder="Senha"
                className="w-full rounded-xl border border-[#A9B4C7]/25 bg-[#0A183D] px-3 py-2 text-sm text-white"
              />
            ) : null}
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => setStep('onboarding')}>
                Voltar
              </Button>
              <Button
                variant="premium"
                className="flex-1"
                onClick={() => {
                  notify('Acesso demonstrativo', 'Sessão de demonstração iniciada.', 'success');
                  dismissSplash();
                }}
              >
                {authTab === 'recover' ? 'Enviar link demo' : 'Continuar'}
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
