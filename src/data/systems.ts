import type {
  GuideArticle,
  PatchRelease,
  RankTier,
  Recipe,
  RoadmapPhase,
} from '../types';

export const RANK_TIERS: RankTier[] = [
  {
    id: 'street-rat',
    order: 1,
    name: 'Street Rat',
    tiers: 'I – V',
    xpRange: '0 – 1.800 XP',
    spendMultiplier: '1.0x',
    unlocks: [
      'OG Kush, Sour Diesel, & Green Crack Seed (Albert Hoover)',
      'Bahan awal: Cuke, Banana, Paracetamol, Donut',
      'Properti: Motel Room ($75) & Sweatshop ($800)',
      'Mixing Station Mk1, Packaging Station Mk1, LED Grow Light',
    ],
  },
  {
    id: 'hoodlum',
    order: 2,
    name: 'Hoodlum',
    tiers: 'I – V',
    xpRange: '1.800 – 5.500 XP',
    spendMultiplier: '1.15x',
    unlocks: [
      'Granddaddy Purple Seed & Akses Distrik Westville',
      'Bahan: Viagor, Mouth Wash, Flu Medicine, Gasoline',
      "Akses Pasar Gelap Oscar's Warehouse (6 PM – 6 AM)",
      'Properti: Stash & Dash ($4k) & Bungalow ($6k), Chemistry Station & Lab Oven',
    ],
  },
  {
    id: 'peddler',
    order: 3,
    name: 'Peddler',
    tiers: 'I – V',
    xpRange: '5.500 – 12.000 XP',
    spendMultiplier: '1.3x',
    unlocks: [
      'Akses Distrik Downtown & Supplier Shrooms (Fungal Phil)',
      'Bahan: Energy Drink, Motor Oil, Mega Bean, Chili, Battery',
      'Mixing Station Mk2 ($2.000), Drying Rack, Extra Long-Life Soil',
      'Senjata: Machete & Revolver di Stan',
    ],
  },
  {
    id: 'hustler',
    order: 4,
    name: 'Hustler',
    tiers: 'I – V',
    xpRange: '12.000 – 24.000 XP',
    spendMultiplier: '1.45x',
    unlocks: [
      'Bahan Akhir Gas-Mart: Iodine, Addy, Horse Semen',
      'Senjata M1911 ($2.500) & Perluasan Distrik Docks',
      'Potensi penuh resep 4–8 bahan Meth & Shrooms Shrinking (+60%)',
    ],
  },
  {
    id: 'bagman',
    order: 5,
    name: 'Bagman',
    tiers: 'I – V',
    xpRange: '24.000 – 45.000 XP',
    spendMultiplier: '1.6x',
    unlocks: [
      'Storage Closets Large & Huge (v0.4.3) & Big Sprinkler (v0.4.5)',
      'Properti Barn ($25.000) & Brick Press ($800)',
      'Pump Shotgun ($5.000) & Ekspansi Suburbia',
    ],
  },
  {
    id: 'enforcer',
    order: 6,
    name: 'Enforcer',
    tiers: 'I – V',
    xpRange: '45.000 – 80.000 XP',
    spendMultiplier: '1.8x',
    unlocks: [
      'Properti Docks Warehouse ($50.000) & Cauldron ($3.000)',
      'Produksi Cocaine (Salvador Moreno) & Golden M1911 (v0.4.5)',
      'Akses Distrik Uptown, Taco Ticklers, & Hyland Medical (v0.4.7)',
    ],
  },
  {
    id: 'shot-caller',
    order: 7,
    name: 'Shot Caller',
    tiers: 'I – V',
    xpRange: '80.000 – 130.000 XP',
    spendMultiplier: '2.0x',
    unlocks: [
      'Konflik puncak melawan Cartel The Benzies (RDX Explosives)',
      'Operasi skala penuh Special Customer Groups (v0.4.7)',
    ],
  },
  {
    id: 'block-boss',
    order: 8,
    name: 'Block Boss',
    tiers: 'I – V',
    xpRange: '130.000 – 200.000 XP',
    spendMultiplier: '2.2x',
    unlocks: [
      'Budget harian pelanggan meningkat drastis di Suburbia & Uptown',
      'Efisiensi cuci uang penuh $30.000/hari lintas 5 bisnis',
    ],
  },
  {
    id: 'underlord',
    order: 9,
    name: 'Underlord',
    tiers: 'I – V',
    xpRange: '200.000 – 320.000 XP',
    spendMultiplier: '2.4x',
    unlocks: [
      'Pembelian Hyland Manor ($250.000) pasca kejatuhan The Benzies',
      'Transaksi VIP Uptown rutin menembus ribuan dolar per malam',
    ],
  },
  {
    id: 'baron',
    order: 10,
    name: 'Baron',
    tiers: 'I – V',
    xpRange: '320.000 – 500.000 XP',
    spendMultiplier: '2.7x',
    unlocks: [
      'Dominasi penuh seluruh 6 distrik & 6 Dealer dengan Brick God Mix',
      'Skala kekayaan bersih menuju $1.000.000+',
    ],
  },
  {
    id: 'kingpin',
    order: 11,
    name: 'Kingpin',
    tiers: 'I+',
    xpRange: '500.000+ XP (Tak Terbatas)',
    spendMultiplier: '3.0x+',
    unlocks: [
      'Peringkat tertinggi di Hyland Point—semua sistem, item, dan fitur terbuka penuh',
      'Bonus spending multiplier pelanggan terus bertumbuh tiap kenaikan level Kingpin',
    ],
  },
];

