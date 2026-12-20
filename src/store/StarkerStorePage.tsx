import { useEffect, useState } from 'react';
import { Check, Coins, Eye, Package, PlayCircle, ShoppingBag, Tv } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useApp } from '@/services/appContext';
import { TABLE_THEMES } from '@/services/demoData';

interface FullStoreProduct {
  id: string;
  name: string;
  category: string;
  rarity: 'Comum' | 'Raro' | 'Épico' | 'Lendário';
  priceCoins: number;
  description: string;
}

const STORE_CATEGORIES = [
  'Todos',
  'Personagens',
  'Avatares',
  'Roupas',
  'Acessórios',
  'Emblemas',
  'Medalhas',
  'Molduras',
  'Efeitos especiais',
  'Temas de tabuleiro',
  'Personalização de salas',
];

const STORE_CATALOG: FullStoreProduct[] = [
  {
    id: 'st-frame-gold',
    name: 'Moldura Coroa Dourada',
    category: 'Molduras',
    rarity: 'Épico',
    priceCoins: 650,
    description: 'Realce metálico dourado ao redor do seu avatar em lobbies e rankings.',
  },
  {
    id: 'st-theme-imperial',
    name: 'Tabuleiro Marinho Imperial',
    category: 'Temas de tabuleiro',
    rarity: 'Lendário',
    priceCoins: 1200,
    description: 'Tema exclusivo azul-marinho e ouro para partidas do clube.',
  },
  {
    id: 'st-badge-s',
    name: 'Emblema Estrategista S',
    category: 'Emblemas',
    rarity: 'Raro',
    priceCoins: 350,
    description: 'Distintivo exibido ao lado do nome na comunidade STARKER.',
  },
  {
    id: 'st-char-knight',
    name: 'Personagem Cavaleiro Real',
    category: 'Personagens',
    rarity: 'Épico',
    priceCoins: 800,
    description: 'Personagem temático exclusivo para perfil e vitórias.',
  },
  {
    id: 'st-avatar-crown',
    name: 'Avatar Escudo Coroado',
    category: 'Avatares',
    rarity: 'Raro',
    priceCoins: 300,
    description: 'Avatar oficial com acabamento metálico dourado.',
  },
  {
    id: 'st-outfit-blazer',
    name: 'Traje Clube Noturno',
    category: 'Roupas',
    rarity: 'Comum',
    priceCoins: 220,
    description: 'Visual elegante em azul-marinho para seu avatar.',
  },
  {
    id: 'st-acc-glasses',
    name: 'Acessório Visor Tático',
    category: 'Acessórios',
    rarity: 'Raro',
    priceCoins: 280,
    description: 'Detalhe tecnológico discreto para avatares.',
  },
  {
    id: 'st-medal-arena',
    name: 'Medalha Honra da Arena',
    category: 'Medalhas',
    rarity: 'Épico',
    priceCoins: 500,
    description: 'Medalha colecionável para vitrine do perfil.',
  },
  {
    id: 'st-fx-gold-spark',
    name: 'Efeito Vitória Dourada',
    category: 'Efeitos especiais',
    rarity: 'Lendário',
    priceCoins: 950,
    description: 'Animação sutil dourada ao vencer partidas.',
  },
  {
    id: 'st-room-vip',
    name: 'Sala Lounge Marinho',
    category: 'Personalização de salas',
    rarity: 'Épico',
    priceCoins: 700,
    description: 'Banner exclusivo para salas criadas por você.',
  },
  // Temas de mesa 3D alternativos (o modelo Clássico 3D já vem por padrão).
  ...TABLE_THEMES.filter((theme) => !theme.isDefault).map((theme) => ({
    id: theme.id,
    name: theme.name,
    category: 'Temas de tabuleiro',
    rarity: theme.rarity === 'Lendário' ? ('Lendário' as const) : ('Épico' as const),
    priceCoins: theme.priceCoins,
    description: theme.description,
  })),
];

