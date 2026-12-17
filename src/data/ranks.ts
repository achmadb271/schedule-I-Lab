import type { RankTier } from '../types';

export const RANK_TIERS: RankTier[] = [
  {
    id: 'street-rat',
    order: 1,
    name: 'Street Rat',
    tiers: 'I – V',
    xpRange: '0 – 1.000 XP',
    spendMultiplier: '1.0× – 1.4×',
    badgeColor: 'bg-slate-500/20 text-slate-300 border-slate-500/40',
    unlocks: [
      'Akses awal Northtown & Motel Room',
      'Bahan Gas-Mart dasar: Cuke, Banana, Paracetamol, Donut, Viagor',
      'Dan\'s Hardware: Plastic Pot, Halogen Light, Soil, Baggie, Packaging Mk1',
      'Dealer pertama: Benji Coleman ($500)',
    ],
  },
  {
    id: 'hoodlum',
    order: 2,
    name: 'Hoodlum',
    tiers: 'I – V',
    xpRange: '1.000 – 3.500 XP',
    spendMultiplier: '1.5× – 2.1×',
    badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    unlocks: [
      'Buka wilayah Westville & Bungalow ($6.000) / Stash & Dash ($4.000)',
      'Bahan Gas-Mart: Mouth Wash, Flu Medicine, Gasoline, Energy Drink',
      'Oscar\'s Warehouse (Pasar Gelap 6 PM – 6 AM) & Rekrut Karyawan (Manny)',
      'Senjata jarak dekat (Baseball Bat, Machete) & Mixing Station Mk1',
    ],
  },
  {
    id: 'peddler',
    order: 3,
    name: 'Peddler',
    tiers: 'I – V',
    xpRange: '3.500 – 8.000 XP',
    spendMultiplier: '2.2× – 3.2×',
    badgeColor: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
    unlocks: [
      'Produksi Meth: Chemistry Station, Lab Oven, Supplier Shirley Watts',
      'Bahan Gas-Mart: Motor Oil, Mega Bean, Chili',
      'Packaging Station Mk2, Jar (Toples), Moisture Pot, LED Grow Light',
      'Buka wilayah Downtown (tekan pengaruh Cartel Benzies < 300)',
    ],
  },
  {
    id: 'hustler',
    order: 4,
    name: 'Hustler',
    tiers: 'I – V',
    xpRange: '8.000 – 16.000 XP',
    spendMultiplier: '3.4× – 4.5×',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
    unlocks: [
      'Pipeline Shrooms: Supplier Fungal Phil, Mushroom Bed, Spawn Station, AC Unit',
      'Bahan Gas-Mart: Battery, Iodine',
      'Mixing Station Mk2 (kapasitas 20, jauh lebih cepat) & Drying Rack',
      'Senjata api awal: M1911 & Revolver di Stan\'s / Pasar Gelap',
    ],
  },
  {
    id: 'bagman',
    order: 5,
    name: 'Bagman',
    tiers: 'I – V',
    xpRange: '16.000 – 30.000 XP',
    spendMultiplier: '4.8× – 5.8×',
    badgeColor: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
    unlocks: [
      'Brick Press ($800 — cetak 20 unit = $0 biaya plastik untuk Dealer!)',
      'Bahan Gas-Mart: Addy',
      'Air Pot, Full-Spectrum Grow Light, Extra Long-Life Soil',
      'Buka wilayah Docks & Properti Barn ($25.000)',
    ],
  },
  {
    id: 'enforcer',
    order: 6,
    name: 'Enforcer',
    tiers: 'I – V',
    xpRange: '30.000 – 52.000 XP',
    spendMultiplier: '6.0× – 7.0×',
    badgeColor: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/35',
    unlocks: [
      'Bahan Gas-Mart termahal: Horse Semen ($9)',
      'Produksi Cocaine: Cauldron ($3.000) & Supplier Salvador Moreno',
      'Buka wilayah Suburbia & Dealer Wei Long ($4.000)',
      'Shotgun & perlengkapan bertahan hidup lawan Ambush Cartel',
    ],
  },
  {
    id: 'shot-caller',
    order: 7,
    name: 'Shot Caller / Block Boss',
    tiers: 'I – V',
    xpRange: '52.000 – 95.000 XP',
    spendMultiplier: '7.2× – 8.4×',
    badgeColor: 'bg-orange-500/15 text-orange-300 border-orange-500/35',
    unlocks: [
      'Docks Warehouse ($50.000 — 12 Karyawan, 2 Loading Bay)',
      'Bisnis cuci uang terbesar: Taco Ticklers ($50.000 → total $20k/hari)',
      'Buka wilayah elit Uptown & Dealer Leo Rivers ($5.000)',
    ],
  },
  {
    id: 'underlord',
    order: 8,
    name: 'Underlord / Baron',
    tiers: 'I – V',
    xpRange: '95.000 – 160.000 XP',
    spendMultiplier: '8.6× – 9.5×',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    unlocks: [
      'Hyland Manor ($250.000 — 12 Karyawan, 3 Loading Bay, properti termegah!)',
      'Budget harian VIP Uptown menembus $2.000–$3.500+ per transaksi',
      'Otomatisasi penuh jalur 8 Mixing Station Cocaine God Mix',
    ],
  },
  {
    id: 'kingpin',
    order: 9,
    name: 'Kingpin',
    tiers: 'I – ∞',
    xpRange: '160.000+ XP',
    spendMultiplier: '10.0× (Maksimal)',
    badgeColor: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/60',
    unlocks: [
      'Semua item, bahan, properti, kendaraan, & wilayah 100% terbuka',
      'Pengali belanja mingguan pelanggan mencapai batas maksimal 10×',
      'Level Kingpin berlanjut tanpa batas (Kingpin II, III, IV...)',
    ],
  },
];

export function getRankOrder(rankId: string): number {
  return RANK_TIERS.find((r) => r.id === rankId)?.order ?? 9;
}

export function isRankUnlocked(currentRankId: string, requiredRankId: string): boolean {
  return getRankOrder(currentRankId) >= getRankOrder(requiredRankId);
}
