import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  Copy,
  FlaskConical,
  Lightbulb,
  MapPin,
  Plus,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import { AssetImage } from '../../components/ui/AssetImage';
import { Paginated } from '../../components/ui/Pagination';
import { BASE_PRODUCTS, CATEGORY_META, getBaseProduct } from '../../data/products';
import { INGREDIENTS, getIngredientBySlug } from '../../data/ingredients';
import { EFFECTS, getEffectBySlug } from '../../data/effects';
import { EQUIPMENT_ITEMS, VEHICLE_ITEMS, WEAPON_ITEMS } from '../../data/equipment';
import { DISTRICTS, LAUNDERING_BUSINESSES, PROPERTIES, SHOPS } from '../../data/world';
import { DEALERS, EMPLOYEES, SPECIAL_CUSTOMER_GROUPS, SUPPLIERS } from '../../data/people';
import { CURATED_RECIPES, GUIDES } from '../../data/systems';
import { simulateMix } from '../../lib/mixEngine';
import { useAppStore } from '../../store/useAppStore';
import type { EffectTier, FactoryPlan, PaymentMethod, QualityTier } from '../../types';

const CATEGORY_TO_SECTION: Record<string, { label: string; to: string }> = {
  products: { label: 'Produk & Mixing', to: '/atlas/section/substances' },
  ingredients: { label: 'Produk & Mixing', to: '/atlas/section/substances#ingredients' },
  effects: { label: 'Produk & Mixing', to: '/atlas/section/substances#effects' },
  equipment: { label: 'Alat, Kendaraan & Senjata', to: '/atlas/section/equipment' },
  vehicles: { label: 'Alat, Kendaraan & Senjata', to: '/atlas/section/equipment#vehicles' },
  weapons: { label: 'Alat, Kendaraan & Senjata', to: '/atlas/section/equipment#weapons' },
  districts: { label: 'Hyland Point & Toko', to: '/atlas/section/world' },
  properties: { label: 'Hyland Point & Toko', to: '/atlas/section/world#properties' },
  businesses: { label: 'Hyland Point & Toko', to: '/atlas/section/world#businesses' },
  shops: { label: 'Hyland Point & Toko', to: '/atlas/section/world#shops' },
  suppliers: { label: 'Faksi & Karakter', to: '/atlas/section/people' },
  dealers: { label: 'Faksi & Karakter', to: '/atlas/section/people#dealers' },
  employees: { label: 'Faksi & Karakter', to: '/atlas/section/people#employees' },
  'special-customers': { label: 'Faksi & Karakter', to: '/atlas/section/people#special-customers' },
  guides: { label: 'Panduan Mekanik', to: '/atlas/section/guides' },
};

const FACTORY_PROPERTY_IDS = new Set<FactoryPlan['propertyId']>([
  'sweatshop',
  'stash-and-dash',
  'bungalow',
  'barn',
  'docks-warehouse',
  'hyland-manor',
]);

function tierPillClass(tier: EffectTier): string {
  switch (tier) {
    case 'Sultan':
      return 'atlas-pill-accent';
    case 'Menengah':
      return 'atlas-pill-profit';
    case 'Dasar':
      return 'atlas-pill-info';
    case 'Zonk':
      return 'atlas-pill-danger';
  }
}

function qualityPillClass(q: QualityTier): string {
  switch (q) {
    case 'Heavenly':
      return 'atlas-pill-accent';
    case 'Premium':
      return 'atlas-pill-purple';
    case 'Standard':
      return 'atlas-pill-profit';
    case 'Poor':
      return 'atlas-pill-info';
    case 'Trash':
      return 'atlas-subtle atlas-muted';
  }
}

function paymentPillClass(p: PaymentMethod): string {
  if (p === 'Cash') return 'atlas-pill-profit';
  if (p === 'Bank / Card') return 'atlas-pill-info';
  if (p === 'Gratis') return 'atlas-subtle atlas-muted';
  return 'atlas-pill-accent';
}

interface InfoboxRow {
  label: string;
  value: ReactNode;
}

function ArticleBreadcrumb({
  section,
  title,
}: {
  section: { label: string; to: string };
  title: string;
}) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono atlas-muted flex-wrap">
        <Link to="/atlas" className="hover:text-[var(--accent)] transition">
          Atlas
        </Link>
        <span>/</span>
        <Link to={section.to} className="hover:text-[var(--accent)] transition">
          {section.label}
        </Link>
        <span>/</span>
        <span className="atlas-text-2 truncate max-w-[220px] sm:max-w-xs">{title}</span>
      </nav>

      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg atlas-subtle hover:border-[var(--border-strong)] text-xs font-semibold atlas-text-2 hover:text-[var(--text-primary)] transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
        <span>Kembali</span>
      </button>
    </div>
  );
}

function StickyInfobox({
  slug,
  title,
  subtitle,
  badge,
  rows,
  cta,
}: {
  slug: string;
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  rows: InfoboxRow[];
  cta?: ReactNode;
}) {
  return (
    <aside className="order-first lg:order-last lg:sticky lg:top-20 atlas-surface rounded-xl overflow-hidden">
      <div className="p-4 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex items-center gap-3.5">
        <AssetImage slug={slug} label={title} boxClass="w-12 h-12 rounded-xl text-sm" />
        <div className="min-w-0">
          <div className="font-display font-bold text-base atlas-text leading-snug">{title}</div>
          {subtitle && <div className="text-xs atlas-muted mt-0.5">{subtitle}</div>}
          {badge && <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">{badge}</div>}
        </div>
      </div>

      <dl className="divide-y divide-[var(--border-hairline)] text-xs sm:text-[13px]">
        {rows.map((row) => (
          <div key={row.label} className="px-4 py-2.5 flex items-start justify-between gap-3">
            <dt className="atlas-muted shrink-0 pt-0.5">{row.label}</dt>
            <dd className="atlas-text text-right font-medium break-words min-w-0">{row.value}</dd>
          </div>
        ))}
      </dl>

      {cta && (
        <div className="p-4 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] space-y-2">
          {cta}
        </div>
      )}
    </aside>
  );
}

function TipsBlock({ title = 'Tips & Strategi', tips }: { title?: string; tips: string[] }) {
  if (!tips.length) return null;
  return (
    <section className="space-y-3">
      <h2 className="font-display text-lg font-bold atlas-text flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} />
        <span>{title}</span>
      </h2>
      <div className="space-y-2.5">
        {tips.map((tip) => (
          <div key={tip} className="atlas-callout text-sm atlas-text-2 leading-relaxed">
            {tip}
          </div>
        ))}
      </div>
    </section>
  );
}

function RelatedLinksBlock({ links }: { links: { label: string; to: string }[] }) {
  if (!links.length) return null;
  return (
    <section className="pt-6 border-t border-[var(--border-hairline)] space-y-3">
      <h2 className="font-display text-sm font-bold uppercase tracking-wider atlas-muted font-mono">
        Artikel Terkait
      </h2>
      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={`${link.to}-${link.label}`}
            to={link.to}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg atlas-surface hover:border-[var(--accent-border)] text-xs sm:text-sm font-medium atlas-text hover:text-[var(--accent)] transition"
          >
            <span>{link.label}</span>
            <ArrowRight className="w-3.5 h-3.5 atlas-muted" strokeWidth={1.75} />
          </Link>
        ))}
      </div>
    </section>
  );
}

function NotFoundArticle({ category, slug }: { category?: string; slug?: string }) {
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  return (
    <div className="max-w-xl py-12 space-y-4">
      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md atlas-pill-danger text-xs font-mono font-semibold">
        <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.75} />
        <span>404 · Artikel Tidak Ditemukan</span>
      </div>
      <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text">
        Artikel tidak ditemukan
      </h1>
      <p className="text-sm sm:text-[15px] atlas-text-2 leading-relaxed">
        Entri <span className="font-mono atlas-text">{category}/{slug}</span> belum tersedia atau tautan telah berubah. Gunakan pencarian cepat untuk menemukan artikel yang kamu cari.
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          to="/atlas"
          className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl atlas-btn-accent text-sm font-semibold transition"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          <span>Kembali ke Beranda Atlas</span>
        </Link>
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl atlas-surface hover:border-[var(--border-strong)] text-sm font-semibold atlas-text-2 hover:text-[var(--text-primary)] transition"
        >
          <Search className="w-4 h-4" strokeWidth={1.75} />
          <span>Buka Pencarian Cepat</span>
        </button>
      </div>
    </div>
  );
}

