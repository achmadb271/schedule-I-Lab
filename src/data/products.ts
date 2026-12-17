import type { BaseProduct, ProductCategory } from '../types';

export const CATEGORY_STYLES: Record<
  ProductCategory,
  {
    badge: string;
    active: string;
    text: string;
    accentBg: string;
    border: string;
    icon: string;
  }
> = {
  Weed: {
    badge: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    active: 'border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500/40',
    text: 'text-emerald-400',
    accentBg: 'bg-emerald-500',
    border: 'border-emerald-500/40',
    icon: '🌿',
  },
  Meth: {
    badge: 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30',
    active: 'border-cyan-500 bg-cyan-500/15 ring-1 ring-cyan-500/40',
    text: 'text-cyan-400',
    accentBg: 'bg-cyan-500',
    border: 'border-cyan-500/40',
    icon: '💎',
  },
  Shrooms: {
    badge: 'bg-purple-500/15 text-purple-400 border border-purple-500/30',
    active: 'border-purple-500 bg-purple-500/15 ring-1 ring-purple-500/40',
    text: 'text-purple-400',
    accentBg: 'bg-purple-500',
    border: 'border-purple-500/40',
    icon: '🍄',
  },
  Cocaine: {
    badge: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
    active: 'border-amber-500 bg-amber-500/15 ring-1 ring-amber-500/40',
    text: 'text-amber-400',
    accentBg: 'bg-amber-500',
    border: 'border-amber-500/40',
    icon: '❄️',
  },
};

export const BASE_PRODUCTS: BaseProduct[] = [
  {
    id: 'og-kush',
    slug: 'og-kush',
    name: 'OG Kush',
    category: 'Weed',
    basePrice: 35,
    initialEffect: 'Calming',
    defaultProdCost: 5,
    batchSize: 8,
    batchFormula: 'Biji $30 + Tanah $10 = $40 ÷ 8 bud',
    pgrCost: 5.83,
    pgrFormula: '($30+$10+$30 PGR) ÷ 12 bud',
    addictiveness: 'Rendah (20%)',
    how: 'Tanam OG Kush Seed ($30) + Soil ($10) di Pot + Grow Light.',
    desc: 'Varietas weed pertama di awal game. Mudah dirawat dan cocok untuk belajar dasar mixing.',
  },
  {
    id: 'sour-diesel',
    slug: 'sour-diesel',
    name: 'Sour Diesel',
    category: 'Weed',
    basePrice: 35,
    initialEffect: 'Refreshing',
    defaultProdCost: 5.63,
    batchSize: 8,
    batchFormula: 'Biji $35 + Tanah $10 = $45 ÷ 8 bud',
    pgrCost: 6.25,
    pgrFormula: '($35+$10+$30 PGR) ÷ 12 bud',
    addictiveness: 'Sedang (35%)',
    how: 'Tanam Sour Diesel Seed ($35) + Soil ($10) di Pot + Grow Light.',
    desc: 'Efek bawaan Refreshing (+14%) sedikit lebih mahal dari OG Kush dan mudah dimutasi dengan Iodine.',
  },
  {
    id: 'green-crack',
    slug: 'green-crack',
    name: 'Green Crack',
    category: 'Weed',
    basePrice: 35,
    initialEffect: 'Energizing',
    defaultProdCost: 6.25,
    batchSize: 8,
    batchFormula: 'Biji $40 + Tanah $10 = $50 ÷ 8 bud',
    pgrCost: 6.67,
    pgrFormula: '($40+$10+$30 PGR) ÷ 12 bud',
    addictiveness: 'Tinggi (60%)',
    how: 'Tanam Green Crack Seed ($40) + Soil ($10) di Pot + Grow Light.',
    desc: 'Raja Weed Early Game! Tingkat kecanduan paling tinggi di kelas weed dan efek bawaan Energizing (+22%).',
  },
  {
    id: 'granddaddy-purple',
    slug: 'granddaddy-purple',
    name: 'Granddaddy Purple',
    category: 'Weed',
    basePrice: 35,
    initialEffect: 'Sedating',
    defaultProdCost: 6.88,
    batchSize: 8,
    batchFormula: 'Biji $45 + Tanah $10 = $55 ÷ 8 bud',
    pgrCost: 7.08,
    pgrFormula: '($45+$10+$30 PGR) ÷ 12 bud',
    addictiveness: 'Sedang (40%)',
    how: 'Tanam Granddaddy Purple Seed ($45) + Soil ($10) di Pot + Grow Light.',
    desc: 'Efek bawaan Sedating (+26%) tertinggi di kelas Weed. Cocok untuk racikan Ninja Parkour.',
  },
  {
    id: 'meth',
    slug: 'meth',
    name: 'Meth',
    category: 'Meth',
    basePrice: 70,
    initialEffect: null,
    defaultProdCost: 16,
    batchSize: 10,
    batchFormula: 'Acid $40 + Phos $40 + Pseudo $80 = $160 ÷ 10',
    addictiveness: 'Sangat Tinggi (85%)',
    how: 'Masak Pseudo + Acid + Phosphorus di Chemistry Station → panggang di Lab Oven.',
    desc: 'Produk Mid-Game paling menguntungkan. Harga dasar $70 membuat racikan 2 bahan saja langsung tembus $130+.',
  },
  {
    id: 'shrooms',
    slug: 'shrooms',
    name: 'Shrooms',
    category: 'Shrooms',
    basePrice: 60,
    initialEffect: 'Euphoric',
    defaultProdCost: 7,
    batchSize: 10,
    batchFormula: 'Spore $50 + Substrate $20 = $70 ÷ 10',
    addictiveness: 'Sedang (45%)',
    how: 'Tanam Spore di Mushroom Bed + Substrate dalam ruangan sejuk & semprot rutin.',
    desc: 'Produk unik dengan efek bawaan Euphoric (+18%) yang bisa langsung dimutasi dengan Battery menjadi Zombifying (+58%).',
  },
  {
    id: 'cocaine',
    slug: 'cocaine',
    name: 'Cocaine',
    category: 'Cocaine',
    basePrice: 150,
    initialEffect: null,
    defaultProdCost: 16.5,
    batchSize: 10,
    batchFormula: 'Coca Seed $150 + Tanah $10 + Gas $5 = $165 ÷ 10',
    addictiveness: 'Maksimal (95%)',
    how: 'Panen Coca Leaf → masak + Gasoline di Cauldron → panggang di Lab Oven.',
    desc: 'Produk Endgame dengan harga dasar $150. Dengan God Mix 8 bahan, harga sarannya mencapai $735 sebelum markup!',
  },
];

export function getBaseProduct(id: string): BaseProduct {
  return BASE_PRODUCTS.find((p) => p.id === id) || BASE_PRODUCTS[0];
}
