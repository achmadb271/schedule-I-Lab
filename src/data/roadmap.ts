import type { RoadmapPhase } from '../types';

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'p1',
    title: 'Fase 1: Hari 1–3 (RV, Motel & Northtown)',
    badge: 'Start',
    tasks: [
      { id: 't1', text: 'Kumpulkan sampah awal & tukarkan di mesin Cash-for-Trash untuk modal cepat.' },
      { id: 't2', text: 'Beli Moisture-Preserving Pot / Plastic Pot secepatnya (tinggalkan Grow Tent).' },
      { id: 't3', text: 'Fokus tanam Green Crack saja agar inventori & slot dealer rapi.' },
      { id: 't4', text: 'Buka Dealer pertama: Benji Coleman ($500) di Motel Kamar 2.' },
      { id: 't5', text: 'Beli Golden Skateboard ($1.500) di Shred Shack untuk mobilitas ngebut.' },
    ],
  },
  {
    id: 'p2',
    title: 'Fase 2: Early Game (Sweatshop & Westville)',
    badge: 'Early',
    tasks: [
      { id: 't6', text: 'Sewa Sweatshop di atas restoran China ($800) + pasang Packaging Mk2.' },
      { id: 't7', text: 'Mulai racik Green Crack 2 bahan: Viagor → Mega Bean.' },
      { id: 't8', text: 'Assign 8 pelanggan Northtown ke Benji (simpan Jessi & Geraldine buat sendiri).' },
      { id: 't9', text: 'Tekan pengaruh Cartel Benzies di Westville < 300 (grafiti + buka customer + KO dealer musuh).' },
      { id: 't10', text: "Jual alat lama (Grow Tent / Halogen) di Mick's Pawn Shop." },
    ],
  },
  {
    id: 'p3',
    title: 'Fase 3: Mid Game (Bungalow, Meth & Shrooms)',
    badge: 'Mid',
    tasks: [
      { id: 't11', text: 'Beli Laundromat ($4.000) + Bungalow ($6.000) dengan Loading Bay Delivery.' },
      { id: 't12', text: 'Buka supplier Shirley Watts & mulai produksi Meth (Cuke → Mega Bean).' },
      { id: 't13', text: 'Tekan pengaruh Benzies di Downtown < 300, lalu akrabkan diri dengan Kevin/Elizabeth untuk buka Fungal Phil (Shrooms).' },
      { id: 't14', text: 'Setup ruangan ber-AC untuk Shrooms + racik instan dengan 1 Battery (Zombifying +58%).' },
      { id: 't15', text: 'Buka Molly Presley (Westville) & Brad Crosby (Downtown), rekrut Chemist + Handler.' },
    ],
  },
  {
    id: 'p4',
    title: 'Fase 4: Late Game (Barn, Otomatisasi & Brick)',
    badge: 'Late',
    tasks: [
      { id: 't16', text: 'Beli properti Barn ($25.000 — 10 karyawan, 2 Loading Bay).' },
      { id: 't17', text: 'Beli Post Office ($10.000) & Car Wash ($20.000) untuk cuci uang $12k/hari.' },
      { id: 't18', text: 'Beli Brick Press ($800) agar semua Dealer disuplai Brick ($0 biaya plastik!).' },
      { id: 't19', text: 'Buka Jane Lucero (Docks) & Wei Long (Suburbia) dan sapu bersih influence Benzies.' },
      { id: 't20', text: 'Upgrade resep Meth ke jalur 4–8 bahan otomatis menggunakan Chemist.' },
    ],
  },
  {
    id: 'p5',
    title: 'Fase 5: Endgame (Warehouse, Cocaine & Hyland Manor)',
    badge: 'Kingpin',
    tasks: [
      { id: 't21', text: 'Beli Docks Warehouse ($50.000 — 12 karyawan) sebagai pabrik utama Cocaine.' },
      { id: 't22', text: 'Beli Taco Ticklers ($50.000) untuk total cuci uang maksimal $20.000/hari.' },
      { id: 't23', text: 'Buka Salvador Moreno (biji Coca) & Leo Rivers (Dealer Uptown).' },
      { id: 't24', text: 'Bangun jalur 8 Mixing Station otomatis untuk Cocaine God Mix ($735+).' },
      { id: 't25', text: 'Beli Hyland Manor ($250.000 — 3 Loading Bay) & layani VIP Uptown pas jam 4:00 AM (+20% Curfew)!' },
    ],
  },
];