export function getRankOrder(id: string): number {
  return RANK_TIERS.find((r) => r.id === id)?.order ?? 11;
}

export function isRankUnlocked(cur: string, req: string): boolean {
  return getRankOrder(cur) >= getRankOrder(req);
}

export interface CartelActionItem {
  id: string;
  label: string;
  delta: number;
  note: string;
}

export const CARTEL_ACTIONS: CartelActionItem[] = [
  {
    id: 'graffiti',
    label: 'Cat Grafiti Wilayah',
    delta: -50,
    note: 'Semprot spray paint di titik grafiti tembok distrik untuk memangkas pengaruh Benzies.',
  },
  {
    id: 'unlock-customer',
    label: 'Buka Pelanggan Baru',
    delta: -75,
    note: 'Berikan sampel gratis sampai warga resmi menjadi pelanggan tetapmu.',
  },
  {
    id: 'ko-dealer',
    label: 'KO Dealer Benzies',
    delta: -100,
    note: 'Lumpuhkan dealer saingan (misal dengan Baseball Bat) saat berpatroli.',
  },
  {
    id: 'kill-dealer',
    label: 'Habisi Dealer Benzies',
    delta: -100,
    note: 'Eliminasi dealer saingan di jalanan untuk menjatuhkan kontrol wilayah.',
  },
  {
    id: 'win-ambush',
    label: 'Menangkan Ambush Cartel',
    delta: -100,
    note: 'Bertahan dan kalahkan pasukan penyergap Benzies di jalanan distrik.',
  },
];

export const PATCH_TIMELINE: PatchRelease[] = [
  {
    version: 'v0.3.x',
    date: 'Mar 2025',
    title: 'Early Access Launch',
    highlights: [
      'Peluncuran perdana Hyland Point dengan 6 distrik, 4 strain Weed, Meth, dan Cocaine.',
      'Sistem Mixing 16 bahan Gas-Mart, 6 Dealer, 4 jenis Staf (Botanist, Chemist, Handler, Cleaner), serta 4 Bisnis Cuci Uang klasik.',
    ],
  },
  {
    version: 'v0.4.0',
    date: 'Aug 2025',
    title: 'Rival Cartels Update (The Benzies)',
    highlights: [
      'Hadirnya faksi saingan Cartel The Benzies dengan meter Influence 0–1000 per distrik (wajib <300 untuk membuka distrik berikutnya).',
      'Mekanik penyergapan (Ambush), dealer saingan, misi peledakan markas menggunakan RDX Improvised Explosives, dan pembukaan Hyland Manor ($250.000).',
    ],
  },
  {
    version: 'v0.4.1–0.4.2',
    date: 'Okt 2025',
    title: 'Shrooms Update',
    highlights: [
      'Komoditas keempat: Shrooms ($60 dasar, efek bawaan Euphoric +18%) dengan supplier baru Fungal Phil.',
      'Peralatan budidaya khusus: Spore Syringe, Grain Bag, Mushroom Spawn Station, Mushroom Bed, Mushroom Substrate, Spray Bottle, dan AC Unit dengan Thermal Heatmap (<15°C).',
    ],
  },
  {
    version: 'v0.4.3',
    date: 'Nov 2025',
    title: 'Storage Closets & Graffiti Polish',
    highlights: [
      'Lemari Storage Closets (Small, Medium, Large, Huge hingga 16 slot) terbuka mulai Bagman I sebagai pengganti rak terbuka.',
      'Penyempurnaan mekanik grafiti wilayah (-50 Influence) dan rute penyimpanan Handler.',
    ],
  },
  {
    version: 'v0.4.4',
    date: 'Jan 2026',
    title: 'Dynamic Weather Update',
    highlights: [
      'Siklus cuaca dinamis: cerah, berawan, kabut tebal, hujan ringan, hingga badai petir yang memengaruhi jarak pandang dan traksi kendaraan.',
      'Peningkatan pencahayaan malam serta suasana atmosfer Hyland Point.',
    ],
  },
  {
    version: 'v0.4.5',
    date: 'Mar 2026',
    title: '1-Year Anniversary Update',
    highlights: [
      'Big Sprinkler ($1.000) yang mampu menyiram hingga 8 pot sekaligus untuk otomatisasi kebun raksasa.',
      'Senjata edisi emas Golden M1911 ($7.500) dengan akurasi dan fire rate lebih tinggi dari M1911 standar.',
    ],
  },
  {
    version: 'v0.4.6',
    date: 'Mei 2026',
    title: 'Gamepad Support & Optimization',
    highlights: [
      'Dukungan penuh kontroler/gamepad lengkap dengan navigasi radial dan inventori.',
      'Optimasi performa pabrik besar (AI karyawan, partikel sampah, dan stabilitas FPS).',
    ],
  },
  {
    version: 'v0.4.7',
    date: 'Agu 2026',
    title: 'Special Customers & Hyland Medical',
    highlights: [
      '4 Grup Special Customers borongan (Hippies, Party Bus, Businessmen, Bikers) yang membeli hingga 120+ unit dalam sehari!',
      'Bisnis cuci uang baru Hyland Medical ($75.000, kapasitas $10.000/hari) sehingga total kapasitas cuci uang mencapai $30.000/hari.',
      'Item Floor Buildables baru: Industrial Rubber Mats dan Luxury Persian Rugs.',
    ],
  },
];