export function StarkerStorePage() {
  const {
    virtualCoins,
    inventoryIds,
    equippedFrameId,
    equippedBoardTheme,
    adHistory,
    spendCoins,
    equipInventoryItem,
    recordAdReward,
  } = useApp();

  const [tab, setTab] = useState<'store' | 'inventory' | 'ads'>('store');
  const [category, setCategory] = useState('Todos');
  const [previewItem, setPreviewItem] = useState<FullStoreProduct | null>(null);

  // Rewarded ad simulation
  const [adPlaying, setAdPlaying] = useState(false);
  const [adSecondsLeft, setAdSecondsLeft] = useState(5);

  useEffect(() => {
    if (!adPlaying) return;
    if (adSecondsLeft <= 0) {
      setAdPlaying(false);
      recordAdReward(100, 'Anúncio recompensado voluntário (Demo)');
      return;
    }
    const id = window.setTimeout(() => setAdSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [adPlaying, adSecondsLeft, recordAdReward]);

  const filteredProducts = STORE_CATALOG.filter(
    (p) => category === 'Todos' || p.category === category
  );

  const ownedProducts = STORE_CATALOG.filter((p) => inventoryIds.includes(p.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Badge variant="gold">STARKER STORE • ECONOMIA VIRTUAL</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white">
            Loja, Inventário e Recompensas
          </h1>
          <p className="mt-1 text-sm text-[#A9B4C7]">
            Moedas virtuais exclusivas para itens cosméticos. Nunca podem ser sacadas ou convertidas em dinheiro.
          </p>
          <p className="mt-1 text-[11px] text-[#F5D37A]">
            Temas de mesa são aplicados apenas na sua visão da partida — cada jogador usa o seu.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#D4A94F]/40 bg-[#0F2A5A] px-4 py-2">
          <Coins className="h-4 w-4 text-[#D4A94F]" />
          <span className="font-display text-base font-bold text-[#F5D37A]">
            {virtualCoins.toLocaleString('pt-BR')}
          </span>
          <span className="text-xs text-[#A9B4C7]">moedas</span>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={tab === 'store' ? 'premium' : 'secondary'}
          size="sm"
          leftIcon={<ShoppingBag className="h-4 w-4" />}
          onClick={() => setTab('store')}
        >
          Catálogo da Loja
        </Button>
        <Button
          variant={tab === 'inventory' ? 'premium' : 'secondary'}
          size="sm"
          leftIcon={<Package className="h-4 w-4" />}
          onClick={() => setTab('inventory')}
        >
          Meu Inventário ({ownedProducts.length})
        </Button>
        <Button
          variant={tab === 'ads' ? 'premium' : 'secondary'}
          size="sm"
          leftIcon={<Tv className="h-4 w-4" />}
          onClick={() => setTab('ads')}
        >
          Anúncios Recompensados
        </Button>
      </div>

      {tab === 'store' ? (
        <>
          <div className="flex flex-wrap gap-1.5">
            {STORE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-[#D4A94F] font-semibold text-[#0A183D]'
                    : 'border border-[#A9B4C7]/20 bg-[#0F2A5A]/70 text-[#A9B4C7] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((item) => {
              const owned = inventoryIds.includes(item.id);
              return (
                <Card key={item.id} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={item.rarity === 'Lendário' ? 'gold' : 'navy'}>
                        {item.rarity}
                      </Badge>
                      <span className="text-[11px] text-[#A9B4C7]">{item.category}</span>
                    </div>
                    <h2 className="mt-3 font-display text-base font-bold text-white">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#A9B4C7]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<Eye className="h-3.5 w-3.5" />}
                      onClick={() => setPreviewItem(item)}
                    >
                      Ver
                    </Button>
                    <Button
                      variant={owned ? 'primary' : 'premium'}
                      size="sm"
                      className="flex-1"
                      disabled={owned}
                      onClick={() => spendCoins(item.priceCoins, item.name, item.id)}
                    >
                      {owned ? 'No inventário ✓' : `${item.priceCoins} moedas`}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      ) : null}

      {tab === 'inventory' ? (
        <Card>
          <CardHeader
            title="Sua Coleção Cosmética"
            subtitle={`Tema ativo: ${equippedBoardTheme} • Moldura ativa: ${equippedFrameId}`}
          />
          {ownedProducts.length === 0 ? (
            <p className="text-xs text-[#A9B4C7]">
              Você ainda não adquiriu novos itens na loja demonstrativa. Explore o catálogo e equipe seus favoritos!
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ownedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#D4A94F]/35 bg-[#0A183D]/75 p-4"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-white">{item.name}</p>
                    <p className="text-xs text-[#A9B4C7]">{item.category}</p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<Check className="h-3.5 w-3.5" />}
                    onClick={() => equipInventoryItem(item.id, item.category, item.name)}
                  >
                    Equipar
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>
      ) : null}

      {tab === 'ads' ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <Card variant="gold" className="space-y-4">
            <CardHeader
              title="Publicidade Recompensada (Voluntária)"
              subtitle="Nunca obrigatória para jogar — ganhe moedas virtuais assistindo ao vídeo demonstrativo"
            />
            {adPlaying ? (
              <div className="space-y-3 rounded-xl border border-[#D4A94F]/40 bg-[#0A183D] p-5 text-center">
                <p className="font-display text-sm font-bold text-[#F5D37A]">
                  Reproduzindo anúncio demonstrativo... ({adSecondsLeft}s)
                </p>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0F2A5A]">
                  <div
                    className="starker-gold-gradient h-full transition-all duration-1000"
                    style={{ width: `${((5 - adSecondsLeft) / 5) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <Button
                variant="premium"
                leftIcon={<PlayCircle className="h-4 w-4" />}
                onClick={() => {
                  setAdSecondsLeft(5);
                  setAdPlaying(true);
                }}
              >
                Assistir vídeo (5s) e ganhar +100 moedas
              </Button>
            )}
          </Card>

          <Card>
            <CardHeader title="Histórico de Recompensas" />
            <div className="space-y-2">
              {adHistory.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-white">{entry.label}</p>
                    <p className="text-[11px] text-[#A9B4C7]">{entry.date}</p>
                  </div>
                  <Badge variant="gold">+{entry.amount}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : null}

      {/* Item Preview Modal */}
      <Modal
        open={previewItem !== null}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.name || 'Pré-visualização'}
        subtitle={previewItem ? `${previewItem.category} • Raridade ${previewItem.rarity}` : ''}
        footer={
          previewItem ? (
            <Button
              variant="premium"
              onClick={() => {
                spendCoins(previewItem.priceCoins, previewItem.name, previewItem.id);
                setPreviewItem(null);
              }}
            >
              Confirmar aquisição ({previewItem.priceCoins} moedas)
            </Button>
          ) : null
        }
      >
        {previewItem ? (
          <div className="space-y-3 text-sm text-[#A9B4C7]">
            <div className="flex h-32 items-center justify-center rounded-2xl border border-[#D4A94F]/35 bg-[#0A183D]">
              <ShoppingBag className="h-12 w-12 text-[#F5D37A]" />
            </div>
            <p>{previewItem.description}</p>
            <p className="text-xs text-[#F5D37A]">
              Item puramente cosmético — não altera probabilidades nem concede vantagem competitiva.
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
