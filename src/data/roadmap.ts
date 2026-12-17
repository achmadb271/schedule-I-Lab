import type { RoadmapPhase } from '../types';

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'p1',
    title: 'Fase 1: Hari 1–3 (RV & Motel)',
    badge: 'Start',
    tasks: [
      { id: 't1', text: 'Kumpulkan sampah awal & tukarkan di mesin Cash-for-Trash untuk modal cepat.' },
      { id: 't2', text: 'Beli Moisture-Preserving Pot / Air Pot secepatnya (tinggalkan Grow Tent).' },
      { id: 't3', text: 'Fokus tanam Green Crack saja agar inventori & slot dealer rapi.' },
      { id: 't4', text: 'Buka Dealer pertama: Benji Coleman ($500) di Motel Kamar 2.' },
      { id: 't5', text: 'Beli Golden Skateboard ($1.500) di Shred Shack untuk mobilitas ngebut.' },
    ],
  },
  {
    id: 'p2',
    title: 'Fase 2: Early Game (Sweatshop & Northtown)',
    badge: 'Early',
    tasks: [
      { id: 't6', text: 'Sewa Sweatshop di atas restoran China ($800).' },
      { id: 't7', text: 'Pasang Packaging Station Mk2 agar proses bungkus berkali-kali lebih cepat.' },
      { id: 't8', text: 'Mulai racik Green Crack 2 bahan: Viagor → Mega Bean.' },
      { id: 't9', text: 'Assign 8 pelanggan Northtown ke Benji (simpan Jessi & Geraldine buat sendiri).' },
      { id: 't10', text: "Jual alat lama (Grow Tent / Halogen) di Mick's Pawn Shop." },
    ],
  },
  {
    id: 'p3',
    title: 'Fase 3: Mid Game (Bungalow, Meth & Cuci Uang)',
    badge: 'Mid',
    tasks: [
      { id: 't11', text: 'Beli bisnis cuci uang pertama: Laundromat ($4.000).' },
      { id: 't12', text: 'Beli properti Bungalow ($6.000) berkapasitas 5 karyawan.' },
      { id: 't13', text: 'Buka supplier Shirley Watts & mulai produksi Meth.' },
      { id: 't14', text: 'Racik Meth 2–3 bahan (Cuke → Mega Bean atau Paracetamol → Cuke → Banana).' },
      { id: 't15', text: 'Buka Molly Presley (Westville) & Brad Crosby (Downtown), rekrut Chemist + Handler.' },
    ],
  },
  {
    id: 'p4',
    title: 'Fase 4: Late Game (Barn, Otomatisasi & Brick)',
    badge: 'Late',
    tasks: [
      { id: 't16', text: 'Beli properti Barn ($25.000) dengan kapasitas 10 karyawan.' },
      { id: 't17', text: 'Beli Post Office ($10.000) & Car Wash ($20.000) untuk cuci uang $12k/hari.' },
      { id: 't18', text: 'Beli Brick Press ($800) agar semua Dealer disuplai Brick ($0 biaya kemasan!).' },
      { id: 't19', text: 'Buka Jane Lucero (Docks) & Wei Long (Suburbia) dan bagi kontak pelanggannya.' },
      { id: 't20', text: 'Upgrade resep Meth ke jalur 4–8 bahan otomatis menggunakan Chemist.' },
    ],
  },
  {
    id: 'p5',
    title: 'Fase 5: Endgame (Docks Warehouse & Cocaine)',
    badge: 'Endgame',
    tasks: [
      { id: 't21', text: 'Beli Docks Warehouse ($50.000) sebagai pabrik utama terbesar.' },
      { id: 't22', text: 'Beli Taco Ticklers ($50.000) untuk total cuci uang $20.000/hari.' },
      { id: 't23', text: 'Buka Salvador Moreno (biji Coca) & Leo Rivers (Dealer Uptown).' },
      { id: 't24', text: 'Bangun jalur 8 Mixing Station otomatis untuk Cocaine God Mix (~$735+).' },
      { id: 't25', text: 'Layani VIP Uptown di jam Late Night (4:00 AM) dengan harga 1.5x + Curfew Bonus!' },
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
  { id: 'salvador', name: 'Salvador Moreno', item: 'Coca Seed (Endgame Cocaine)', tip: 'Beli borongan via Direct Meeting agar pabrik Barn/Warehouse tidak putus stok.' },
] as const;

export const FACTORY_PROPERTIES = [
  { id: 'sweatshop', name: 'Sweatshop', maxStaff: 1, loadingBays: 0, price: '$800', desc: 'Cocok untuk 1 Botanist/Handler & 4–6 pot Green Crack.' },
  { id: 'bungalow', name: 'Bungalow', maxStaff: 5, loadingBays: 1, price: '$6.000', desc: 'Pabrik Mid-Game: 1 Loading Bay, pas buat 5 staf (Meth/Weed).' },
  { id: 'barn', name: 'Barn', maxStaff: 10, loadingBays: 1, price: '$25.000', desc: 'Gudang 2 lantai luas untuk 10 staf + jalur 8 Mixing Station.' },
  { id: 'docks-warehouse', name: 'Docks Warehouse', maxStaff: 10, loadingBays: 2, price: '$50.000', desc: 'Pabrik Endgame dengan 2 Loading Bay untuk jalur Cocaine God Mix.' },
] as const;

export const PRO_TIPS = [
  { icon: '⏳', title: '1. Beku Waktu 4:00 AM', color: 'border-purple-500/35 text-purple-300', desc: 'Waktu berhenti total di jam 4:00 AM sampai kamu tidur. Manfaatkan untuk mixing, panen, & antar pesanan Late Night santai.' },
  { icon: '🌙', title: '2. Curfew Bonus (+20%)', color: 'border-emerald-500/35 text-emerald-400', desc: 'Jadwalkan semua transaksi manual ke slot Late Night agar selalu dapat bonus uang +20% gratis di luar harga jual HP.' },
  { icon: '💰', title: '3. Rumus Markup 1.4x–1.6x', color: 'border-amber-500/35 text-amber-300', desc: 'Produk kecanduan tinggi (Green Crack, Meth, Cocaine) bisa dipasang 1.4x–1.6x harga saran di aplikasi Products.' },
  { icon: '🛹', title: '4. Golden Skateboard', color: 'border-cyan-500/35 text-cyan-300', desc: 'Beli Golden Skateboard ($1.500) di Shred Shack secepatnya. Lebih lincah dari mobil & mudah kabur dari polisi.' },
  { icon: '♻️', title: '5. Jual Bekas di Pawn Shop', color: 'border-slate-700 text-slate-100', desc: "Jual Grow Tent & lampu Halogen lama ke Mick's Pawn Shop, lalu tawar sedikit lebih tinggi tanpa bikin bar emosinya penuh." },
  { icon: '📦', title: '6. Buka Direct Meeting', color: 'border-slate-700 text-slate-100', desc: 'Rajin lunasi utang di Stash supplier agar cepat buka Direct Meeting—bisa beli bahan masif tatap muka tanpa antre dead drop.' },
];
