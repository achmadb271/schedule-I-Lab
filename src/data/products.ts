import type { BaseProduct, ProductCategory } from '../types';

export interface CategoryMeta {
  label: string;
  shortLabel: string;
  dotClass: string;
  pillClass: string;
  accentColor: string;
}

export const CATEGORY_META: Record<ProductCategory, CategoryMeta> = {
  Weed: {
    label: 'Ganja / Weed',
    shortLabel: 'Weed',
    dotClass: 'bg-emerald-500',
    pillClass: 'atlas-pill-profit',
    accentColor: '#10b981',
  },
  Meth: {
    label: 'Kristal / Meth',
    shortLabel: 'Meth',
    dotClass: 'bg-sky-500',
    pillClass: 'atlas-pill-info',
    accentColor: '#0ea5e9',
  },
  Shrooms: {
    label: 'Jamur / Shrooms',
    shortLabel: 'Shrooms',
    dotClass: 'bg-violet-500',
    pillClass: 'atlas-pill-purple',
    accentColor: '#8b5cf6',
  },
  Cocaine: {
    label: 'Kokain / Cocaine',
    shortLabel: 'Cocaine',
    dotClass: 'bg-amber-500',
    pillClass: 'atlas-pill-accent',
    accentColor: '#f59e0b',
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
    batchFormula: 'Biji $30 + Tanah $10 = $40 / 8 bud',
    pgrCost: 5.83,
    pgrFormula: '($30 + $10 + $30 PGR) / 12 bud',
    addictiveness: 'Rendah (20%)',
    unlockRank: 'Street Rat I',
    supplierSlug: 'albert-hoover',
    summary:
      'Varietas weed pertama di awal permainan bersama Uncle Nelson. Modal biji paling murah dan memiliki efek bawaan Calming (+10%) yang mudah dimutasi menjadi Sneaky, Slippery, Anti-Gravity, atau Glowing.',
    how: 'Tanam OG Kush Seed ($30) dengan Soil ($10) di Pot + Grow Light, siram rutin lalu panen 8 bud (atau 12–16 bud dengan PGR).',
    pipeline: [
      {
        step: 1,
        title: 'Pesan Biji dari Albert Hoover',
        detail: 'Buka aplikasi pesan di HP dan order OG Kush Seed ($30/biji) ke Dead Drop Albert di Northtown.',
        station: 'Dead Drop Albert Hoover',
      },
      {
        step: 2,
        title: 'Siapkan Pot, Tanah, dan Lampu',
        detail: 'Isi Plastic Pot atau Moisture-Preserving Pot dengan Soil, tanam biji, lalu siram secara berkala sampai matang.',
        station: 'Pot + Grow Light',
      },
      {
        step: 3,
        title: 'Panen & Opsional Jemur',
        detail: 'Pangkas 8 bud matang per tanaman. Jika mengejar kualitas Premium/Heavenly, jemur dulu di Drying Rack.',
        station: 'Drying Rack (Opsional)',
      },
      {
        step: 4,
        title: 'Racik & Kemas untuk Pelanggan',
        detail: 'Campurkan dengan bahan Gas-Mart di Mixing Station, lalu bungkus ke Baggie, Jar, atau cetak Brick untuk Dealer.',
        station: 'Mixing & Packaging Station',
      },
    ],
    tips: [
      'OG Kush paling ideal untuk belajar rantai mutasi Calming -> Anti-Gravity (Mouth Wash) atau Calming -> Glowing (Mega Bean).',
      'Begitu Green Crack terbuka, segera alihkan lahan utama ke Green Crack untuk kecanduan 3x lebih tinggi.',
      'Jika memakai PGR untuk kuantitas, wajib tambahkan Fertilizer atau jemur di Drying Rack agar kualitas tidak jatuh ke Poor.',
    ],
    relatedLinks: [
      { label: 'Supplier: Albert Hoover', to: '/atlas/suppliers/albert-hoover' },
      { label: 'Efek Bawaan: Calming', to: '/atlas/effects/calming' },
      { label: 'Alat: Moisture-Preserving Pot', to: '/atlas/equipment/moisture-pot' },
      { label: 'Distrik: Northtown', to: '/atlas/districts/northtown' },
    ],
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
    batchFormula: 'Biji $35 + Tanah $10 = $45 / 8 bud',
    pgrCost: 6.25,
    pgrFormula: '($35 + $10 + $30 PGR) / 12 bud',
    addictiveness: 'Sedang (35%)',
    unlockRank: 'Street Rat III',
    supplierSlug: 'albert-hoover',
    summary:
      'Strain weed kedua dengan efek bawaan Refreshing (+14%). Keunggulan utamanya terletak pada reaksi langsung Refreshing + Iodine -> Thought-Provoking (+44%) yang bisa diteruskan menjadi Electrifying.',
    how: 'Tanam Sour Diesel Seed ($35) + Soil ($10) di Pot + Grow Light.',
    pipeline: [
      {
        step: 1,
        title: 'Order Sour Diesel Seed',
        detail: 'Beli biji Sour Diesel ($35) dari Albert Hoover setelah mencapai Street Rat III.',
        station: 'Dead Drop Albert Hoover',
      },
      {
        step: 2,
        title: 'Budidaya di Pot + Lampu LED',
        detail: 'Gunakan Moisture-Preserving Pot atau Air Pot agar pertumbuhan lebih cepat dan tidak boros air.',
        station: 'Pot + LED / Full-Spectrum Light',
      },
      {
        step: 3,
        title: 'Mutasi Jalur Iodine / Addy',
        detail: 'Campurkan dengan Iodine untuk mengubah Refreshing langsung menjadi Thought-Provoking (+44%).',
        station: 'Mixing Station',
      },
      {
        step: 4,
        title: 'Kemasan Jar atau Brick',
        detail: 'Kemas per 5 unit di Jar untuk pelanggan langsung atau per 20 unit di Brick Press untuk Benji & Molly.',
        station: 'Packaging Station / Brick Press',
      },
    ],
    tips: [
      'Bagus sebagai produk transisi jika pelanggan Northtown atau Westville sedang meminta efek Refreshing atau Thought-Provoking.',
      'Untuk produksi massal yang simpel, Green Crack biasanya lebih unggul karena tingkat adiksi 60%.',
    ],
    relatedLinks: [
      { label: 'Supplier: Albert Hoover', to: '/atlas/suppliers/albert-hoover' },
      { label: 'Efek Bawaan: Refreshing', to: '/atlas/effects/refreshing' },
      { label: 'Bahan Kunci: Iodine', to: '/atlas/ingredients/iodine' },
    ],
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
    batchFormula: 'Biji $40 + Tanah $10 = $50 / 8 bud',
    pgrCost: 6.67,
    pgrFormula: '($40 + $10 + $30 PGR) / 12 bud',
    addictiveness: 'Tinggi (60%)',
    unlockRank: 'Street Rat V',
    supplierSlug: 'albert-hoover',
    summary:
      'Raja Weed Early hingga Mid Game! Memiliki tingkat kecanduan tertinggi di kelas weed (60%) serta efek bawaan Energizing (+22%) yang langsung berubah menjadi Cyclopean (+56%) hanya dengan satu Mega Bean.',
    how: 'Tanam Green Crack Seed ($40) + Soil ($10) di Pot + Grow Light, lalu kombinasikan dengan Viagor dan Mega Bean.',
    pipeline: [
      {
        step: 1,
        title: 'Beli Green Crack Seed',
        detail: 'Order Green Crack Seed ($40) dari Albert Hoover begitu rank Street Rat V tercapai.',
        station: 'Dead Drop Albert Hoover',
      },
      {
        step: 2,
        title: 'Setup Otomatis di Sweatshop / Bungalow',
        detail: 'Pasang 6–8 Air Pot + Full-Spectrum Light + Big Sprinkler dan tugaskan 1 Botanist.',
        station: 'Air Pot + Big Sprinkler',
      },
      {
        step: 3,
        title: 'Racik Kombo 2 Bahan Viagor -> Mega Bean',
        detail: 'Viagor memberi Tropic Thunder (+46%), lalu Mega Bean memutasi Energizing -> Cyclopean (+56%) sekaligus menambah Foggy (+36%).',
        station: 'Mixing Station Mk1 / Mk2',
      },
      {
        step: 4,
        title: 'Cetak Brick untuk Dealer',
        detail: 'Fokus satu jenis produk saja di awal agar slot inventori Benji dan Molly tidak penuh oleh banyak varian.',
        station: 'Packaging Station / Brick Press',
      },
    ],
    tips: [
      'Kombo 2 bahan Viagor -> Mega Bean sangat mudah dibuat manual maupun otomatis dan langsung mendongkrak harga jual hampir 2.4x lipat.',
      'Adiksi 60% membuat pelanggan Northtown dan Westville memesan ulang setiap hari tanpa perlu sering diberi sampel gratis.',
      'Jangan jual 4 strain weed sekaligus; konsentrasikan seluruh pot di Sweatshop hanya untuk Green Crack.',
    ],
    relatedLinks: [
      { label: 'Bahan: Viagor', to: '/atlas/ingredients/viagor' },
      { label: 'Bahan: Mega Bean', to: '/atlas/ingredients/mega-bean' },
      { label: 'Efek: Cyclopean', to: '/atlas/effects/cyclopean' },
      { label: 'Properti: Sweatshop', to: '/atlas/properties/sweatshop' },
    ],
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
    batchFormula: 'Biji $45 + Tanah $10 = $55 / 8 bud',
    pgrCost: 7.08,
    pgrFormula: '($45 + $10 + $30 PGR) / 12 bud',
    addictiveness: 'Sedang (40%)',
    unlockRank: 'Hoodlum II',
    supplierSlug: 'albert-hoover',
    summary:
      'Strain weed dengan pengali efek bawaan tertinggi (Sedating +26%) dan merupakan bahan utama racikan utilitas paling legendaris di Schedule I: "Ninja Parkour" (Athletic + Anti-Gravity + Sneaky).',
    how: 'Tanam Granddaddy Purple Seed ($45) + Soil ($10) di Pot + Grow Light.',
    pipeline: [
      {
        step: 1,
        title: 'Buka & Beli Biji Granddaddy Purple',
        detail: 'Pesan dari Albert Hoover seharga $45 per biji setelah mencapai Hoodlum II.',
        station: 'Dead Drop Albert Hoover',
      },
      {
        step: 2,
        title: 'Budidaya Standar atau Batch Pribadi',
        detail: 'Cukup sisihkan 1–2 pot khusus Granddaddy Purple jika pabrik utama sudah fokus Meth/Cocaine.',
        station: 'Pot + Grow Light',
      },
      {
        step: 3,
        title: 'Racik "Ninja Parkour" (2 Bahan)',
        detail: 'Campurkan Energy Drink (Sedating -> Munchies + Athletic), lalu Paracetamol (Munchies -> Anti-Gravity + Sneaky).',
        station: 'Mixing Station',
      },
      {
        step: 4,
        title: 'Simpan di Hotbar Pribadi',
        detail: 'Konsumsi sebelum jam malam (Curfew) untuk melompati atap, menghindari razia polisi, dan menyelesaikan transaksi Late Night dengan aman.',
        station: 'Inventori Pemain',
      },
    ],
    tips: [
      'Racikan Ninja Parkour (Energy Drink -> Paracetamol) wajib selalu ada di kantong saat melintasi pos polisi atau kabur dari ambush Cartel Benzies.',
      'Efek Sedating bawaan juga disukai oleh beberapa pelanggan Downtown dan Suburbia.',
    ],
    relatedLinks: [
      { label: 'Efek: Sedating', to: '/atlas/effects/sedating' },
      { label: 'Efek: Anti-Gravity', to: '/atlas/effects/anti-gravity' },
      { label: 'Bahan: Energy Drink', to: '/atlas/ingredients/energy-drink' },
      { label: 'Panduan: Polisi & Curfew', to: '/atlas/guides/police-curfew-survival' },
    ],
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
    batchFormula: 'Acid $40 + Phosphorus $40 + Pseudo $80 = $160 / 10 unit',
    addictiveness: 'Sangat Tinggi (85%)',
    unlockRank: 'Hoodlum I (via Westville & Shirley Watts)',
    supplierSlug: 'shirley-watts',
    summary:
      'Tulang punggung ekonomi Mid-Game hingga Late-Game! Harga dasar $70 (2x lipat weed), adiksi 85%, tanpa efek bawaan yang mengganggu rantai mutasi, serta menghasilkan 10 unit per batch di Chemistry Station dan Lab Oven.',
    how: 'Masak Pseudo + Acid + Phosphorus di Chemistry Station menjadi Liquid Meth, lalu panggang di Lab Oven menjadi 10 Crystal Meth.',
    pipeline: [
      {
        step: 1,
        title: 'Buka Supplier Shirley Watts',
        detail: 'Bangun hubungan ramah dengan pelanggan Westville (seperti Meg Cooley / Jerry Montero) hingga Shirley Watts mengirim pesan kontak.',
        station: 'Dead Drop Shirley Watts',
      },
      {
        step: 2,
        title: 'Beli Acid, Phosphorus, & Pseudo',
        detail: 'Beli Acid ($40) dan Phosphorus ($40) di Oscar\'s Warehouse, lalu order Pseudo ($60 Low / $80 Standard / $110 High) dari Shirley Watts.',
        station: 'Oscar\'s Warehouse & Dead Drop',
      },
      {
        step: 3,
        title: 'Masak Liquid Meth',
        detail: 'Masukkan 1 Pseudo + 1 Acid + 1 Phosphorus ke Chemistry Station. Rekrut Chemist agar langkah memasak berjalan otomatis.',
        station: 'Chemistry Station',
      },
      {
        step: 4,
        title: 'Panggang di Lab Oven',
        detail: 'Pindahkan Liquid Meth ke Lab Oven untuk memanggangnya menjadi 10 unit Crystal Meth siap racik.',
        station: 'Lab Oven',
      },
      {
        step: 5,
        title: 'Otomatisasi Mixing & Brick Press',
        detail: 'Jalankan resep 2 bahan (Cuke -> Mega Bean) di Bungalow atau jalur 8 bahan ($340) di Barn menggunakan Chemist + Handler.',
        station: 'Mixing Station Mk2 + Brick Press',
      },
    ],
    tips: [
      'Kualitas Crystal Meth ditentukan langsung oleh kualitas Pseudo yang dibeli dari Shirley (Low = Poor, Standard = Standard, High = Premium).',
      'Resep 2 bahan paling efisien di Bungalow adalah Cuke -> Mega Bean (urutan wajib!), menghasilkan Cyclopean (+56%) dan Foggy (+36%).',
      'Untuk produksi di Barn, jalur 8 bahan Meth mencapai harga saran $340 per unit sebelum markup HP & bonus Curfew.',
    ],
    relatedLinks: [
      { label: 'Supplier: Shirley Watts', to: '/atlas/suppliers/shirley-watts' },
      { label: 'Alat: Chemistry Station', to: '/atlas/equipment/chemistry-station' },
      { label: 'Alat: Lab Oven', to: '/atlas/equipment/lab-oven' },
      { label: 'Properti: Bungalow', to: '/atlas/properties/bungalow' },
    ],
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
    batchFormula: 'Spore $50 + Substrate $20 = $70 / 10 unit',
    addictiveness: 'Sedang (45%)',
    unlockRank: 'Mid-Game (via Fungal Phil, Shrooms Update v0.4.x)',
    supplierSlug: 'fungal-phil',
    summary:
      'Komoditas psikedelik dengan modal produksi super rendah ($7/unit) dan harga dasar $60! Efek bawaan Euphoric (+18%) menjadikannya satu-satunya produk dasar yang bisa langsung dimutasi menjadi Zombifying (+58%) hanya dengan 1 Battery.',
    how: 'Suntikkan Spore Syringe ke Grain Bag di Mushroom Spawn Station -> tanam ke Mushroom Bed + Substrate dalam ruangan dingin (AC Unit) -> semprot rutin -> panen.',
    pipeline: [
      {
        step: 1,
        title: 'Buka Supplier Fungal Phil',
        detail: 'Tingkatkan relasi dengan pelanggan Downtown (Kevin Oakley / Elizabeth Homley) untuk membuka kontak Fungal Phil yang drop box-nya tersembunyi di belakang Central Gas Station dekat kanal.',
        station: 'Dead Drop Fungal Phil',
      },
      {
        step: 2,
        title: 'Inokulasi Grain Bag',
        detail: 'Gunakan Mushroom Spawn Station untuk menyuntikkan Spore Syringe ($50) ke dalam Grain Bag agar menjadi Shroom Spawn.',
        station: 'Mushroom Spawn Station',
      },
      {
        step: 3,
        title: 'Siapkan Suhu Ruangan & Mushroom Bed',
        detail: 'Pasang AC Unit (cek Thermal Heatmap agar suhu berada di bawah 15°C), isi Mushroom Bed dengan Mushroom Substrate ($20), lalu tanam Shroom Spawn.',
        station: 'Mushroom Bed + AC Unit',
      },
      {
        step: 4,
        title: 'Semprot Kelembapan & Panen',
        detail: 'Gunakan Spray Bottle secara berkala atau tugaskan Botanist agar kelembapan terjaga hingga 10 unit Shrooms siap dipanen.',
        station: 'Spray Bottle / Botanist',
      },
      {
        step: 5,
        title: 'Mutasi Cepat Zombifying / Shrinking',
        detail: 'Tambahkan Battery untuk langsung memicu Zombifying (+58%), atau gunakan jalur Iodine -> Mega Bean -> Energy Drink untuk efek termahal Shrinking (+60%)!',
        station: 'Mixing Station Mk2',
      },
    ],
    tips: [
      'Selalu nyalakan mode Thermal Heatmap saat menata AC Unit—suhu di atas 15°C akan menghambat pertumbuhan Shrooms secara drastis.',
      'Resep 2 bahan Battery -> Horse Semen langsung menghasilkan Zombifying (+58%) + Long Faced (+52%) + Bright-Eyed (+40%) dengan modal bahan hanya $17!',
      'Shrooms sangat dicari oleh Special Customer Group "Hippies" (Amethyst Pidley) di update v0.4.7 dalam jumlah borongan.',
    ],
    relatedLinks: [
      { label: 'Supplier: Fungal Phil', to: '/atlas/suppliers/fungal-phil' },
      { label: 'Panduan Lengkap Budidaya Shrooms', to: '/atlas/guides/shrooms-cultivation' },
      { label: 'Alat: Mushroom Bed', to: '/atlas/equipment/mushroom-bed' },
      { label: 'Special Group: Hippies', to: '/atlas/special-customers/hippies' },
    ],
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
    batchFormula: 'Coca Seed $150 + Tanah $10 + Gasoline $5 = $165 / 10 unit',
    addictiveness: 'Maksimal (95%)',
    unlockRank: 'Enforcer I (via Docks & Salvador Moreno)',
    supplierSlug: 'salvador-moreno',
    summary:
      'Produk Endgame dengan harga dasar tertinggi ($150) dan tingkat adiksi maksimal (95%). Melalui jalur 8 Mixing Station otomatis ("Cocaine God Mix"), harga sarannya menembus $735 per unit sebelum markup HP dan bonus Curfew!',
    how: 'Tanam Coca Seed -> panen 20 Coca Leaf -> olah dengan 1 Gasoline di Cauldron menjadi 10 Cocaine Base -> panggang di Lab Oven.',
    pipeline: [
      {
        step: 1,
        title: 'Buka Supplier Salvador Moreno',
        detail: 'Buka distrik Docks (turunkan pengaruh Cartel Benzies <300) lalu dekati pelanggan Docks (Mac Cooper / Javier Perez) agar Salvador mengirim kontak.',
        station: 'Dead Drop Salvador Moreno',
      },
      {
        step: 2,
        title: 'Kebun Coca Skala Pabrik',
        detail: 'Tanam Coca Seed ($150) menggunakan Air Pot + Full-Spectrum Light + Extra Long-Life Soil + Big Sprinkler. Tambahkan Fertilizer/Drying Rack untuk kualitas Heavenly.',
        station: 'Air Pot + Drying Rack',
      },
      {
        step: 3,
        title: 'Ekstraksi di Cauldron',
        detail: 'Masukkan 20 Coca Leaf + 1 Gasoline ($5) ke Cauldron ($3.000) untuk menghasilkan 10 Cocaine Base.',
        station: 'Cauldron',
      },
      {
        step: 4,
        title: 'Pemanggangan di Lab Oven',
        detail: 'Chemist memindahkan Cocaine Base ke Lab Oven untuk membentuk 10 unit Cocaine murni.',
        station: 'Lab Oven',
      },
      {
        step: 5,
        title: 'Jalur God Mix 8 Bahan',
        detail: 'Hubungkan 8 Mixing Station Mk2 (Motor Oil -> Cuke -> Paracetamol -> Gasoline -> Cuke -> Battery -> Horse Semen -> Mega Bean) menuju Brick Press untuk suplai VIP Uptown & Special Customers.',
        station: '8x Mixing Station Mk2 + Brick Press',
      },
    ],
    tips: [
      'Kualitas daun Coca diwariskan sampai menjadi Cocaine akhir—jemur daun di Drying Rack hingga Heavenly sebelum dimasukkan ke Cauldron!',
      'Docks Warehouse ($50.000) dan Hyland Manor ($250.000) adalah properti terbaik karena punya kapasitas 12 karyawan dan 2–3 loading bay.',
      'Jual Cocaine God Mix langsung ke VIP Uptown (Tobias Wentworth, Michael Boog, Pearl Moore) pada jam 4:00 AM untuk profit ribuan dolar per transaksi.',
    ],
    relatedLinks: [
      { label: 'Supplier: Salvador Moreno', to: '/atlas/suppliers/salvador-moreno' },
      { label: 'Alat: Cauldron', to: '/atlas/equipment/cauldron' },
      { label: 'Properti: Docks Warehouse', to: '/atlas/properties/docks-warehouse' },
      { label: 'Properti: Hyland Manor', to: '/atlas/properties/hyland-manor' },
    ],
  },
];

export function getBaseProduct(id: string): BaseProduct {
  return BASE_PRODUCTS.find((p) => p.id === id || p.slug === id) || BASE_PRODUCTS[0];
}