export const GUIDES: GuideArticle[] = [
  {
    slug: 'cartel-warfare',
    title: 'Perang Wilayah & Cartel The Benzies (v0.4.0+)',
    category: 'Teritori & Pertempuran',
    readMinutes: 5,
    summary:
      'Cara menurunkan pengaruh Cartel The Benzies di bawah 300 untuk membuka Westville hingga Uptown, menghadapi ambush, dan meledakkan markas Benzies dengan RDX untuk membuka Hyland Manor.',
    tldr: [
      'Setiap distrik setelah Northtown dimulai dengan 1.000 Cartel Influence; turunkan di bawah 300 untuk membuka distrik berikutnya.',
      'Aksi tercepat: Cat Grafiti (-50), Buka Customer (-75), KO/Kill Dealer Benzies (-100), dan Menang Ambush (-100).',
      'Hancurkan markas Benzies dengan RDX Improvised Explosives untuk membuka pembelian Hyland Manor ($250.000).',
    ],
    sections: [
      {
        heading: 'Cara Kerja Pengaruh Cartel (Influence 0–1000)',
        paragraphs: [
          'Sejak update Rival Cartels v0.4.0, ekspansi ke Westville, Downtown, Docks, Suburbia, dan Uptown tidak lagi hanya bergantung pada XP Rank. Kamu harus menekan cengkeraman The Benzies hingga angka pengaruh distrik jatuh di bawah 300 poin.',
          'Jika kamu memilih bekerja sama (truce) dengan Benzies di awal, kamu tidak akan diserang tetapi wilayah ekspansimu dibatasi. Untuk menguasai penuh Hyland Point dan membuka Hyland Manor, kamu wajib memutus kerja sama dan melawan mereka.',
        ],
      },
      {
        heading: 'Urutan Taktik Tercepat Menurunkan Influence',
        bullets: [
          'Langkah 1 (Aman): Rekrut sebanyak mungkin pelanggan baru di distrik terkait (-75 per pelanggan). Gunakan sampel efek favorit mereka.',
          'Langkah 2 (Cepat): Beli cat semprot dan kerjakan seluruh spot grafiti tembok di distrik (-50 per spot).',
          'Langkah 3 (Agresif): Berpatroli di malam hari untuk menyergap dealer The Benzies (-100 saat KO/eliminasi) sekaligus menjarah stok mereka.',
          'Langkah 4 (Persiapan Ambush): Selalu bawa Golden M1911 atau Pump Shotgun + Ninja Parkour saat melintasi wilayah merah. Memenangkan ambush langsung memotong -100 poin.',
        ],
      },
      {
        heading: 'Misi RDX & Membuka Hyland Manor',
        paragraphs: [
          'Setelah dominasi The Benzies runtuh di distrik utama, alur misi puncak akan memberimu akses ke RDX Improvised Explosives. Gunakan RDX untuk menghancurkan benteng utama Benzies.',
          'Begitu markas mereka hancur, ancaman ambush mereda dan Ray\'s Real Estate resmi membuka opsi pembelian Hyland Manor ($250.000, 12 staf, 3 loading bay).',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Senjata: Golden M1911', to: '/atlas/weapons/golden-m1911' },
      { label: 'Senjata: RDX Explosives', to: '/atlas/weapons/rdx-explosives' },
      { label: 'Properti: Hyland Manor', to: '/atlas/properties/hyland-manor' },
    ],
  },
  {
    slug: 'shrooms-cultivation',
    title: 'Panduan Lengkap Budidaya Shrooms & Thermal Heatmap',
    category: 'Produksi & Lab',
    readMinutes: 6,
    summary:
      'Step-by-step membuka Fungal Phil, mengatur suhu ruangan di bawah 15°C menggunakan AC Unit dan Thermal Heatmap, hingga racikan Shrooms Zombifying dan Shrinking (+60%).',
    tldr: [
      'Buka supplier Fungal Phil lewat relasi dengan Kevin Oakley / Elizabeth Homley (Downtown); Dead Drop berada di belakang Central Gas Station dekat kanal.',
      'Alur: Spore Syringe + Grain Bag di Spawn Station -> tanam ke Mushroom Bed + Substrate -> jaga suhu <15°C (AC Unit) -> semprot rutin.',
      'Racikan cepat terbaik: Battery -> Horse Semen langsung memicu Zombifying (+58%) + Long Faced (+52%).',
    ],
    sections: [
      {
        heading: 'Membuka Akses Fungal Phil',
        paragraphs: [
          'Tidak seperti Albert Hoover yang langsung terbuka, kamu perlu membangun hubungan ramah dengan pelanggan Downtown—khususnya Kevin Oakley atau Elizabeth Homley—hingga mereka mengirim rekomendasi kontak Fungal Phil.',
          'Kotak Dead Drop Fungal Phil tersembunyi di balik tembok belakang Central Gas Station menghadap saluran kanal air.',
        ],
      },
      {
        heading: 'Desain Ruangan Dingin (<15°C) & Thermal Heatmap',
        paragraphs: [
          'Kesalahan paling umum pemain pemula Shrooms adalah menaruh Mushroom Bed satu ruangan dengan Grow Light atau Lab Oven. Panas dari lampu dan oven akan menaikkan suhu di atas 15°C dan menghentikan pertumbuhan jamur.',
          'Gunakan ruangan terpisah seperti Stash & Dash ($4.000) atau sekat lantai bawah Barn. Pasang AC Unit lalu aktifkan overlay Thermal Heatmap untuk memastikan seluruh bed berada di zona biru dingin.',
        ],
        bullets: [
          '1 Botanist mampu merawat hingga 8 Mushroom Bed sekaligus (termasuk menyemprot kelembapan dan memanen).',
          'Modal produksi Shrooms cuma $7 per unit ($50 Spore + $20 Substrate = $70 / 10 unit), menjadikannya komoditas dengan margin awal tertinggi sebelum Cocaine.',
        ],
      },
      {
        heading: 'Racikan Emas Shrooms',
        bullets: [
          '2 Bahan Cuan Cepat: Battery -> Horse Semen (Euphoric langsung bermutasi jadi Zombifying +58% + Long Faced +52% + Bright-Eyed +40%).',
          '4 Bahan Mini-Mode (Shrinking +60%): Iodine -> Mega Bean -> Energy Drink -> Horse Semen. Cocok buat hiburan sekaligus nilai jual sultan!',
          'Target Pasar Ideal: Jual borongan ke Special Customer Group "Hippies" (Amethyst Pidley) di v0.4.7.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Produk: Shrooms', to: '/atlas/products/shrooms' },
      { label: 'Supplier: Fungal Phil', to: '/atlas/suppliers/fungal-phil' },
      { label: 'Alat: AC Unit (Thermal Heatmap)', to: '/atlas/equipment/ac-unit' },
      { label: 'Special Group: Hippies', to: '/atlas/special-customers/hippies' },
    ],
  },
  {
    slug: 'police-curfew-survival',
    title: 'Taktik Polisi, Jam Malam (Curfew), & Ritual 4:00 AM',
    category: 'Strategi & Profit',
    readMinutes: 5,
    summary:
      'Menguasai trik "bekukan waktu" di pukul 4:00 AM, mengamankan bonus Curfew +20%, lolos dari checkpoint polisi, dan memanfaatkan Ninja Parkour.',
    tldr: [
      'Jam malam (Curfew) berlaku 09:00 PM – 05:00 AM; transaksi pada periode ini otomatis memberi bonus uang tunai +20%!',
      'Pada pukul 04:00 AM waktu game berhenti berjalan sampai kamu tidur—jadwalkan seluruh transaksi VIP di slot Late Night agar bisa diselesaikan santai tanpa batas waktu.',
      'Selalu siapkan Granddaddy Purple "Ninja Parkour" (Energy Drink -> Paracetamol) + Golden Skateboard untuk kabur dari polisi.',
    ],
    sections: [
      {
        heading: 'Rahasia Waktu Beku 04:00 AM (Ritual Late Night)',
        paragraphs: [
          'Di Schedule I, jam dinding tidak akan maju melewati 04:00 AM sampai kamu tidur di kasur. Selama jam 04:00 AM aktif, pesanan pelanggan tidak pernah kedaluwarsa dan bonus Curfew +20% tetap aktif penuh!',
          'Manfaatkan jendela emas ini untuk: melayani semua VIP (Jessi, Geraldine, George, Tobias, Michael, Pearl), menata rak pabrik, meracik manual, melunasi dead drop, dan mengisi ulang stok 6 Dealer.',
        ],
      },
      {
        heading: 'Menghindari Checkpoint & Patroli Polisi',
        bullets: [
          'Jangan pernah berjalan lurus melewati barikade checkpoint polisi sambil membawa barang ilegal—polisi akan menggeledah tas dan menyita seluruh produk!',
          'Gunakan racikan Ninja Parkour (Athletic + Anti-Gravity + Sneaky) untuk melompati pagar, tembok jembatan, atau atap gedung di sekitar pos pemeriksaan.',
          'Jika berstatus Wanted, putus garis pandang polisi dengan berbelok ke gang sempit menggunakan Golden Skateboard lalu sembunyi di dalam dumpster atau properti hingga meteran hilang.',
        ],
      },
      {
        heading: 'Aturan Markup Harga Aman di HP',
        paragraphs: [
          'Atur harga daftar produk di aplikasi Products sekitar 1.35x hingga 1.45x dari harga saran (Suggested Price). Untuk pelanggan dengan kecanduan tinggi (80–100%) atau VIP Uptown, kamu bisa melakukan counter-offer hingga 1.5x–1.6x tanpa ditolak.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Produk: Granddaddy Purple', to: '/atlas/products/granddaddy-purple' },
      { label: 'Kendaraan: Golden Skateboard', to: '/atlas/vehicles/golden-skateboard' },
      { label: 'Distrik: Uptown', to: '/atlas/districts/uptown' },
    ],
  },
  {
    slug: 'dynamic-weather-and-world',
    title: 'Cuaca Dinamis (v0.4.4) & Pengaruhnya di Hyland Point',
    category: 'Dunia & Sistem',
    readMinutes: 4,
    summary:
      'Memahami dampak hujan, badai petir, dan kabut tebal dari update v0.4.4 terhadap jarak pandang patroli polisi, traksi mobil, dan mobilitas malam.',
    tldr: [
      'Kabut tebal dan hujan deras menurunkan jarak pandang—menguntungkan untuk menyelinap dari patroli polisi tetapi membuat jalanan licin.',
      'Kendaraan cepat seperti Cheetah dan Hounddog mudah tergelincir saat hujan; Bruiser dan Dinkler jauh lebih stabil.',
      'Efek Bright-Eyed (senter mata) sangat berguna saat menjelajahi Docks atau kanal di malam berkabut.',
    ],
    sections: [
      {
        heading: 'Kondisi Cuaca & Visibilitas',
        paragraphs: [
          'Update v0.4.4 menambahkan siklus cuaca real-time mulai dari langit cerah, mendung, kabut tebal di sekitar sungai/Docks, hujan ringan, hingga badai petir.',
          'Saat hujan deras atau kabut menyelimuti kota, rute jalanan menjadi lebih gelap sehingga senter atau efek Bright-Eyed sangat membantu ketika mencari spot grafiti maupun Dead Drop tersembunyi.',
        ],
      },
      {
        heading: 'Penyesuaian Kendaraan saat Hujan',
        bullets: [
          'Kurangi kecepatan lebih awal sebelum tikungan tajam saat menyetir Veeper yang penuh muatan atau supercar Cheetah.',
          'Untuk perjalanan antar distrik saat badai, Golden Skateboard tetap memiliki kontrol paling presisi tanpa risiko menabrak mobil polisi.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Kendaraan: Veeper Van', to: '/atlas/vehicles/veeper' },
      { label: 'Kendaraan: Bruiser SUV', to: '/atlas/vehicles/bruiser' },
      { label: 'Efek: Bright-Eyed', to: '/atlas/effects/bright-eyed' },
    ],
  },
  {
    slug: 'casino-and-economy',
    title: 'Ekonomi Cuci Uang $30k/Hari & Strategi Hyland Casino',
    category: 'Ekonomi & Bisnis',
    readMinutes: 5,
    summary:
      'Mengelola rasio Cash vs Bank, memaksimalkan 5 bisnis cuci uang ($30.000/hari dengan Hyland Medical v0.4.7), dan memahami peluang sebenarnya di Hyland Casino.',
    tldr: [
      'Limit setor ATM hanya $10.000 per minggu in-game—kamu wajib membeli bisnis cuci uang agar bisa menebus properti besar.',
      'Total kapasitas 5 bisnis cuci uang di v0.4.7: Laundromat ($2k) + Post Office ($4k) + Car Wash ($6k) + Taco Ticklers ($8k) + Hyland Medical ($10k) = $30.000/hari!',
      'Di Hyland Casino, Blackjack memiliki peluang menang terbaik bila memakai strategi dasar; hindari mempertaruhkan modal produksi.',
    ],
    sections: [
      {
        heading: 'Cash vs Bank: Jangan Sampai Macet Ekspansi',
        paragraphs: [
          'Hyland Point memisahkan ekonomi menjadi dua kantong: Tunai (Cash) untuk pasar gelap Oscar/Manny/Stan, gaji staf, dan utang supplier; serta Bank untuk Ray\'s Real Estate (properti & bisnis), Hyland Auto, dan Delivery Van.',
          'Tanpa bisnis cuci uang, uang tunai ratusan ribu sekalipun tidak bisa dipakai membeli Barn ($25k), Docks Warehouse ($50k), apalagi Hyland Manor ($250k).',
        ],
        bullets: [
          'Urutan pembelian terbaik: Laundromat ($4k) -> Bungalow ($6k) -> Post Office ($10k) -> Car Wash ($20k) -> Barn ($25k) -> Taco Ticklers ($50k) -> Docks Warehouse ($50k) -> Hyland Medical ($75k) -> Hyland Manor ($250k).',
          'Mulai rutinitas menyalakan seluruh 5 mesin cuci uang di pagi/siang hari agar jeda 24 jam selesai serempak setiap hari.',
        ],
      },
      {
        heading: 'Bermain Cerdas di Hyland Casino',
        paragraphs: [
          'Hyland Casino buka mulai 04:00 PM – 05:00 AM di Downtown dengan 3 permainan tunai: Blackjack, Ride the Bus, dan Mesin Slot.',
          'Blackjack adalah pilihan paling rasional (stand di 17+, double down di 10–11 melawan kartu lemah dealer). Ride the Bus menawarkan pengali besar hingga 20x namun risiko hangus sangat tinggi. Tetapkan batas rugi harian dan gunakan uang surplus saja.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Cuci Uang: Hyland Medical (v0.4.7)', to: '/atlas/businesses/hyland-medical' },
      { label: 'Cuci Uang: Taco Ticklers', to: '/atlas/businesses/taco-ticklers' },
      { label: 'Toko: Hyland Casino', to: '/atlas/shops/hyland-casino' },
    ],
  },
  {
    slug: 'console-commands-reference',
    title: 'Referensi Console Commands (Sandbox & Testing)',
    category: 'Teknis & Utilitas',
    readMinutes: 4,
    summary:
      'Daftar lengkap perintah konsol resmi Schedule I (aktif via Pengaturan -> Enable Console -> tombol ~) untuk pengujian layout pabrik, eksperimen resep, dan testing Special Customers.',
    tldr: [
      'Aktifkan di menu Settings -> Game -> Console Commands, lalu tekan tombol ~ (tilde) saat bermain.',
      'Gunakan pada profil save terpisah/testing agar pengalaman progresi utama tetap murni dan achievement tidak terganggu.',
    ],
    sections: [
      {
        heading: 'Perintah Ekonomi, Waktu & Rank',
        bullets: [
          'changecash <jumlah> — Menambah/mengurangi uang tunai (contoh: changecash 50000).',
          'changebalance <jumlah> — Menambah/mengurangi saldo rekening Bank.',
          'addxp <jumlah> — Menambahkan XP Rank secara instan.',
          'settime <HHMM> — Mengubah jam in-game (contoh: settime 0400 atau settime 1800).',
          'settimescale <angka> — Mengatur kecepatan aliran waktu (1 = normal, 0 = berhenti).',
        ],
      },
      {
        heading: 'Perintah Item, Cuaca, & Dunia',
        bullets: [
          'give <item_id> <jumlah> — Memunculkan item langsung ke inventori pemain.',
          'cleartrash — Membersihkan seluruh sampah di dunia secara instan untuk mendongkrak FPS.',
          'setmovespeed <pengali> — Mengatur kecepatan lari pemain.',
          'setjumpforce <pengali> — Mengatur ketinggian lompatan pemain.',
          'teleport <lokasi> — Berpindah cepat ke lokasi properti/distrik tertentu.',
          'setlawintensity <0-10> — Mengatur intensitas kejaran polisi (0 untuk menenangkan).',
        ],
      },
      {
        heading: 'Tips Backup Sebelum Eksperimen',
        paragraphs: [
          'Sebelum menguji layout pabrik baru di Docks Warehouse atau Hyland Manor menggunakan Console Commands, buat profil baru di menu Settings -> Profiles agar save utama tetap bersih.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Special Groups v0.4.7', to: '/atlas/special-customers/party-bus' },
      { label: 'Properti: Hyland Manor', to: '/atlas/properties/hyland-manor' },
    ],
  },
];

export const CURATED_RECIPES: Recipe[] = [
  {
    id: 'c1',
    name: 'OG Kush Early Hemat (3 Bahan)',
    baseId: 'og-kush',
    ingredients: ['Banana', 'Cuke', 'Banana'],
    tier: 'Early',
    note: 'Modal bahan cuma $6, cocok buat hari-hari pertama di Motel.',
  },
  {
    id: 'c2',
    name: 'Green Crack Cepat & Praktis (2 Bahan)',
    baseId: 'green-crack',
    ingredients: ['Viagor', 'Mega Bean'],
    tier: 'Early',
    note: 'Langsung dapat Cyclopean (+56%) & Tropic Thunder (+46%).',
  },
  {
    id: 'c3',
    name: 'Green Crack Cuan Stabil (4 Bahan)',
    baseId: 'green-crack',
    ingredients: ['Cuke', 'Viagor', 'Banana', 'Mega Bean'],
    tier: 'Mid',
    note: 'Kombinasi 4 bahan mantap dengan modal ringan.',
  },
  {
    id: 'c4',
    name: 'OG Kush Cuan Menengah (6 Bahan)',
    baseId: 'og-kush',
    ingredients: ['Donut', 'Mouth Wash', 'Cuke', 'Banana', 'Viagor', 'Flu Medicine'],
    tier: 'Mid',
    note: 'Racikan 6 bahan populer untuk menaikkan margin OG Kush.',
  },
  {
    id: 'c5',
    name: 'OG Kush Max Profit (8 Bahan)',
    baseId: 'og-kush',
    ingredients: [
      'Horse Semen',
      'Paracetamol',
      'Gasoline',
      'Cuke',
      'Mega Bean',
      'Paracetamol',
      'Mega Bean',
      'Battery',
    ],
    tier: 'Late',
    note: 'Racikan 8 bahan penuh untuk OG Kush otomatis.',
  },
  {
    id: 'c6',
    name: 'Granddaddy Purple "Ninja Parkour"',
    baseId: 'granddaddy-purple',
    ingredients: ['Energy Drink', 'Paracetamol'],
    tier: 'Personal',
    isUtility: true,
    note: 'Pakai sendiri! Lari cepat (Athletic) + Loncat tinggi (Anti-Gravity) + Sneaky.',
  },
  {
    id: 'c7',
    name: 'Meth Super Hemat Awal (2 Bahan)',
    baseId: 'meth',
    ingredients: ['Banana', 'Cuke'],
    tier: 'Early',
    note: 'Modal bahan cuma $4, langsung dapat Thought-Provoking (+44%).',
  },
  {
    id: 'c8',
    name: 'Meth Paling Cuan 2 Bahan',
    baseId: 'meth',
    ingredients: ['Cuke', 'Mega Bean'],
    tier: 'Mid',
    note: 'Wajib Cuke dulu baru Mega Bean! Hasil: Cyclopean (+56%) & Foggy.',
  },
  {
    id: 'c9',
    name: 'Meth Horse Semen (2 Bahan)',
    baseId: 'meth',
    ingredients: ['Viagor', 'Horse Semen'],
    tier: 'Mid',
    note: 'Profit bersih 2 bahan tertinggi jika Horse Semen sudah terbuka.',
  },
  {
    id: 'c10',
    name: 'Meth Hemat Waktu (3 Bahan)',
    baseId: 'meth',
    ingredients: ['Paracetamol', 'Cuke', 'Banana'],
    tier: 'Mid',
    note: 'Modal bahan cuma $7 tapi profit bersihnya mantap.',
  },
  {
    id: 'c11',
    name: 'Meth Menengah (4 Bahan)',
    baseId: 'meth',
    ingredients: ['Gasoline', 'Cuke', 'Battery', 'Mega Bean'],
    tier: 'Mid',
    note: 'Dapat Zombifying (+58%) & Cyclopean (+56%) hanya 4 bahan.',
  },
  {
    id: 'c12',
    name: 'Meth Max Profit (8 Bahan — $340)',
    baseId: 'meth',
    ingredients: [
      'Banana',
      'Cuke',
      'Paracetamol',
      'Gasoline',
      'Cuke',
      'Battery',
      'Horse Semen',
      'Mega Bean',
    ],
    tier: 'Late',
    note: '8 efek bernilai tinggi untuk jalur Mixing Station otomatis.',
  },
  {
    id: 'c13',
    name: 'Shrooms Cepat & Cuan (2 Bahan)',
    baseId: 'shrooms',
    ingredients: ['Battery', 'Horse Semen'],
    tier: 'Mid',
    note: 'Langsung ubah Euphoric jadi Zombifying (+58%) + Long Faced (+52%).',
  },
  {
    id: 'c14',
    name: 'Shrooms High Profit (4 Bahan)',
    baseId: 'shrooms',
    ingredients: ['Battery', 'Cuke', 'Mega Bean', 'Horse Semen'],
    tier: 'Mid',
    note: 'Kombinasi 4 bahan Shrooms dengan Zombifying + Cyclopean.',
  },
  {
    id: 'c15',
    name: 'Shrooms Mini-Mode (Shrinking +60%!)',
    baseId: 'shrooms',
    ingredients: ['Iodine', 'Mega Bean', 'Energy Drink', 'Horse Semen'],
    tier: 'Personal',
    isUtility: true,
    note: 'Memicu efek termahal Shrinking (+60%) yang bikin badan jadi mini!',
  },
  {
    id: 'c16',
    name: 'Shrooms Max Profit (6 Bahan)',
    baseId: 'shrooms',
    ingredients: ['Motor Oil', 'Cuke', 'Paracetamol', 'Gasoline', 'Cuke', 'Battery'],
    tier: 'Late',
    note: 'Racikan 6 bahan Shrooms dengan profit bersih tinggi.',
  },
  {
    id: 'c17',
    name: 'Cocaine Cepat (4 Bahan)',
    baseId: 'cocaine',
    ingredients: ['Iodine', 'Horse Semen', 'Battery', 'Viagor'],
    tier: 'Late',
    note: 'Cocaine praktis 4 bahan sebelum setup jalur 8 bahan.',
  },
  {
    id: 'c18',
    name: 'Cocaine God Mix (8 Bahan — $735!)',
    baseId: 'cocaine',
    ingredients: [
      'Motor Oil',
      'Cuke',
      'Paracetamol',
      'Gasoline',
      'Cuke',
      'Battery',
      'Horse Semen',
      'Mega Bean',
    ],
    tier: 'Endgame',
    note: 'Resep endgame legendaris! Harga saran $735 sebelum markup HP & Curfew.',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'p1',
    title: 'Fase 1: Hari 1–3 (Motel & Fondasi Northtown)',
    badge: 'Start',
    tasks: [
      { id: 't1', text: 'Kumpulkan sampah awal & tukarkan di mesin Cash-for-Trash untuk modal cepat.' },
      { id: 't2', text: 'Beli Moisture-Preserving Pot + LED Grow Light secepatnya (tinggalkan Grow Tent).' },
      { id: 't3', text: 'Fokus tanam Green Crack saja agar slot inventori dan stok Benji rapi.' },
      { id: 't4', text: 'Buka Dealer pertama: Benji Coleman ($500) di Motel Kamar 2.' },
      { id: 't5', text: 'Beli Golden Skateboard ($1.500) di Shred Shack untuk mobilitas ngebut.' },
    ],
  },
  {
    id: 'p2',
    title: 'Fase 2: Early Game (Sweatshop & Ekspansi Westville)',
    badge: 'Early',
    tasks: [
      { id: 't6', text: 'Sewa Sweatshop di atas restoran China ($800) dan pasang Packaging Station Mk2.' },
      { id: 't7', text: 'Mulai racik Green Crack 2 bahan (Viagor -> Mega Bean) & buat Ninja Parkour untuk pribadi.' },
      { id: 't8', text: 'Assign 8 pelanggan Northtown ke Benji (simpan Jessi Waters & Geraldine Poon sebagai VIP).' },
      { id: 't9', text: 'Jual peralatan bekas di Mick\'s Pawn Shop dan beli Laundromat ($4.000) untuk cuci uang pertama.' },
      { id: 't10', text: 'Turunkan pengaruh Cartel Benzies di Westville (<300) lewat grafiti & rekrut pelanggan.' },
    ],
  },
  {
    id: 'p3',
    title: 'Fase 3: Mid Game (Bungalow, Meth, & Shrooms)',
    badge: 'Mid',
    tasks: [
      { id: 't11', text: 'Beli Bungalow ($6.000, 5 staf, 1 Loading Bay) serta van Veeper ($9.000, 16 slot).' },
      { id: 't12', text: 'Buka Shirley Watts (Meth) dan bangun lini Chemistry Station + Lab Oven + Chemist.' },
      { id: 't13', text: 'Buka Molly Presley (Westville) & Brad Crosby (Downtown), lalu dekati Kevin/Elizabeth untuk Fungal Phil.' },
      { id: 't14', text: 'Buka kebun Shrooms ber-AC (<15°C via Thermal Heatmap) di Stash & Dash / sudut properti.' },
      { id: 't15', text: 'Beli Post Office ($10.000) & Car Wash ($20.000) untuk cuci uang $12.000/hari.' },
    ],
  },
  {
    id: 'p4',
    title: 'Fase 4: Late Game (Barn, Otomatisasi 8 Bahan & Brick)',
    badge: 'Late',
    tasks: [
      { id: 't16', text: 'Beli Barn ($25.000, 10 staf, 2 Loading Bay) dan pasang Huge Storage Closets (v0.4.3).' },
      { id: 't17', text: 'Pasang Big Sprinkler (v0.4.5) + Air Pot + Full-Spectrum Light + Brick Press ($800).' },
      { id: 't18', text: 'Tekan pengaruh Benzies di Docks & Suburbia (<300), lalu buka Jane Lucero & Wei Long.' },
      { id: 't19', text: 'Beli Golden M1911 ($7.500) / Pump Shotgun di Stan untuk menaklukkan ambush Cartel.' },
      { id: 't20', text: 'Mulai layani pesanan borongan Special Customers v0.4.7 (Hippies & Party Bus) dengan Brick.' },
    ],
  },
  {
    id: 'p5',
    title: 'Fase 5: Endgame (Docks Warehouse, Hyland Medical & Manor)',
    badge: 'Endgame',
    tasks: [
      { id: 't21', text: 'Beli Docks Warehouse ($50.000, 12 staf) & buka Salvador Moreno (Coca Seed).' },
      { id: 't22', text: 'Beli Taco Ticklers ($50.000) & Hyland Medical ($75.000, v0.4.7) -> total cuci uang $30.000/hari!' },
      { id: 't23', text: 'Bangun lini 8 Mixing Station Mk2 otomatis untuk Cocaine God Mix ($735+ kualitas Heavenly).' },
      { id: 't24', text: 'Runtuhkan markas Cartel Benzies dengan RDX Explosives lalu beli Hyland Manor ($250.000).' },
      { id: 't25', text: 'Layani 3 VIP Uptown (Tobias, Michael, Pearl) di jam 4:00 AM + borongan Bikers & Businessmen!' },
    ],
  },
];