export function AtlasArticlePage() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const navigate = useNavigate();

  const selectBaseProduct = useAppStore((s) => s.selectBaseProduct);
  const addIngredient = useAppStore((s) => s.addIngredient);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const setSolverPreset = useAppStore((s) => s.setSolverPreset);
  const updateFactoryPlan = useAppStore((s) => s.updateFactoryPlan);
  const showToast = useAppStore((s) => s.showToast);

  // Local filter states for District NPCs & Shop Inventory
  const [npcQuery, setNpcQuery] = useState('');
  const [npcVipOnly, setNpcVipOnly] = useState(false);
  const [shopQuery, setShopQuery] = useState('');
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    setNpcQuery('');
    setNpcVipOnly(false);
    setShopQuery('');
    setCopiedCmd(false);
  }, [category, slug]);

  const sectionInfo = (category && CATEGORY_TO_SECTION[category]) || {
    label: 'Atlas',
    to: '/atlas',
  };

  // Precompute reverse lookup for Effects when needed
  const effectReversePaths = useMemo(() => {
    if (category !== 'effects' || !slug) return { incoming: [], outgoing: [] };
    const eff = getEffectBySlug(slug);
    if (!eff) return { incoming: [], outgoing: [] };

    const incoming: { from: string; fromSlug: string; fromMult: number; ingredient: string; ingSlug: string; ingCost: number }[] = [];
    const outgoing: { to: string; toSlug: string; toMult: number; ingredient: string; ingSlug: string; ingCost: number }[] = [];

    for (const ing of INGREDIENTS) {
      for (const [from, to] of Object.entries(ing.reactions)) {
        if (to === eff.name) {
          const fromInfo = EFFECTS[from];
          incoming.push({
            from,
            fromSlug: fromInfo?.slug || from.toLowerCase(),
            fromMult: fromInfo?.mult ?? 0,
            ingredient: ing.name,
            ingSlug: ing.slug,
            ingCost: ing.cost,
          });
        }
        if (from === eff.name) {
          const toInfo = EFFECTS[to];
          outgoing.push({
            to,
            toSlug: toInfo?.slug || to.toLowerCase(),
            toMult: toInfo?.mult ?? 0,
            ingredient: ing.name,
            ingSlug: ing.slug,
            ingCost: ing.cost,
          });
        }
      }
    }
    return { incoming, outgoing };
  }, [category, slug]);

  if (!category || !slug) {
    return <NotFoundArticle category={category} slug={slug} />;
  }

  // =========================================================================
  // 1. PRODUCTS (/atlas/products/:slug)
  // =========================================================================
  if (category === 'products') {
    const product = BASE_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
    if (!product) return <NotFoundArticle category={category} slug={slug} />;

    const catMeta = CATEGORY_META[product.category];
    const initEff = product.initialEffect ? EFFECTS[product.initialEffect] : null;
    const supplier = SUPPLIERS.find((s) => s.slug === product.supplierSlug);
    const matchingRecipes = CURATED_RECIPES.filter((r) => r.baseId === product.id);

    const infoboxRows: InfoboxRow[] = [
      { label: 'Kategori', value: catMeta.label },
      {
        label: 'Harga Dasar',
        value: <span className="font-mono font-bold text-[var(--profit)]">${product.basePrice}</span>,
      },
      {
        label: 'Modal / Unit',
        value: <span className="font-mono">${product.defaultProdCost}</span>,
      },
      {
        label: 'Rumus Batch',
        value: <span className="text-xs atlas-text-2">{product.batchFormula}</span>,
      },
      ...(product.pgrCost
        ? [
            {
              label: 'Modal (dgn PGR)',
              value: (
                <div>
                  <div className="font-mono">${product.pgrCost}</div>
                  {product.pgrFormula && (
                    <div className="text-[11px] atlas-muted">{product.pgrFormula}</div>
                  )}
                </div>
              ),
            },
          ]
        : []),
      {
        label: 'Ukuran Batch',
        value: <span className="font-mono">{product.batchSize} unit</span>,
      },
      {
        label: 'Efek Bawaan',
        value: initEff ? (
          <Link to={`/atlas/effects/${initEff.slug}`} className="text-[var(--accent)] hover:underline">
            {initEff.name} (+{Math.round(initEff.mult * 100)}%)
          </Link>
        ) : (
          <span className="atlas-muted">Tidak ada (Netral)</span>
        ),
      },
      { label: 'Tingkat Adiksi', value: product.addictiveness },
      { label: 'Unlock Rank', value: product.unlockRank },
      {
        label: 'Supplier',
        value: supplier ? (
          <Link to={`/atlas/suppliers/${supplier.slug}`} className="text-[var(--accent)] hover:underline">
            {supplier.name}
          </Link>
        ) : (
          product.supplierSlug
        ),
      },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={product.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-semibold ${catMeta.pillClass}`}>
              {catMeta.label}
            </span>
            <span className="text-xs font-mono atlas-muted">{product.unlockRank}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {product.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {product.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          {/* Main Prose & Pipeline */}
          <div className="space-y-8 min-w-0">
            <div className="atlas-callout text-sm atlas-text-2 leading-relaxed">
              <span className="font-semibold atlas-text">Ringkasan Produksi: </span>
              {product.how}
            </div>

            {/* Visual Production Pipeline Flowchart */}
            <section className="space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                  Alur Produksi ({product.pipeline.length} Tahap)
                </h2>
                <span className="text-xs font-mono atlas-muted">Pipeline Standar</span>
              </div>

              <ol className="relative pl-6 border-l-2 border-[var(--accent-border)] space-y-4">
                {product.pipeline.map((step) => (
                  <li key={step.step} className="relative">
                    <span className="absolute -left-[35px] top-3 w-6 h-6 rounded-full atlas-btn-accent font-mono text-xs font-bold flex items-center justify-center">
                      {step.step}
                    </span>
                    <div className="atlas-surface rounded-xl p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-sm sm:text-base font-bold atlas-text">
                          {step.title}
                        </h3>
                        {step.station && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-mono atlas-subtle atlas-text-2">
                            {step.station}
                          </span>
                        )}
                      </div>
                      <p className="text-sm atlas-text-2 leading-relaxed">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Tips */}
            <TipsBlock tips={product.tips} />

            {/* Curated Recipes using this Product */}
            {matchingRecipes.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                    Resep Kurasi {product.name}
                  </h2>
                  <span className="text-xs font-mono atlas-muted">{matchingRecipes.length} resep</span>
                </div>

                <div className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
                  {matchingRecipes.map((rec) => {
                    const sim = simulateMix(product, rec.ingredients);
                    return (
                      <div key={rec.id} className="p-4 space-y-2.5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-display text-sm sm:text-base font-bold atlas-text">
                                {rec.name}
                              </h3>
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold atlas-subtle atlas-muted">
                                {rec.tier}
                              </span>
                            </div>
                            <p className="text-xs font-mono atlas-text-2 mt-1">
                              {rec.ingredients.join(' → ')}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              loadRecipeIntoLab(rec.baseId, rec.ingredients);
                              navigate('/play/lab');
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg atlas-pill-accent hover:opacity-90 text-xs font-semibold transition shrink-0"
                          >
                            <FlaskConical className="w-3.5 h-3.5" strokeWidth={1.75} />
                            <span>Buka di PLAY Lab</span>
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums">
                          <span className="text-[var(--profit)] font-bold">
                            Harga Saran: ${sim.suggestedPrice}
                          </span>
                          <span className="atlas-muted">Modal Bahan: ${sim.totalIngCost}</span>
                          <span className="atlas-text-2">
                            Efek: {sim.effects.join(', ')}
                          </span>
                        </div>
                        {rec.note && <p className="text-xs atlas-muted">{rec.note}</p>}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <RelatedLinksBlock links={product.relatedLinks} />
          </div>

          {/* Sticky Infobox */}
          <StickyInfobox
            slug={product.slug}
            title={product.name}
            subtitle={`Produk Dasar · ${catMeta.shortLabel}`}
            rows={infoboxRows}
            cta={
              <button
                type="button"
                onClick={() => {
                  selectBaseProduct(product.id);
                  navigate('/play/lab');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <FlaskConical className="w-4 h-4" strokeWidth={1.75} />
                <span>Racik di PLAY Lab</span>
              </button>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 2. INGREDIENTS (/atlas/ingredients/:slug)
  // =========================================================================
  if (category === 'ingredients') {
    const ing = getIngredientBySlug(slug);
    if (!ing) return <NotFoundArticle category={category} slug={slug} />;

    const baseEff = EFFECTS[ing.baseEffect];
    const reactionEntries = Object.entries(ing.reactions);
    const matchingRecipes = CURATED_RECIPES.filter((r) => r.ingredients.includes(ing.name));

    const infoboxRows: InfoboxRow[] = [
      {
        label: 'Harga Gas-Mart',
        value: <span className="font-mono font-bold text-[var(--profit)]">${ing.cost}</span>,
      },
      {
        label: 'Efek Dasar',
        value: baseEff ? (
          <Link to={`/atlas/effects/${baseEff.slug}`} className="text-[var(--accent)] hover:underline">
            {baseEff.name} (+{Math.round(baseEff.mult * 100)}%)
          </Link>
        ) : (
          ing.baseEffect
        ),
      },
      { label: 'Unlock Rank', value: ing.unlockRankLabel },
      {
        label: 'Total Reaksi',
        value: <span className="font-mono">{reactionEntries.length} mutasi</span>,
      },
      {
        label: 'Lokasi Beli',
        value: (
          <Link to="/atlas/shops/gas-mart" className="text-[var(--accent)] hover:underline">
            Gas-Mart (24 Jam)
          </Link>
        ),
      },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={ing.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-info">
              Bahan Mixing Gas-Mart
            </span>
            <span className="text-xs font-mono atlas-muted">{ing.unlockRankLabel}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {ing.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {ing.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            {/* Full Mutation Table */}
            <section id="ingredient-reactions" className="scroll-mt-24 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                  Tabel Mutasi {ing.name}
                </h2>
                <span className="text-xs font-mono atlas-muted">
                  {reactionEntries.length} reaksi aktif
                </span>
              </div>

              <Paginated
                items={reactionEntries}
                pageSize={10}
                resetKey={ing.slug}
                itemLabel="reaksi"
                scrollToId="ingredient-reactions"
              >
                {(pageReactions) => (
                  <>
              {/* Mobile card list */}
              <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                {pageReactions.map(([fromName, toName]) => {
                  const fromEff = EFFECTS[fromName];
                  const toEff = EFFECTS[toName];
                  const deltaPct = Math.round(((toEff?.mult ?? 0) - (fromEff?.mult ?? 0)) * 100);
                  return (
                    <div key={`${fromName}-${toName}`} className="p-3.5 space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                        {fromEff ? (
                          <Link
                            to={`/atlas/effects/${fromEff.slug}`}
                            className="font-medium atlas-text hover:text-[var(--accent)] hover:underline"
                          >
                            {fromEff.name}{' '}
                            <span className="font-mono text-xs atlas-muted">
                              (+{Math.round(fromEff.mult * 100)}%)
                            </span>
                          </Link>
                        ) : (
                          <span>{fromName}</span>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 atlas-muted shrink-0" strokeWidth={1.75} />
                        {toEff ? (
                          <Link
                            to={`/atlas/effects/${toEff.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                          >
                            <span>{toEff.name}</span>
                            <span className="font-mono text-xs atlas-muted">
                              (+{Math.round(toEff.mult * 100)}%)
                            </span>
                            {toEff.danger && (
                              <AlertTriangle className="w-3.5 h-3.5 text-[var(--danger)] shrink-0" strokeWidth={2} />
                            )}
                          </Link>
                        ) : (
                          <span className="font-semibold text-[var(--accent)]">{toName}</span>
                        )}
                      </div>
                      <div className="text-xs font-mono font-bold tabular-nums">
                        <span className="atlas-muted font-normal">Δ Pengali: </span>
                        <span
                          className={
                            deltaPct > 0
                              ? 'text-[var(--profit)]'
                              : deltaPct < 0
                                ? 'text-[var(--danger)]'
                                : 'atlas-muted'
                          }
                        >
                          {deltaPct > 0 ? `+${deltaPct}%` : `${deltaPct}%`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[460px]">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                        <th className="py-3 px-4 font-semibold">Efek Awal</th>
                        <th className="py-3 px-2 text-center font-semibold">→</th>
                        <th className="py-3 px-4 font-semibold">Efek Hasil</th>
                        <th className="py-3 px-4 font-semibold text-right">Perubahan Pengali</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                      {pageReactions.map(([fromName, toName]) => {
                        const fromEff = EFFECTS[fromName];
                        const toEff = EFFECTS[toName];
                        const deltaPct = Math.round(((toEff?.mult ?? 0) - (fromEff?.mult ?? 0)) * 100);
                        return (
                          <tr key={`${fromName}-${toName}`} className="hover:bg-[var(--bg-subtle)] transition">
                            <td className="py-3 px-4">
                              {fromEff ? (
                                <Link
                                  to={`/atlas/effects/${fromEff.slug}`}
                                  className="font-medium atlas-text hover:text-[var(--accent)] hover:underline"
                                >
                                  {fromEff.name}{' '}
                                  <span className="font-mono text-xs atlas-muted">
                                    (+{Math.round(fromEff.mult * 100)}%)
                                  </span>
                                </Link>
                              ) : (
                                fromName
                              )}
                            </td>
                            <td className="py-3 px-2 text-center atlas-muted">
                              <ArrowRight className="w-3.5 h-3.5 inline" strokeWidth={1.75} />
                            </td>
                            <td className="py-3 px-4">
                              {toEff ? (
                                <Link
                                  to={`/atlas/effects/${toEff.slug}`}
                                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline"
                                >
                                  <span>{toEff.name}</span>
                                  <span className="font-mono text-xs atlas-muted">
                                    (+{Math.round(toEff.mult * 100)}%)
                                  </span>
                                  {toEff.danger && (
                                    <AlertTriangle className="w-3.5 h-3.5 text-[var(--danger)]" strokeWidth={2} />
                                  )}
                                </Link>
                              ) : (
                                toName
                              )}
                            </td>
                            <td className="py-3 px-4 text-right font-mono text-xs font-bold tabular-nums">
                              <span
                                className={
                                  deltaPct > 0
                                    ? 'text-[var(--profit)]'
                                    : deltaPct < 0
                                      ? 'text-[var(--danger)]'
                                      : 'atlas-muted'
                                }
                              >
                                {deltaPct > 0 ? `+${deltaPct}%` : `${deltaPct}%`}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
                  </>
                )}
              </Paginated>
            </section>

            {/* Curated Recipes using this Ingredient */}
            {matchingRecipes.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                    Resep Populer Menggunakan {ing.name}
                  </h2>
                  <span className="text-xs font-mono atlas-muted">{matchingRecipes.length} resep</span>
                </div>

                <div className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
                  {matchingRecipes.map((rec) => {
                    const base = getBaseProduct(rec.baseId);
                    const sim = simulateMix(base, rec.ingredients);
                    return (
                      <div key={rec.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display font-bold text-sm atlas-text">{rec.name}</span>
                            <span className="font-mono text-xs font-bold text-[var(--profit)] tabular-nums">
                              ${sim.suggestedPrice}
                            </span>
                          </div>
                          <p className="text-xs font-mono atlas-text-2 mt-0.5">
                            {base.name} + {rec.ingredients.join(' → ')}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            loadRecipeIntoLab(rec.baseId, rec.ingredients);
                            navigate('/play/lab');
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg atlas-pill-accent text-xs font-semibold transition shrink-0"
                        >
                          <FlaskConical className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span>Buka di PLAY Lab</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <RelatedLinksBlock
              links={[
                { label: 'Toko: Gas-Mart (24 Jam)', to: '/atlas/shops/gas-mart' },
                ...(baseEff
                  ? [{ label: `Efek Dasar: ${baseEff.name}`, to: `/atlas/effects/${baseEff.slug}` }]
                  : []),
                { label: 'Semua 16 Bahan Gas-Mart', to: '/atlas/section/substances#ingredients' },
              ]}
            />
          </div>

          <StickyInfobox
            slug={ing.slug}
            title={ing.name}
            subtitle="Gas-Mart Mixing Ingredient"
            rows={infoboxRows}
            cta={
              <button
                type="button"
                onClick={() => {
                  addIngredient(ing.name);
                  showToast(`${ing.name} ditambahkan ke Mix Lab`, 'success');
                  navigate('/play/lab');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                <span>Tambah ke PLAY Lab</span>
              </button>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 3. EFFECTS (/atlas/effects/:slug)
  // =========================================================================
  if (category === 'effects') {
    const eff = getEffectBySlug(slug);
    if (!eff) return <NotFoundArticle category={category} slug={slug} />;

    const directProducts = BASE_PRODUCTS.filter((p) => p.initialEffect === eff.name);
    const directIngredients = INGREDIENTS.filter((i) => i.baseEffect === eff.name);
    const fanNpcs = DISTRICTS.flatMap((d) =>
      d.npcs
        .filter((n) => n.favorites.includes(eff.name))
        .map((n) => ({ name: n.name, isVip: n.isVip, districtName: d.name, districtSlug: d.slug }))
    );

    const infoboxRows: InfoboxRow[] = [
      {
        label: 'Pengali Harga',
        value: (
          <span
            className={`font-mono font-bold ${eff.mult > 0 ? 'text-[var(--profit)]' : 'text-[var(--danger)]'}`}
          >
            +{Math.round(eff.mult * 100)}%
          </span>
        ),
      },
      {
        label: 'Tier Efek',
        value: (
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${tierPillClass(eff.tier)}`}>
            {eff.tier}
          </span>
        ),
      },
      {
        label: 'Jalur Masuk',
        value: <span className="font-mono">{effectReversePaths.incoming.length} mutasi</span>,
      },
      {
        label: 'Jalur Keluar',
        value: <span className="font-mono">{effectReversePaths.outgoing.length} mutasi</span>,
      },
      ...(eff.danger
        ? [
            {
              label: 'Peringatan',
              value: (
                <span className="inline-flex items-center gap-1 text-[var(--danger)] font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Berbahaya (Hindari Jual)</span>
                </span>
              ),
            },
          ]
        : []),
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={eff.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-semibold ${tierPillClass(eff.tier)}`}>
              Tier {eff.tier}
            </span>
            <span className="font-mono text-xs font-bold text-[var(--profit)]">
              +{Math.round(eff.mult * 100)}% Harga Jual
            </span>
            {eff.danger && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-danger">
                <AlertTriangle className="w-3 h-3" strokeWidth={2} />
                <span>Efek Berbahaya</span>
              </span>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {eff.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {eff.desc}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            {/* Gameplay Note */}
            <div className="atlas-callout text-sm atlas-text-2 leading-relaxed">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-semibold mb-1">
                Catatan Gameplay
              </div>
              {eff.gameplayNote}
            </div>

            {/* Direct Sources */}
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Sumber Langsung</h2>
              {directProducts.length === 0 && directIngredients.length === 0 ? (
                <p className="text-sm atlas-muted">
                  Efek ini tidak muncul langsung dari produk dasar atau bahan tunggal — hanya bisa diperoleh melalui reaksi mutasi di bawah.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {directProducts.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/atlas/products/${p.slug}`}
                      className="inline-flex items-center gap-2.5 px-3.5 py-2 min-h-[42px] rounded-xl atlas-surface hover:border-[var(--accent-border)] transition"
                    >
                      <AssetImage slug={p.slug} label={p.name} boxClass="w-7 h-7 rounded-md text-[10px]" />
                      <div className="text-left">
                        <div className="text-xs font-semibold atlas-text">{p.name}</div>
                        <div className="text-[11px] atlas-muted">Produk Dasar</div>
                      </div>
                    </Link>
                  ))}
                  {directIngredients.map((i) => (
                    <Link
                      key={i.slug}
                      to={`/atlas/ingredients/${i.slug}`}
                      className="inline-flex items-center gap-2.5 px-3.5 py-2 min-h-[42px] rounded-xl atlas-surface hover:border-[var(--accent-border)] transition"
                    >
                      <AssetImage slug={i.slug} label={i.name} boxClass="w-7 h-7 rounded-md text-[10px]" />
                      <div className="text-left">
                        <div className="text-xs font-semibold atlas-text">{i.name}</div>
                        <div className="text-[11px] font-mono atlas-muted">Gas-Mart · ${i.cost}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            {/* Reverse-Lookup Mutation Table (Incoming) */}
            <section id="effect-incoming" className="scroll-mt-24 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                  Cara Mendapatkan {eff.name} (Reverse Lookup)
                </h2>
                <span className="text-xs font-mono atlas-muted">
                  {effectReversePaths.incoming.length} jalur
                </span>
              </div>

              {effectReversePaths.incoming.length === 0 ? (
                <p className="text-sm atlas-muted">
                  Tidak ada mutasi yang menghasilkan {eff.name} secara tidak langsung.
                </p>
              ) : (
                <Paginated
                  items={effectReversePaths.incoming}
                  pageSize={10}
                  resetKey={eff.slug}
                  itemLabel="jalur"
                  scrollToId="effect-incoming"
                >
                  {(pageIncoming) => (
                <>
                  {/* Mobile card list */}
                  <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                    {pageIncoming.map((row) => (
                      <div
                        key={`${row.from}-${row.ingredient}`}
                        className="p-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm min-w-0"
                      >
                        <Link
                          to={`/atlas/effects/${row.fromSlug}`}
                          className="font-medium atlas-text hover:text-[var(--accent)] hover:underline"
                        >
                          {row.from}{' '}
                          <span className="font-mono text-xs atlas-muted">
                            (+{Math.round(row.fromMult * 100)}%)
                          </span>
                        </Link>
                        <span className="font-mono text-xs atlas-muted">+</span>
                        <Link
                          to={`/atlas/ingredients/${row.ingSlug}`}
                          className="font-semibold text-[var(--accent)] hover:underline"
                        >
                          {row.ingredient}
                        </Link>
                        <span className="font-mono text-xs atlas-muted">(${row.ingCost})</span>
                        <span className="text-xs font-semibold atlas-text whitespace-nowrap">
                          → {eff.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Desktop table */}
                  <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[460px]">
                      <thead>
                        <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                          <th className="py-3 px-4 font-semibold">Efek Sebelumnya</th>
                          <th className="py-3 px-2 text-center font-semibold">+</th>
                          <th className="py-3 px-4 font-semibold">Bahan Gas-Mart</th>
                          <th className="py-3 px-4 font-semibold text-right">Hasil</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                        {pageIncoming.map((row) => (
                          <tr
                            key={`${row.from}-${row.ingredient}`}
                            className="hover:bg-[var(--bg-subtle)] transition"
                          >
                            <td className="py-3 px-4">
                              <Link
                                to={`/atlas/effects/${row.fromSlug}`}
                                className="font-medium atlas-text hover:text-[var(--accent)] hover:underline"
                              >
                                {row.from}{' '}
                                <span className="font-mono text-xs atlas-muted">
                                  (+{Math.round(row.fromMult * 100)}%)
                                </span>
                              </Link>
                            </td>
                            <td className="py-3 px-2 text-center font-mono atlas-muted">+</td>
                            <td className="py-3 px-4">
                              <Link
                                to={`/atlas/ingredients/${row.ingSlug}`}
                                className="font-semibold text-[var(--accent)] hover:underline"
                              >
                                {row.ingredient}
                              </Link>{' '}
                              <span className="font-mono text-xs atlas-muted">(${row.ingCost})</span>
                            </td>
                            <td className="py-3 px-4 text-right font-semibold atlas-text whitespace-nowrap">
                              → {eff.name}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                </>
                  )}
                </Paginated>
              )}
            </section>

            {/* Outgoing Mutations */}
            {effectReversePaths.outgoing.length > 0 && (
              <section id="effect-outgoing" className="scroll-mt-24 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold atlas-text">
                    Mutasi Lanjutan dari {eff.name}
                  </h2>
                  <span className="text-xs font-mono atlas-muted">
                    {effectReversePaths.outgoing.length} cabang
                  </span>
                </div>

                <Paginated
                  items={effectReversePaths.outgoing}
                  pageSize={10}
                  resetKey={eff.slug}
                  itemLabel="cabang"
                  scrollToId="effect-outgoing"
                >
                  {(pageOutgoing) => (
                    <>
                {/* Mobile card list */}
                <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                  {pageOutgoing.map((row) => (
                    <div
                      key={`${row.ingredient}-${row.to}`}
                      className="p-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm min-w-0"
                    >
                      <Link
                        to={`/atlas/ingredients/${row.ingSlug}`}
                        className="font-medium atlas-text hover:text-[var(--accent)] hover:underline"
                      >
                        {row.ingredient}
                      </Link>
                      <span className="font-mono text-xs atlas-muted">(${row.ingCost})</span>
                      <ArrowRight className="w-3.5 h-3.5 atlas-muted shrink-0" strokeWidth={1.75} />
                      <Link
                        to={`/atlas/effects/${row.toSlug}`}
                        className="font-semibold text-[var(--accent)] hover:underline"
                      >
                        {row.to}{' '}
                        <span className="font-mono text-xs atlas-muted">
                          (+{Math.round(row.toMult * 100)}%)
                        </span>
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Desktop table */}
                <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[440px]">
                      <thead>
                        <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                          <th className="py-3 px-4 font-semibold">Tambah Bahan</th>
                          <th className="py-3 px-2 text-center font-semibold">→</th>
                          <th className="py-3 px-4 font-semibold">Berubah Menjadi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                        {pageOutgoing.map((row) => (
                          <tr
                            key={`${row.ingredient}-${row.to}`}
                            className="hover:bg-[var(--bg-subtle)] transition"
                          >
                            <td className="py-3 px-4">
                              <Link
                                to={`/atlas/ingredients/${row.ingSlug}`}
                                className="font-medium atlas-text hover:text-[var(--accent)] hover:underline"
                              >
                                {row.ingredient}
                              </Link>{' '}
                              <span className="font-mono text-xs atlas-muted">(${row.ingCost})</span>
                            </td>
                            <td className="py-3 px-2 text-center atlas-muted">
                              <ArrowRight className="w-3.5 h-3.5 inline" strokeWidth={1.75} />
                            </td>
                            <td className="py-3 px-4">
                              <Link
                                to={`/atlas/effects/${row.toSlug}`}
                                className="font-semibold text-[var(--accent)] hover:underline"
                              >
                                {row.to}{' '}
                                <span className="font-mono text-xs atlas-muted">
                                  (+{Math.round(row.toMult * 100)}%)
                                </span>
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                    </>
                  )}
                </Paginated>
              </section>
            )}

            {/* NPCs who prefer this effect */}
            {fanNpcs.length > 0 && (
              <section id="effect-fan-npcs" className="scroll-mt-24 space-y-3">
                <h2 className="font-display text-lg font-bold atlas-text">
                  NPC Penggemar {eff.name} ({fanNpcs.length})
                </h2>
                <Paginated
                  items={fanNpcs}
                  pageSize={10}
                  resetKey={eff.slug}
                  itemLabel="NPC"
                  scrollToId="effect-fan-npcs"
                >
                  {(pageFans) => (
                    <div className="flex flex-wrap gap-2">
                      {pageFans.map((n) => (
                        <Link
                          key={`${n.districtSlug}-${n.name}`}
                          to={`/atlas/districts/${n.districtSlug}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg atlas-surface hover:border-[var(--accent-border)] text-xs font-medium atlas-text transition"
                        >
                          {n.isVip && <Star className="w-3 h-3 text-[var(--accent)] fill-[var(--accent)]" />}
                          <span>{n.name}</span>
                          <span className="atlas-muted">· {n.districtName}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </Paginated>
              </section>
            )}
          </div>

          <StickyInfobox
            slug={eff.slug}
            title={eff.name}
            subtitle="Efek Mutasi Produk"
            rows={infoboxRows}
            cta={
              <button
                type="button"
                onClick={() => {
                  setSolverPreset([eff.name], null);
                  navigate('/play/lab?tab=solver');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <Sparkles className="w-4 h-4" strokeWidth={1.75} />
                <span>Cari Racikan di Auto-Solver</span>
              </button>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 4. EQUIPMENT (/atlas/equipment/:slug)
  // =========================================================================
  if (category === 'equipment') {
    const item = EQUIPMENT_ITEMS.find((e) => e.slug === slug);
    if (!item) return <NotFoundArticle category={category} slug={slug} />;

    const infoboxRows: InfoboxRow[] = [
      { label: 'Grup', value: item.group },
      { label: 'Harga', value: <span className="font-mono font-bold text-[var(--profit)]">{item.price}</span> },
      {
        label: 'Toko',
        value: (
          <Link to={`/atlas/shops/${item.shopSlug}`} className="text-[var(--accent)] hover:underline">
            {item.shopName}
          </Link>
        ),
      },
      {
        label: 'Pembayaran',
        value: (
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${paymentPillClass(item.payment)}`}>
            {item.payment}
          </span>
        ),
      },
      { label: 'Unlock Rank', value: item.unlockRank },
      ...Object.entries(item.stats).map(([k, v]) => ({
        label: k.replace(/([A-Z])/g, ' $1').trim(),
        value: v,
      })),
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={item.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
              {item.group}
            </span>
            {item.patchBadge && (
              <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-accent">
                {item.patchBadge}
              </span>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {item.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {item.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Detail &amp; Mekanik</h2>
              <div className="space-y-3 text-[15px] atlas-text-2 leading-relaxed">
                {item.details.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <TipsBlock tips={item.tips} />
            <RelatedLinksBlock links={item.relatedLinks} />
          </div>

          <StickyInfobox
            slug={item.slug}
            title={item.name}
            subtitle={item.group}
            badge={
              item.patchBadge ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                  Update {item.patchBadge}
                </span>
              ) : undefined
            }
            rows={infoboxRows}
            cta={
              <Link
                to={`/atlas/shops/${item.shopSlug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-surface hover:border-[var(--accent-border)] text-sm font-semibold atlas-text hover:text-[var(--accent)] transition"
              >
                <Wrench className="w-4 h-4" strokeWidth={1.75} />
                <span>Lihat di {item.shopName}</span>
              </Link>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 5. VEHICLES (/atlas/vehicles/:slug)
  // =========================================================================
  if (category === 'vehicles') {
    const v = VEHICLE_ITEMS.find((x) => x.slug === slug);
    if (!v) return <NotFoundArticle category={category} slug={slug} />;

    const infoboxRows: InfoboxRow[] = [
      { label: 'Jenis', value: v.kind },
      { label: 'Harga', value: <span className="font-mono font-bold text-[var(--profit)]">{v.price}</span> },
      {
        label: 'Kapasitas Bagasi',
        value: <span className="font-mono">{v.slots > 0 ? `${v.slots} slot (${v.slots * 20} item)` : 'Disimpan di Tas'}</span>,
      },
      { label: 'Kecepatan', value: v.speedRating },
      {
        label: 'Pembayaran',
        value: (
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${paymentPillClass(v.payment)}`}>
            {v.payment}
          </span>
        ),
      },
      {
        label: 'Toko',
        value: (
          <Link to={`/atlas/shops/${v.shopSlug}`} className="text-[var(--accent)] hover:underline">
            {v.shopName}
          </Link>
        ),
      },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={v.name} />

        <header className="space-y-2.5">
          <span className="inline-block px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
            {v.kind}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {v.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {v.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Karakteristik &amp; Kegunaan</h2>
              <div className="space-y-3 text-[15px] atlas-text-2 leading-relaxed">
                {v.details.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <TipsBlock tips={v.tips} />
            <RelatedLinksBlock
              links={[
                { label: `Toko: ${v.shopName}`, to: `/atlas/shops/${v.shopSlug}` },
                { label: 'Semua Kendaraan', to: '/atlas/section/equipment#vehicles' },
                { label: 'Panduan: Cuaca Dinamis (v0.4.4)', to: '/atlas/guides/dynamic-weather-and-world' },
              ]}
            />
          </div>

          <StickyInfobox slug={v.slug} title={v.name} subtitle={v.kind} rows={infoboxRows} />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 6. WEAPONS (/atlas/weapons/:slug)
  // =========================================================================
  if (category === 'weapons') {
    const w = WEAPON_ITEMS.find((x) => x.slug === slug);
    if (!w) return <NotFoundArticle category={category} slug={slug} />;

    const infoboxRows: InfoboxRow[] = [
      { label: 'Jenis', value: w.kind },
      { label: 'Harga', value: <span className="font-mono font-bold text-[var(--profit)]">{w.price}</span> },
      { label: 'Unlock Rank', value: w.unlockRank },
      {
        label: 'Pembayaran',
        value: (
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${paymentPillClass(w.payment)}`}>
            {w.payment}
          </span>
        ),
      },
      {
        label: 'Vendor',
        value: (
          <Link to={`/atlas/shops/${w.shopSlug}`} className="text-[var(--accent)] hover:underline">
            {w.shopName}
          </Link>
        ),
      },
      ...Object.entries(w.stats).map(([k, v]) => ({
        label: k.replace(/([A-Z])/g, ' $1').trim(),
        value: v,
      })),
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={w.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
              Senjata · {w.kind}
            </span>
            {w.patchBadge && (
              <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-accent">
                {w.patchBadge}
              </span>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {w.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {w.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Detail Pertempuran</h2>
              <div className="space-y-3 text-[15px] atlas-text-2 leading-relaxed">
                {w.details.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <TipsBlock tips={w.tips} />
            <RelatedLinksBlock
              links={[
                { label: `Vendor: ${w.shopName}`, to: `/atlas/shops/${w.shopSlug}` },
                { label: 'Panduan: Cartel Warfare (The Benzies)', to: '/atlas/guides/cartel-warfare' },
                { label: 'Semua Senjata', to: '/atlas/section/equipment#weapons' },
              ]}
            />
          </div>

          <StickyInfobox
            slug={w.slug}
            title={w.name}
            subtitle={`Senjata ${w.kind}`}
            badge={
              w.patchBadge ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                  Update {w.patchBadge}
                </span>
              ) : undefined
            }
            rows={infoboxRows}
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 7. DISTRICTS (/atlas/districts/:slug)
  // =========================================================================
  if (category === 'districts') {
    const district = DISTRICTS.find((d) => d.slug === slug);
    if (!district) return <NotFoundArticle category={category} slug={slug} />;

    const vipCount = district.npcs.filter((n) => n.isVip).length;
    const nq = npcQuery.trim().toLowerCase();
    const visibleNpcs = district.npcs.filter((npc) => {
      if (npcVipOnly && !npc.isVip) return false;
      if (!nq) return true;
      return `${npc.name} ${npc.favorites.join(' ')} ${npc.hangout} ${npc.personality} ${npc.dealerNote}`
        .toLowerCase()
        .includes(nq);
    });

    const infoboxRows: InfoboxRow[] = [
      { label: 'Urutan Wilayah', value: <span className="font-mono">Distrik #{district.order}</span> },
      {
        label: 'Min. Kualitas',
        value: (
          <span
            className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${qualityPillClass(district.minQuality)}`}
          >
            {district.minQuality}
          </span>
        ),
      },
      {
        label: 'Ambang Cartel',
        value:
          district.cartelThreshold === null ? (
            <span className="text-[var(--profit)] font-semibold">Bebas Cartel</span>
          ) : (
            <span className="text-[var(--danger)] font-mono font-semibold">
              &lt; {district.cartelThreshold} Influence
            </span>
          ),
      },
      {
        label: 'Total Pelanggan',
        value: <span className="font-mono">{district.npcs.length} NPC ({vipCount} VIP)</span>,
      },
      {
        label: 'Dealer Distrik',
        value: (
          <Link to={`/atlas/dealers/${district.dealerSlug}`} className="text-[var(--accent)] hover:underline">
            {district.dealerName}
          </Link>
        ),
      },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={district.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
              Distrik #{district.order}
            </span>
            <span
              className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${qualityPillClass(district.minQuality)}`}
            >
              Min. {district.minQuality}
            </span>
            {district.cartelThreshold !== null && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-danger">
                <ShieldAlert className="w-3 h-3" strokeWidth={1.75} />
                <span>Cartel &lt; {district.cartelThreshold}</span>
              </span>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {district.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {district.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <div className="atlas-callout text-sm atlas-text-2 leading-relaxed">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-semibold mb-1">
                Atmosfer &amp; Kawasan
              </div>
              {district.atmosphere}
            </div>

            <TipsBlock title={`Strategi Distrik ${district.name}`} tips={district.strategyTips} />

            {/* Complete District NPC Directory */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                    Direktori NPC {district.name} ({district.npcs.length})
                  </h2>
                  <p className="text-xs sm:text-sm atlas-text-2 mt-0.5">
                    Klik efek favorit untuk membaca rantai mutasinya, atau tekan &ldquo;Racik di Solver&rdquo; untuk mencari resep otomatis.
                  </p>
                </div>
              </div>

              {/* Search + VIP Filter */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 atlas-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="text"
                    value={npcQuery}
                    onChange={(e) => setNpcQuery(e.target.value)}
                    placeholder={`Cari NPC di ${district.name} atau efek favorit...`}
                    className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-xl atlas-surface text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition"
                  />
                  {npcQuery && (
                    <button
                      type="button"
                      onClick={() => setNpcQuery('')}
                      aria-label="Hapus pencarian NPC"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md atlas-muted hover:text-[var(--text-primary)]"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setNpcVipOnly((v) => !v)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[42px] rounded-xl text-xs font-semibold transition border shrink-0 ${
                    npcVipOnly
                      ? 'atlas-pill-accent'
                      : 'atlas-surface border-[var(--border-hairline)] atlas-text-2 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${npcVipOnly ? 'fill-current' : ''}`} strokeWidth={1.75} />
                  <span>Hanya VIP ({vipCount})</span>
                </button>
              </div>

              {/* NPC Rows */}
              <div id="district-npcs" className="scroll-mt-24 space-y-2">
                <Paginated
                  items={visibleNpcs}
                  pageSize={10}
                  resetKey={`${district.slug}-${npcQuery}-${npcVipOnly}`}
                  itemLabel="NPC"
                  scrollToId="district-npcs"
                >
                  {(pageNpcs) => (
                    <div className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
                      {pageNpcs.map((npc) => (
                  <div key={npc.name} className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display text-base font-bold atlas-text">{npc.name}</h3>
                          {npc.isVip && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold atlas-pill-accent">
                              <Star className="w-3 h-3 fill-current" strokeWidth={1.75} />
                              <span>VIP</span>
                            </span>
                          )}
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${qualityPillClass(npc.minQuality)}`}
                          >
                            Min. {npc.minQuality}
                          </span>
                          <span className="font-mono text-xs font-semibold text-[var(--profit)] tabular-nums">
                            {npc.dailyBudget} / hari
                          </span>
                        </div>

                        {/* 3 Preferred Mix Effects */}
                        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                          <span className="text-[11px] font-mono atlas-muted mr-0.5">Favorit:</span>
                          {npc.favorites.map((fav) => {
                            const effObj = EFFECTS[fav];
                            return effObj ? (
                              <Link
                                key={fav}
                                to={`/atlas/effects/${effObj.slug}`}
                                className={`px-2 py-0.5 rounded text-xs font-medium hover:opacity-85 transition ${tierPillClass(effObj.tier)}`}
                              >
                                {effObj.name} (+{Math.round(effObj.mult * 100)}%)
                              </Link>
                            ) : (
                              <span key={fav} className="px-2 py-0.5 rounded text-xs atlas-subtle atlas-text-2">
                                {fav}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSolverPreset([...npc.favorites], `${npc.name} (${district.name})`);
                          navigate('/play/lab?tab=solver');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg atlas-pill-accent hover:opacity-90 text-xs font-semibold transition shrink-0"
                      >
                        <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Racik di Solver</span>
                      </button>
                    </div>

                    <div className="space-y-1 text-xs sm:text-sm atlas-text-2 leading-relaxed">
                      <p>{npc.personality}</p>
                      <p className="text-xs atlas-muted">
                        <span className="font-semibold atlas-text-2">Lokasi:</span> {npc.hangout}
                      </p>
                      <p className="text-xs">
                        <span className="font-semibold atlas-text">Catatan Dealer: </span>
                        <span className={npc.isVip ? 'text-[var(--accent)] font-medium' : 'atlas-text-2'}>
                          {npc.dealerNote}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}

                {visibleNpcs.length === 0 && (
                  <div className="p-8 text-center text-sm atlas-muted">
                    Tidak ada NPC yang cocok dengan filter saat ini.
                  </div>
                )}
                    </div>
                  )}
                </Paginated>
              </div>
            </section>
          </div>

          <StickyInfobox
            slug={district.slug}
            title={district.name}
            subtitle="Distrik Hyland Point"
            rows={infoboxRows}
            cta={
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider atlas-muted font-semibold">
                  Lokasi Penting
                </div>
                <div className="space-y-1.5">
                  {district.keyLocations.map((loc) => (
                    <Link
                      key={loc.to}
                      to={loc.to}
                      className="flex items-center justify-between gap-2 px-3 py-2 min-h-[38px] rounded-lg atlas-surface hover:border-[var(--accent-border)] text-xs font-medium atlas-text hover:text-[var(--accent)] transition"
                    >
                      <span className="truncate">{loc.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 atlas-muted shrink-0" strokeWidth={1.75} />
                    </Link>
                  ))}
                </div>
                <Link
                  to="/play/map"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition mt-2"
                >
                  <MapPin className="w-4 h-4" strokeWidth={1.75} />
                  <span>Buka di Peta PLAY</span>
                </Link>
              </div>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 8. PROPERTIES (/atlas/properties/:slug)
  // =========================================================================
  if (category === 'properties') {
    const prop = PROPERTIES.find((p) => p.slug === slug);
    if (!prop) return <NotFoundArticle category={category} slug={slug} />;

    const infoboxRows: InfoboxRow[] = [
      {
        label: 'Distrik',
        value: (
          <Link to={`/atlas/districts/${prop.districtSlug}`} className="text-[var(--accent)] hover:underline">
            {prop.districtName}
          </Link>
        ),
      },
      { label: 'Harga', value: <span className="font-mono font-bold text-[var(--profit)]">{prop.price}</span> },
      {
        label: 'Pembayaran',
        value: (
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${paymentPillClass(prop.payment)}`}>
            {prop.payment}
          </span>
        ),
      },
      { label: 'Unlock Rank', value: prop.unlockRank },
      { label: 'Max Karyawan', value: <span className="font-mono">{prop.maxStaff} staf</span> },
      { label: 'Loading Bays', value: <span className="font-mono">{prop.loadingBays} bay</span> },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={prop.name} />

        <header className="space-y-2.5">
          <span className="inline-block px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
            Properti · {prop.districtName}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {prop.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {prop.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Rekomendasi Setup Pabrik</h2>
              <ul className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
                {prop.recommendedSetup.map((item, idx) => (
                  <li key={item} className="p-4 flex items-start gap-3 text-sm atlas-text-2 leading-relaxed">
                    <span className="font-mono text-xs font-bold text-[var(--accent)] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <TipsBlock tips={prop.tips} />
            <RelatedLinksBlock
              links={[
                { label: `Distrik: ${prop.districtName}`, to: `/atlas/districts/${prop.districtSlug}` },
                { label: "Beli di: Ray's Real Estate", to: '/atlas/shops/rays-real-estate' },
                { label: 'Semua 7 Properti', to: '/atlas/section/world#properties' },
              ]}
            />
          </div>

          <StickyInfobox
            slug={prop.slug}
            title={prop.name}
            subtitle={`Properti · ${prop.districtName}`}
            rows={infoboxRows}
            cta={
              <button
                type="button"
                onClick={() => {
                  if (FACTORY_PROPERTY_IDS.has(prop.slug as FactoryPlan['propertyId'])) {
                    updateFactoryPlan({ propertyId: prop.slug as FactoryPlan['propertyId'] });
                  }
                  navigate('/play/ops');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <Wrench className="w-4 h-4" strokeWidth={1.75} />
                <span>Rencanakan di PLAY Ops</span>
              </button>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 9. BUSINESSES (/atlas/businesses/:slug)
  // =========================================================================
  if (category === 'businesses') {
    const biz = LAUNDERING_BUSINESSES.find((b) => b.slug === slug || b.id === slug);
    if (!biz) return <NotFoundArticle category={category} slug={slug} />;

    const totalDaily = LAUNDERING_BUSINESSES.reduce((s, b) => s + b.dailyLimit, 0);

    const infoboxRows: InfoboxRow[] = [
      {
        label: 'Distrik',
        value: (
          <Link to={`/atlas/districts/${biz.districtSlug}`} className="text-[var(--accent)] hover:underline">
            {biz.districtName}
          </Link>
        ),
      },
      {
        label: 'Harga Beli (Bank)',
        value: <span className="font-mono font-bold atlas-text">${biz.price.toLocaleString('en-US')}</span>,
      },
      {
        label: 'Limit Cuci / Hari',
        value: (
          <span className="font-mono font-bold text-[var(--profit)]">
            ${biz.dailyLimit.toLocaleString('en-US')} / 24j
          </span>
        ),
      },
      {
        label: 'Porsi Total (5 Bisnis)',
        value: <span className="font-mono">{Math.round((biz.dailyLimit / totalDaily) * 100)}% dari $30k</span>,
      },
      {
        label: 'Agen Penjual',
        value: (
          <Link to="/atlas/shops/rays-real-estate" className="text-[var(--accent)] hover:underline">
            Ray&apos;s Real Estate
          </Link>
        ),
      },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={biz.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-profit">
              Bisnis Pencucian Uang
            </span>
            {biz.patchBadge && (
              <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-accent">
                {biz.patchBadge}
              </span>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {biz.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {biz.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <TipsBlock tips={biz.tips} />

            {/* Comparison Table */}
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">
                Perbandingan 5 Bisnis Cuci Uang (Total $30.000/hari)
              </h2>

              {/* Mobile card list */}
              <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                {LAUNDERING_BUSINESSES.map((other) => {
                  const isSelf = other.slug === biz.slug;
                  return (
                    <div
                      key={other.slug}
                      className={`p-3.5 flex items-center justify-between gap-3 min-w-0 ${isSelf ? 'bg-[var(--accent-soft)]' : ''}`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Link
                            to={`/atlas/businesses/${other.slug}`}
                            className={`text-sm font-semibold ${isSelf ? 'text-[var(--accent)]' : 'atlas-text hover:text-[var(--accent)]'}`}
                          >
                            {other.name}
                          </Link>
                          {other.patchBadge && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                              {other.patchBadge}
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-xs atlas-text-2 tabular-nums mt-0.5">
                          Harga: ${other.price.toLocaleString('en-US')}
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-[var(--profit)] whitespace-nowrap tabular-nums shrink-0">
                        ${other.dailyLimit.toLocaleString('en-US')}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[440px]">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                        <th className="py-3 px-4 font-semibold">Bisnis</th>
                        <th className="py-3 px-4 font-semibold">Harga</th>
                        <th className="py-3 px-4 font-semibold text-right">Limit / Hari</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                      {LAUNDERING_BUSINESSES.map((other) => {
                        const isSelf = other.slug === biz.slug;
                        return (
                          <tr
                            key={other.slug}
                            className={isSelf ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--bg-subtle)] transition'}
                          >
                            <td className="py-3 px-4">
                              <Link
                                to={`/atlas/businesses/${other.slug}`}
                                className={`font-semibold ${isSelf ? 'text-[var(--accent)]' : 'atlas-text hover:text-[var(--accent)]'}`}
                              >
                                {other.name}
                              </Link>
                              {other.patchBadge && (
                                <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                                  {other.patchBadge}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 font-mono text-xs atlas-text-2 tabular-nums">
                              ${other.price.toLocaleString('en-US')}
                            </td>
                            <td className="py-3 px-4 text-right font-mono text-xs font-bold text-[var(--profit)] tabular-nums">
                              ${other.dailyLimit.toLocaleString('en-US')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <RelatedLinksBlock
              links={[
                { label: `Distrik: ${biz.districtName}`, to: `/atlas/districts/${biz.districtSlug}` },
                { label: "Agen: Ray's Real Estate", to: '/atlas/shops/rays-real-estate' },
                { label: 'Panduan: Ekonomi Cuci Uang & Casino', to: '/atlas/guides/casino-and-economy' },
              ]}
            />
          </div>

          <StickyInfobox
            slug={biz.slug}
            title={biz.name}
            subtitle="Laundering Business"
            badge={
              biz.patchBadge ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                  Baru di {biz.patchBadge}
                </span>
              ) : undefined
            }
            rows={infoboxRows}
            cta={
              <Link
                to="/play/daily"
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <Check className="w-4 h-4" strokeWidth={2} />
                <span>Pantau di PLAY Daily</span>
              </Link>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 10. SHOPS (/atlas/shops/:slug)
  // =========================================================================
  if (category === 'shops') {
    const shop = SHOPS.find((s) => s.slug === slug);
    if (!shop) return <NotFoundArticle category={category} slug={slug} />;

    const sq = shopQuery.trim().toLowerCase();
    const visibleInventory = shop.inventory.filter(
      (row) =>
        !sq ||
        `${row.itemName} ${row.category} ${row.price} ${row.unlockRank ?? ''} ${row.note ?? ''}`
          .toLowerCase()
          .includes(sq)
    );

    const infoboxRows: InfoboxRow[] = [
      {
        label: 'Distrik',
        value: (
          <Link to={`/atlas/districts/${shop.districtSlug}`} className="text-[var(--accent)] hover:underline">
            {shop.districtName}
          </Link>
        ),
      },
      { label: 'Jam Buka', value: <span className="font-mono text-xs">{shop.hours}</span> },
      {
        label: 'Pembayaran',
        value: (
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${paymentPillClass(shop.payment)}`}>
            {shop.payment}
          </span>
        ),
      },
      { label: 'Pemilik / Vendor', value: shop.owner },
      { label: 'Jumlah Katalog', value: <span className="font-mono">{shop.inventory.length} baris</span> },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={shop.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
              Toko · {shop.districtName}
            </span>
            <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${paymentPillClass(shop.payment)}`}>
              {shop.payment}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {shop.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {shop.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <div className="atlas-callout text-sm atlas-text-2 leading-relaxed">
              <span className="font-semibold atlas-text">Tips Belanja: </span>
              {shop.tip}
            </div>

            {/* Full Clickable Shop Inventory Table */}
            <section className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                  Katalog Barang ({visibleInventory.length})
                </h2>

                <div className="relative w-full sm:w-64">
                  <Search
                    className="w-3.5 h-3.5 atlas-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="text"
                    value={shopQuery}
                    onChange={(e) => setShopQuery(e.target.value)}
                    placeholder="Cari barang di toko ini..."
                    className="w-full min-h-[38px] pl-9 pr-8 py-1.5 rounded-lg atlas-surface text-xs sm:text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  {shopQuery && (
                    <button
                      type="button"
                      onClick={() => setShopQuery('')}
                      aria-label="Hapus pencarian barang"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 atlas-muted hover:text-[var(--text-primary)]"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                  )}
                </div>
              </div>

              <div id="shop-inventory" className="scroll-mt-24 space-y-2">
                <Paginated
                  items={visibleInventory}
                  pageSize={10}
                  resetKey={`${shop.slug}-${shopQuery}`}
                  itemLabel="item"
                  scrollToId="shop-inventory"
                >
                  {(pageInventory) => (
                    <>
              {/* Mobile card list */}
              <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                {pageInventory.map((row) => (
                  <div key={`${row.itemName}-${row.category}`} className="p-3.5 space-y-1.5 min-w-0">
                    <div className="flex items-start justify-between gap-3 min-w-0">
                      <div className="min-w-0">
                        {row.to ? (
                          <Link
                            to={row.to}
                            className="text-sm text-[var(--accent)] hover:underline inline-flex items-center gap-1 font-semibold break-words"
                          >
                            <span>{row.itemName}</span>
                            <ArrowRight className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                          </Link>
                        ) : (
                          <span className="text-sm font-medium atlas-text break-words">{row.itemName}</span>
                        )}
                        <div className="text-xs atlas-text-2 mt-0.5">{row.category}</div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[var(--profit)] whitespace-nowrap tabular-nums shrink-0">
                        {row.price}
                      </span>
                    </div>
                    {(row.unlockRank || row.note) && (
                      <div className="text-xs atlas-muted break-words">
                        {[row.unlockRank, row.note].filter(Boolean).join(' · ')}
                      </div>
                    )}
                  </div>
                ))}
                {visibleInventory.length === 0 && (
                  <div className="py-8 px-4 text-center text-sm atlas-muted">
                    Tidak ada item yang cocok dengan &ldquo;{shopQuery}&rdquo;.
                  </div>
                )}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[540px]">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                        <th className="py-3 px-4 font-semibold">Item</th>
                        <th className="py-3 px-4 font-semibold">Kategori</th>
                        <th className="py-3 px-4 font-semibold">Harga</th>
                        <th className="py-3 px-4 font-semibold">Unlock / Catatan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                      {pageInventory.map((row) => (
                        <tr key={`${row.itemName}-${row.category}`} className="hover:bg-[var(--bg-subtle)] transition">
                          <td className="py-3 px-4 font-medium">
                            {row.to ? (
                              <Link
                                to={row.to}
                                className="text-[var(--accent)] hover:underline inline-flex items-center gap-1 font-semibold"
                              >
                                <span>{row.itemName}</span>
                                <ArrowRight className="w-3 h-3" strokeWidth={1.75} />
                              </Link>
                            ) : (
                              <span className="atlas-text">{row.itemName}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-xs atlas-text-2">{row.category}</td>
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-[var(--profit)] whitespace-nowrap tabular-nums">
                            {row.price}
                          </td>
                          <td className="py-3 px-4 text-xs atlas-muted">
                            {[row.unlockRank, row.note].filter(Boolean).join(' · ') || '—'}
                          </td>
                        </tr>
                      ))}
                      {visibleInventory.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-8 text-center text-sm atlas-muted">
                            Tidak ada item yang cocok dengan &ldquo;{shopQuery}&rdquo;.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
                    </>
                  )}
                </Paginated>
              </div>
            </section>

            <RelatedLinksBlock
              links={[
                { label: `Distrik: ${shop.districtName}`, to: `/atlas/districts/${shop.districtSlug}` },
                { label: 'Semua 10 Toko', to: '/atlas/section/world#shops' },
              ]}
            />
          </div>

          <StickyInfobox slug={shop.slug} title={shop.name} subtitle={`Toko · ${shop.hours}`} rows={infoboxRows} />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 11. SUPPLIERS (/atlas/suppliers/:slug)
  // =========================================================================
  if (category === 'suppliers') {
    const sup = SUPPLIERS.find((s) => s.slug === slug || s.id === slug);
    if (!sup) return <NotFoundArticle category={category} slug={slug} />;

    const suppliedProducts = BASE_PRODUCTS.filter((p) => p.supplierSlug === sup.slug);

    const infoboxRows: InfoboxRow[] = [
      { label: 'Spesialisasi', value: sup.specialty },
      { label: 'Dead Drop', value: sup.deadDropLocation },
      { label: 'Syarat Unlock', value: sup.unlockCondition },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={sup.name} />

        <header className="space-y-2.5">
          <span className="inline-block px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-accent">
            Supplier Dead Drop
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {sup.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {sup.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Daftar Harga Pasokan</h2>

              {/* Mobile card list */}
              <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                {sup.supplies.map((row) => (
                  <div key={row.name} className="p-3.5 space-y-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 min-w-0">
                      <span className="text-sm font-semibold atlas-text break-words">{row.name}</span>
                      <span className="font-mono text-xs font-bold text-[var(--profit)] whitespace-nowrap shrink-0">
                        {row.price}
                      </span>
                    </div>
                    {row.note && (
                      <p className="text-xs atlas-text-2 break-words">{row.note}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[440px]">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                        <th className="py-3 px-4 font-semibold">Item Pasokan</th>
                        <th className="py-3 px-4 font-semibold">Harga</th>
                        <th className="py-3 px-4 font-semibold">Catatan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                      {sup.supplies.map((row) => (
                        <tr key={row.name} className="hover:bg-[var(--bg-subtle)] transition">
                          <td className="py-3 px-4 font-semibold atlas-text">{row.name}</td>
                          <td className="py-3 px-4 font-mono text-xs font-bold text-[var(--profit)] whitespace-nowrap">
                            {row.price}
                          </td>
                          <td className="py-3 px-4 text-xs sm:text-sm atlas-text-2">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <TipsBlock tips={sup.tips} />
            <RelatedLinksBlock
              links={[
                ...suppliedProducts.map((p) => ({
                  label: `Produk: ${p.name}`,
                  to: `/atlas/products/${p.slug}`,
                })),
                { label: 'Semua 4 Suppliers', to: '/atlas/section/people' },
              ]}
            />
          </div>

          <StickyInfobox slug={sup.slug} title={sup.name} subtitle="Supplier Bahan Baku" rows={infoboxRows} />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 12. DEALERS (/atlas/dealers/:slug)
  // =========================================================================
  if (category === 'dealers') {
    const dl = DEALERS.find((d) => d.slug === slug || d.id === slug);
    if (!dl) return <NotFoundArticle category={category} slug={slug} />;

    const district = DISTRICTS.find((d) => d.slug === dl.districtSlug);
    const npcLookup = new Map(district?.npcs.map((n) => [n.name, n]) || []);

    const infoboxRows: InfoboxRow[] = [
      {
        label: 'Distrik',
        value: (
          <Link to={`/atlas/districts/${dl.districtSlug}`} className="text-[var(--accent)] hover:underline">
            {dl.districtName}
          </Link>
        ),
      },
      { label: 'Biaya Rekrut', value: <span className="font-mono font-bold text-[var(--profit)]">{dl.unlockCost}</span> },
      { label: 'Markas', value: dl.baseLocation },
      { label: 'Komisi Dealer', value: <span className="font-mono">{dl.cutPercent}% dari penjualan</span> },
      { label: 'Slot Pelanggan', value: <span className="font-mono">Maks. 8 pelanggan</span> },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={dl.name} />

        <header className="space-y-2.5">
          <span className="inline-block px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
            Dealer Wilayah · {dl.districtName}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {dl.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {dl.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            {/* VIPs to Keep */}
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text flex items-center gap-2">
                <Star className="w-4 h-4 text-[var(--accent)] fill-[var(--accent)]" strokeWidth={1.75} />
                <span>VIP Wajib Disimpan Pribadi (Jangan Assign)</span>
              </h2>
              <div className="space-y-2.5">
                {dl.keepAsVip.map((vip) => (
                  <div key={vip.name} className="atlas-callout text-sm atlas-text-2 leading-relaxed">
                    <div className="font-display font-bold atlas-text">{vip.name}</div>
                    <p className="mt-0.5">{vip.reason}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 8 Recommended Customers */}
            <section className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold atlas-text">
                  8 Pelanggan Rekomendasi untuk {dl.name}
                </h2>
                <span className="text-xs font-mono atlas-muted">
                  {dl.recommendedCustomers.length} slot
                </span>
              </div>

              <div className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
                {dl.recommendedCustomers.map((custName, idx) => {
                  const info = npcLookup.get(custName);
                  return (
                    <div key={custName} className="px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs atlas-muted tabular-nums">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold atlas-text">{custName}</div>
                          {info && (
                            <div className="text-xs atlas-muted">
                              Suka: {info.favorites.join(', ')}
                            </div>
                          )}
                        </div>
                      </div>
                      {info && (
                        <span className="font-mono text-xs text-[var(--profit)] tabular-nums">
                          {info.dailyBudget}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <TipsBlock tips={dl.tips} />
            <RelatedLinksBlock
              links={[
                { label: `Direktori NPC ${dl.districtName}`, to: `/atlas/districts/${dl.districtSlug}` },
                { label: 'Alat: Brick Press ($0 Kemasan)', to: '/atlas/equipment/brick-press' },
                { label: 'Semua 6 Dealer', to: '/atlas/section/people#dealers' },
              ]}
            />
          </div>

          <StickyInfobox
            slug={dl.slug}
            title={dl.name}
            subtitle={`Dealer · ${dl.districtName}`}
            rows={infoboxRows}
            cta={
              <Link
                to="/play/daily"
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <Check className="w-4 h-4" strokeWidth={2} />
                <span>Pantau Restock di PLAY Daily</span>
              </Link>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 13. EMPLOYEES (/atlas/employees/:slug)
  // =========================================================================
  if (category === 'employees') {
    const emp = EMPLOYEES.find((e) => e.slug === slug);
    if (!emp) return <NotFoundArticle category={category} slug={slug} />;

    const infoboxRows: InfoboxRow[] = [
      { label: 'Biaya Rekrut', value: <span className="font-mono font-bold atlas-text">{emp.hireCost}</span> },
      { label: 'Gaji Harian', value: <span className="font-mono font-bold text-[var(--accent)]">{emp.dailyWage}</span> },
      { label: 'Kapasitas', value: emp.capacity },
      {
        label: 'Perekrut',
        value: (
          <Link to="/atlas/shops/oscars-warehouse" className="text-[var(--accent)] hover:underline">
            {emp.recruiter}
          </Link>
        ),
      },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={emp.name} />

        <header className="space-y-2.5">
          <span className="inline-block px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-subtle atlas-text-2">
            Karyawan Pabrik
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {emp.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {emp.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Tugas &amp; Alur Kerja</h2>
              <ul className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
                {emp.tasks.map((task, idx) => (
                  <li key={task} className="p-4 flex items-start gap-3 text-sm atlas-text-2 leading-relaxed">
                    <span className="font-mono text-xs font-bold text-[var(--accent)] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </section>

            <TipsBlock tips={emp.tips} />
            <RelatedLinksBlock
              links={[
                { label: 'Alat: Management Clipboard', to: '/atlas/equipment/management-clipboard' },
                { label: "Lokasi Rekrut: Oscar's Warehouse", to: '/atlas/shops/oscars-warehouse' },
                { label: 'Semua 4 Tipe Karyawan', to: '/atlas/section/people#employees' },
              ]}
            />
          </div>

          <StickyInfobox
            slug={emp.slug}
            title={emp.name}
            subtitle="Otomatisasi Pabrik"
            rows={infoboxRows}
            cta={
              <Link
                to="/play/ops"
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <Wrench className="w-4 h-4" strokeWidth={1.75} />
                <span>Simulasi Staf di PLAY Ops</span>
              </Link>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 14. SPECIAL CUSTOMERS (/atlas/special-customers/:slug)
  // =========================================================================
  if (category === 'special-customers') {
    const group = SPECIAL_CUSTOMER_GROUPS.find((g) => g.slug === slug || g.id === slug);
    if (!group) return <NotFoundArticle category={category} slug={slug} />;

    const otherGroups = SPECIAL_CUSTOMER_GROUPS.filter((g) => g.slug !== group.slug);

    const handleCopyCmd = () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(group.consoleCommand).catch(() => {});
      }
      setCopiedCmd(true);
      showToast('Console command disalin', 'info');
      setTimeout(() => setCopiedCmd(false), 1800);
    };

    const infoboxRows: InfoboxRow[] = [
      { label: 'Pemimpin Grup', value: group.leader },
      { label: 'Lokasi Pertemuan', value: group.meetingSpot },
      {
        label: 'Volume Borongan',
        value: <span className="font-mono font-bold text-[var(--profit)]">{group.bulkVolume}</span>,
      },
      {
        label: 'Console Command',
        value: (
          <div className="flex items-center justify-end gap-1.5">
            <code className="font-mono text-[11px] px-1.5 py-0.5 rounded atlas-subtle atlas-text break-all">
              {group.consoleCommand}
            </code>
            <button
              type="button"
              onClick={handleCopyCmd}
              aria-label="Salin console command"
              className="p-1.5 rounded-md atlas-subtle hover:border-[var(--accent-border)] atlas-text-2 hover:text-[var(--accent)] transition shrink-0"
            >
              {copiedCmd ? <Check className="w-3.5 h-3.5 text-[var(--profit)]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        ),
      },
    ];

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={group.name} />

        <header className="space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-accent">
              Special Customer Group · v0.4.7
            </span>
            <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-profit">
              {group.bulkVolume}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {group.name}
          </h1>
          <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed max-w-3xl">
            {group.summary}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            {/* Preferred Products & Effects */}
            <section className="atlas-surface rounded-xl p-5 space-y-3">
              <h2 className="font-display text-lg font-bold atlas-text">Produk &amp; Efek Pilihan</h2>
              <div className="flex flex-wrap gap-2">
                {group.preferredProducts.map((prod) => (
                  <span
                    key={prod}
                    className="px-3 py-1 rounded-lg atlas-pill-accent text-xs font-semibold"
                  >
                    {prod}
                  </span>
                ))}
              </div>
              <p className="text-sm atlas-text-2 leading-relaxed">{group.preferredEffectsNote}</p>
            </section>

            {/* Strategy */}
            <TipsBlock title="Strategi Pengiriman & Profit" tips={group.strategy} />

            {/* Console Testing Note */}
            <div className="atlas-surface rounded-xl p-4 flex items-start gap-3">
              <Terminal className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div className="text-xs sm:text-sm atlas-text-2 leading-relaxed">
                Ingin menguji pengiriman borongan di save sandbox? Lihat{' '}
                <Link to="/atlas/guides/console-commands-reference" className="text-[var(--accent)] hover:underline font-medium">
                  Referensi Console Commands
                </Link>{' '}
                dan gunakan perintah <code className="font-mono atlas-text">{group.consoleCommand}</code>.
              </div>
            </div>

            <RelatedLinksBlock
              links={[
                ...otherGroups.map((g) => ({
                  label: `Grup Lain: ${g.name}`,
                  to: `/atlas/special-customers/${g.slug}`,
                })),
                { label: 'Alat: Brick Press (20 unit/Brick)', to: '/atlas/equipment/brick-press' },
                { label: 'Kendaraan: Veeper Van (16 Slot)', to: '/atlas/vehicles/veeper' },
              ]}
            />
          </div>

          <StickyInfobox
            slug={group.slug}
            title={group.name}
            subtitle="Pesanan Borongan v0.4.7"
            badge={
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                Update v0.4.7
              </span>
            }
            rows={infoboxRows}
            cta={
              <Link
                to="/play/daily"
                className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
              >
                <Check className="w-4 h-4" strokeWidth={2} />
                <span>Cek di PLAY Daily</span>
              </Link>
            }
          />
        </div>
      </article>
    );
  }

  // =========================================================================
  // 15. GUIDES (/atlas/guides/:slug)
  // =========================================================================
  if (category === 'guides') {
    const guide = GUIDES.find((g) => g.slug === slug);
    if (!guide) return <NotFoundArticle category={category} slug={slug} />;

    return (
      <article className="max-w-5xl space-y-6">
        <ArticleBreadcrumb section={sectionInfo} title={guide.title} />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_15rem] gap-10 items-start">
          <div className="min-w-0 max-w-3xl space-y-8">
            <header className="space-y-3 pb-6 border-b border-[var(--border-hairline)]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-accent">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono atlas-muted">
                  <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{guide.readMinutes} menit baca</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold atlas-text tracking-tight leading-tight">
                {guide.title}
              </h1>

              <p className="text-[15px] sm:text-base atlas-text-2 leading-relaxed">
                {guide.summary}
              </p>
            </header>

            {/* TL;DR Callout Box */}
            <section className="atlas-callout space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
                <Bookmark className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Ringkasan Cepat (TL;DR)</span>
              </div>
              <ul className="space-y-1.5 text-sm atlas-text leading-relaxed">
                {guide.tldr.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </section>

            {/* Structured Guide Sections */}
            <div className="space-y-8">
              {guide.sections.map((sec, idx) => (
                <section
                  key={sec.heading}
                  id={`guide-sec-${idx}`}
                  className="scroll-mt-24 space-y-3.5"
                >
                  <h2 className="font-display text-xl font-bold atlas-text tracking-tight">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs && (
                    <div className="space-y-3 text-[15px] atlas-text-2 leading-[1.72]">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="px-4 py-3 text-sm sm:text-[15px] atlas-text-2 leading-relaxed"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <RelatedLinksBlock links={guide.relatedLinks} />
          </div>

          {/* Desktop Editorial Table of Contents */}
          <aside className="hidden lg:block sticky top-20 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-wider atlas-muted font-semibold">
              Daftar Isi
            </div>
            <nav aria-label="Daftar Isi Panduan" className="space-y-1 border-l border-[var(--border-hairline)] pl-3">
              {guide.sections.map((sec, idx) => (
                <a
                  key={sec.heading}
                  href={`#guide-sec-${idx}`}
                  className="block py-1 text-xs atlas-text-2 hover:text-[var(--accent)] transition leading-snug"
                >
                  {sec.heading}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-[var(--border-hairline)]">
              <Link
                to="/atlas/section/guides"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Semua Panduan</span>
              </Link>
            </div>
          </aside>
        </div>
      </article>
    );
  }

  return <NotFoundArticle category={category} slug={slug} />;
}