export const LAUNDERING_BUSINESSES = [
  { id: 'laundromat', name: 'Laundromat', icon: '🧺', price: 4000, dailyLimit: 2000, district: 'Northtown' },
  { id: 'post-office', name: 'Post Office', icon: '✉️', price: 10000, dailyLimit: 4000, district: 'Downtown' },
  { id: 'car-wash', name: 'Car Wash', icon: '🚗', price: 20000, dailyLimit: 6000, district: 'Westville' },
  { id: 'taco-ticklers', name: 'Taco Ticklers', icon: '🌮', price: 50000, dailyLimit: 8000, district: 'Downtown' },
] as const;

export const SUPPLIERS = [
  { id: 'albert', name: 'Albert Hoover', item: 'Biji Weed (OG Kush, Green Crack, GDP)', tip: 'Lunasi utang di Dead Drop cepat biar buka Direct Meeting.' },
  { id: 'shirley', name: 'Shirley Watts', item: 'Pseudo (Bahan Dasar Meth)', tip: 'Pesan High-Quality Pseudo setelah loyalitas penuh untuk kualitas Premium.' },
  { id: 'phil', name: 'Fungal Phil', item: 'Spore Syringe & Media Shrooms', tip: 'Buka lewat Kevin/Elizabeth di Downtown; Dead Drop di belakang Central Gas Station dekat kanal.' },
  { id: 'salvador', name: 'Salvador Moreno', item: 'Coca Seed (Endgame Cocaine)', tip: 'Beli borongan via Direct Meeting agar pabrik Barn/Warehouse/Manor tidak putus stok.' },
] as const;

export const FACTORY_PROPERTIES = [
  { id: 'sweatshop', name: 'Sweatshop', maxStaff: 1, loadingBays: 0, price: '$800', desc: 'Cocok untuk 1 Botanist & 4–6 pot Green Crack.' },
  { id: 'stash-and-dash', name: 'Stash & Dash', maxStaff: 1, loadingBays: 0, price: '$4.000', desc: 'Unit gudang strategis untuk stok ekstra atau lab mini Shrooms.' },
  { id: 'bungalow', name: 'Bungalow', maxStaff: 5, loadingBays: 1, price: '$6.000', desc: 'Pabrik Mid-Game: 1 Loading Bay Delivery, pas buat 5 staf.' },
  { id: 'barn', name: 'Barn', maxStaff: 10, loadingBays: 2, price: '$25.000', desc: 'Gudang 2 lantai luas untuk 10 staf + 2 Loading Bay.' },
  { id: 'docks-warehouse', name: 'Docks Warehouse', maxStaff: 12, loadingBays: 2, price: '$50.000', desc: 'Pabrik Endgame: 12 staf & 2 Loading Bay untuk Cocaine God Mix.' },
  { id: 'hyland-manor', name: 'Hyland Manor', maxStaff: 12, loadingBays: 3, price: '$250.000', desc: 'Markas Kingpin termegah: 12 staf & 3 Loading Bay tanpa antre!' },
] as const;

export const PRO_TIPS = [
  { icon: '⏳', title: '1. Beku Waktu 4:00 AM', color: 'border-purple-500/35 text-purple-300', desc: 'Waktu berhenti total di jam 4:00 AM sampai kamu tidur. Manfaatkan untuk mixing, panen, & antar pesanan Late Night santai.' },
  { icon: '🌙', title: '2. Curfew Bonus (+20%)', color: 'border-emerald-500/35 text-emerald-400', desc: 'Jadwalkan semua transaksi manual ke slot Late Night agar selalu dapat bonus uang +20% gratis di luar harga jual HP.' },
  { icon: '🏴‍☠️', title: '3. Sergap Dealer Cartel', color: 'border-rose-500/35 text-rose-300', desc: 'Intai dealer Benzies saat smoke break! KO (-100) + Kill (-100) = -200 influence sekaligus bisa pickpocket Cocaine lebih awal.' },
  { icon: '💰', title: '4. Rumus Markup 1.4x–1.6x', color: 'border-amber-500/35 text-amber-300', desc: 'Produk kecanduan tinggi (Green Crack, Meth, Cocaine) bisa dipasang 1.4x–1.6x harga saran di aplikasi Products.' },
  { icon: '🛹', title: '5. Golden Skateboard', color: 'border-cyan-500/35 text-cyan-300', desc: 'Beli Golden Skateboard ($1.500) di Shred Shack secepatnya. Lebih lincah dari mobil & mudah kabur dari checkpoint polisi.' },
  { icon: '📋', title: '6. Rename Rak & 6 Tong Cleaner', color: 'border-slate-600 text-slate-100', desc: 'Gunakan Management Clipboard untuk menamai rak/stasiun biar nggak bingung, dan assign hingga 6 tong sampah ke 1 Cleaner.' },
];
