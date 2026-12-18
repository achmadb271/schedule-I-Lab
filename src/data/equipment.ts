import type { EquipmentItem, VehicleItem, WeaponItem } from '../types';

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  // =========================================================================
  // CULTIVATION
  // =========================================================================
  {
    slug: 'grow-tent',
    name: 'Grow Tent',
    group: 'Cultivation',
    price: '$100',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat I',
    stats: {
      Kecepatan: '100% (Dasar)',
      Kapasitas: '1 Tanaman',
      Lampu: 'Bawaan (Tidak bisa upgrade)',
    },
    summary:
      'Tenda tanam serba ada untuk hari-hari pertama di Motel Room. Sudah dilengkapi lampu bawaan tetapi tidak bisa dipasangkan Air Pot maupun Full-Spectrum Grow Light.',
    details: [
      'Cukup untuk mempelajari siklus menanam, menyiram, dan memanen OG Kush di prolog.',
      'Kapasitas maksimal hanya 8 bud (atau lebih dengan PGR) dengan kecepatan pertumbuhan standar.',
      'Begitu pindah ke Sweatshop, segera ganti dengan pot terpisah + Suspension Rack dan jual Grow Tent bekas ke Mick\'s Pawn Shop.',
    ],
    tips: [
      'Jangan membeli lebih dari 2 Grow Tent—lebih baik menabung sedikit untuk Moisture-Preserving Pot + LED Grow Light.',
      'Tawar harga jual di Mick\'s Pawn Shop saat menjual Grow Tent lama agar modal kembali maksimal.',
    ],
    relatedLinks: [
      { label: "Toko: Dan's Hardware", to: '/atlas/shops/dans-hardware' },
      { label: "Toko: Mick's Pawn Shop", to: '/atlas/shops/micks-pawn-shop' },
      { label: 'Upgrade: Moisture-Preserving Pot', to: '/atlas/equipment/moisture-pot' },
    ],
  },
  {
    slug: 'plastic-pot',
    name: 'Plastic Pot',
    group: 'Cultivation',
    price: '$20',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat I',
    stats: {
      Kecepatan: '100%',
      RetensiAir: 'Standar',
      Syarat: 'Suspension Rack + Grow Light',
    },
    summary:
      'Pot plastik paling ekonomis untuk mulai membangun sistem tanam modular yang bisa dikombinasikan dengan lampu upgrade.',
    details: [
      'Memerlukan Suspension Rack ($40) dan lampu gantung (Halogen/LED/Full-Spectrum) di atasnya.',
      'Cepat kering dibanding Moisture-Preserving Pot sehingga butuh penyiraman manual lebih sering di Early Game.',
    ],
    tips: [
      'Jika punya $50, langsung lompat ke Moisture-Preserving Pot agar jadwal siram lebih santai.',
    ],
    relatedLinks: [
      { label: "Toko: Dan's Hardware", to: '/atlas/shops/dans-hardware' },
      { label: 'Upgrade: Moisture-Preserving Pot', to: '/atlas/equipment/moisture-pot' },
    ],
  },
  {
    slug: 'moisture-pot',
    name: 'Moisture-Preserving Pot',
    group: 'Cultivation',
    price: '$50',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat II',
    stats: {
      Kecepatan: '100%',
      RetensiAir: '+40% Lebih Awet',
      CocokUntuk: 'Early–Mid Manual',
    },
    summary:
      'Pot penahan kelembapan yang memperlambat penguapan air hingga 40%. Pilihan paling nyaman sebelum menyewa Botanist dan memasang Big Sprinkler.',
    details: [
      'Menghemat banyak waktu bolak-balik menyiram saat masih mengurus kebun sendiri di Sweatshop.',
      'Kompatibel penuh dengan Suspension Rack, LED Grow Light, dan Full-Spectrum Grow Light.',
    ],
    tips: [
      'Pertahankan Moisture-Preserving Pot sampai Oscar\'s Warehouse terbuka dan kamu mampu menggantinya dengan Air Pot.',
    ],
    relatedLinks: [
      { label: "Toko: Dan's Hardware", to: '/atlas/shops/dans-hardware' },
      { label: 'Upgrade: Air Pot', to: '/atlas/equipment/air-pot' },
    ],
  },
  {
    slug: 'air-pot',
    name: 'Air Pot',
    group: 'Cultivation',
    price: '$120',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      Kecepatan: '+15% Lebih Cepat',
      RetensiAir: 'Lebih cepat kering (Butuh Botanist / Sprinkler)',
      CocokUntuk: 'Pabrik Otomatis Mid–Endgame',
    },
    summary:
      'Pot terbaik di Schedule I untuk mempercepat pertumbuhan Weed dan Coca Plant sebesar +15%. Wajib dipasangkan dengan Botanist atau Big Sprinkler karena tanahnya lebih cepat kering.',
    details: [
      'Efek kecepatan +15% menumpuk (stack) langsung dengan +30% dari Full-Spectrum Grow Light.',
      'Sangat efektif di Bungalow, Barn, Docks Warehouse, dan Hyland Manor untuk memaksimalkan output daun Coca.',
    ],
    tips: [
      'Pasangkan 8 Air Pot mengelilingi 1 Big Sprinkler (v0.4.5) agar kelembapan terjaga penuh tanpa membuang waktu kerja Botanist.',
    ],
    relatedLinks: [
      { label: "Toko: Oscar's Warehouse", to: '/atlas/shops/oscars-warehouse' },
      { label: 'Kombo: Big Sprinkler', to: '/atlas/equipment/big-sprinkler' },
      { label: 'Kombo: Full-Spectrum Grow Light', to: '/atlas/equipment/full-spectrum-light' },
    ],
  },
  {
    slug: 'halogen-light',
    name: 'Halogen Grow Light',
    group: 'Cultivation',
    price: '$40',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat I',
    stats: {
      Kecepatan: '100% (Dasar)',
      Konsumsi: 'Pasang di Suspension Rack',
    },
    summary:
      'Lampu tanam gantung termurah untuk menyinari 1 pot di bawah Suspension Rack. Tidak memberi bonus kecepatan tumbuh.',
    details: [
      'Hanya dipakai sementara saat dana sangat ketat di hari-hari awal.',
      'Segera ganti ke LED Grow Light ($80) atau Full-Spectrum Grow Light ($200) begitu arus kas stabil.',
    ],
    tips: [
      'Jual kembali Halogen lama ke Mick\'s Pawn Shop saat upgrade lampu.',
    ],
    relatedLinks: [
      { label: 'Upgrade: LED Grow Light', to: '/atlas/equipment/led-light' },
    ],
  },
  {
    slug: 'led-light',
    name: 'LED Grow Light',
    group: 'Cultivation',
    price: '$80',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat III',
    stats: {
      Kecepatan: '+15% Lebih Cepat',
      TersediaDi: "Dan's Hardware / Handy Hank's",
    },
    summary:
      'Lampu kelas menengah paling hemat biaya yang meningkatkan kecepatan tumbuh tanaman sebesar +15%. Ideal untuk setup Sweatshop.',
    details: [
      'Memberikan peningkatan waktu panen yang langsung terasa tanpa perlu menunggu Oscar\'s Warehouse terbuka.',
    ],
    tips: [
      'Kombinasi Moisture-Preserving Pot + LED Grow Light adalah standar emas untuk fase Sweatshop.',
    ],
    relatedLinks: [
      { label: 'Upgrade: Full-Spectrum Grow Light', to: '/atlas/equipment/full-spectrum-light' },
      { label: 'Properti: Sweatshop', to: '/atlas/properties/sweatshop' },
    ],
  },
  {
    slug: 'full-spectrum-light',
    name: 'Full-Spectrum Grow Light',
    group: 'Cultivation',
    price: '$200',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      Kecepatan: '+30% Tercepat',
      Sinergi: 'Stack dengan Air Pot (+45% total)',
    },
    summary:
      'Lampu budidaya tercepat di Schedule I (+30% kecepatan pertumbuhan). Komponen wajib untuk kebun Coca Plant di Barn, Docks Warehouse, dan Hyland Manor.',
    details: [
      'Memangkas waktu tunggu Coca Plant yang secara alami lebih lama dibanding tanaman weed.',
      'Dibeli tunai dari Oscar di pasar gelap Docks pada jam 6 PM – 6 AM.',
    ],
    tips: [
      'Prioritaskan beli Full-Spectrum Grow Light sebelum menambah jumlah pot baru karena efisiensi ruang dan staf jauh lebih baik.',
    ],
    relatedLinks: [
      { label: 'Kombo: Air Pot', to: '/atlas/equipment/air-pot' },
      { label: 'Produk: Cocaine', to: '/atlas/products/cocaine' },
    ],
  },
  {
    slug: 'soil',
    name: 'Soil (Standard)',
    group: 'Cultivation',
    price: '$10',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat I',
    stats: {
      Ketahanan: '1x Panen',
      BiayaPerPanen: '$10',
    },
    summary:
      'Tanah tanam sekali pakai yang murah di awal permainan, harus dituang ulang setiap kali panen selesai.',
    details: [
      'Cukup untuk 1 siklus penanaman weed atau coca.',
      'Menyita banyak waktu Botanist pada pabrik besar karena harus terus mengisi ulang tanah.',
    ],
    tips: [
      'Beralih ke Long-Life atau Extra Long-Life Soil segera setelah mempekerjakan Botanist.',
    ],
    relatedLinks: [
      { label: 'Upgrade: Long-Life Soil', to: '/atlas/equipment/long-life-soil' },
    ],
  },
  {
    slug: 'long-life-soil',
    name: 'Long-Life Soil',
    group: 'Cultivation',
    price: '$30',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Hoodlum I',
    stats: {
      Ketahanan: '2x Panen',
      BiayaPerPanen: '$15',
    },
    summary:
      'Tanah tahan lama yang dapat dipakai untuk 2 siklus panen berturut-turut tanpa perlu dibongkar.',
    details: [
      'Mengurangi separuh pekerjaan isi ulang tanah baik untuk pemain maupun Botanist.',
    ],
    tips: [
      'Cocok untuk kebun menengah di Sweatshop dan Bungalow sebelum beralih ke Extra Long-Life Soil.',
    ],
    relatedLinks: [
      { label: 'Upgrade: Extra Long-Life Soil', to: '/atlas/equipment/extra-long-life-soil' },
    ],
  },
  {
    slug: 'extra-long-life-soil',
    name: 'Extra Long-Life Soil',
    group: 'Cultivation',
    price: '$60',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Peddler I',
    stats: {
      Ketahanan: '3x Panen',
      BiayaPerPanen: '$20',
      EfisiensiStaf: 'Tertinggi',
    },
    summary:
      'Tanah kelas tertinggi dengan ketahanan 3 siklus panen. Membuat 1 Botanist sanggup mengurus 8 pot penuh tanpa bottleneck isi ulang tanah.',
    details: [
      'Menghemat slot rak penyimpanan pasokan (Supply Shelf) hingga 3x lipat dibanding Soil standar.',
    ],
    tips: [
      'Wajib dipakai pada kebun Coca berskala besar di Barn, Docks Warehouse, dan Hyland Manor.',
    ],
    relatedLinks: [
      { label: 'Staf: Botanist', to: '/atlas/employees/botanist' },
      { label: "Toko: Oscar's Warehouse", to: '/atlas/shops/oscars-warehouse' },
    ],
  },
  {
    slug: 'pgr',
    name: 'PGR (Plant Growth Regulator)',
    group: 'Cultivation',
    price: '$30',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      HasilPanen: '+50% s.d. +100% (12–16 bud)',
      Kualitas: '-1 Tingkat Kualitas',
    },
    summary:
      'Zat aditif penambah volume panen secara masif (dari 8 bud menjadi 12–16 bud per tanaman), tetapi menurunkan kualitas hasil panen 1 tingkat.',
    details: [
      'Sangat cocok jika kamu menjual ke pelanggan Northtown/Westville yang tidak menuntut kualitas tinggi, atau jika dinetralkan dengan Fertilizer & Drying Rack.',
      'Untuk Coca Plant, PGR meningkatkan jumlah daun per panen sehingga Cauldron lebih cepat penuh.',
    ],
    tips: [
      'Kombo "PGR + Fertilizer" menghasilkan panen super banyak dengan kualitas tetap Standard, lalu jemur di Drying Rack untuk menembus Premium/Heavenly!',
    ],
    relatedLinks: [
      { label: 'Penetral: Fertilizer', to: '/atlas/equipment/fertilizer' },
      { label: 'Upgrade Kualitas: Drying Rack', to: '/atlas/equipment/drying-rack' },
    ],
  },
  {
    slug: 'speed-grow',
    name: 'Speed Grow',
    group: 'Cultivation',
    price: '$30',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      Kecepatan: '+50% Instan',
      Kualitas: '-1 Tingkat Kualitas',
    },
    summary:
      'Pupuk pendorong pertumbuhan instan (+50% progres tumbuh seketika) dengan penalti -1 tingkat kualitas.',
    details: [
      'Berguna saat sedang mengejar target pesanan mendadak dari Special Customers (v0.4.7) yang membutuhkan puluhan hingga ratusan unit dalam 1 hari.',
    ],
    tips: [
      'Jika digabung PGR sekaligus, kualitas turun 2 tingkat—wajib siapkan Fertilizer dan Drying Rack untuk memulihkannya.',
    ],
    relatedLinks: [
      { label: 'Penetral: Fertilizer', to: '/atlas/equipment/fertilizer' },
      { label: 'Alat: Drying Rack', to: '/atlas/equipment/drying-rack' },
    ],
  },
  {
    slug: 'fertilizer',
    name: 'Fertilizer',
    group: 'Cultivation',
    price: '$30',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      Kualitas: '+1 Tingkat (Standard -> Premium)',
      CocokUntuk: 'Suburbia & Uptown',
    },
    summary:
      'Pupuk peningkat kualitas panen sebesar +1 tingkat (misalnya Standard menjadi Premium). Sangat vital untuk memenuhi standar pelanggan Downtown, Suburbia, dan Uptown.',
    details: [
      'Menghilangkan kebutuhan menjemur terlalu lama di Drying Rack karena hasil panen sudah keluar di tier Premium (Ungu).',
      'Botanist dapat mengaplikasikan Fertilizer otomatis dari rak pasokan (Supply Shelf).',
    ],
    tips: [
      'Jika targetmu kualitas Heavenly (Emas), gunakan Fertilizer lalu jemur sebentar di Drying Rack agar durasi jemur terpangkas separuh.',
    ],
    relatedLinks: [
      { label: 'Alat: Drying Rack', to: '/atlas/equipment/drying-rack' },
      { label: 'Distrik: Uptown', to: '/atlas/districts/uptown' },
    ],
  },
  {
    slug: 'drying-rack',
    name: 'Drying Rack',
    group: 'Cultivation',
    price: '$250',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Peddler I',
    stats: {
      Kapasitas: '20 Unit / Batch',
      TargetKualitas: 'Hingga Heavenly (Emas)',
      Operator: 'Botanist (Auto-move)',
    },
    summary:
      'Rak penjemur yang menaikkan kualitas Weed dan Daun Coca secara bertahap (Trash -> Poor -> Standard -> Premium -> Heavenly).',
    details: [
      'Kapasitas maksimal 20 unit per rak. Kamu bisa menentukan target kualitas berhenti melalui Management Clipboard.',
      'Botanist mampu memanen dari pot dan langsung memindahkan hasil panen ke Drying Rack secara otomatis.',
    ],
    tips: [
      'Set target kualitas di Management Clipboard ke Premium untuk Suburbia, atau Heavenly untuk VIP Uptown dan Cocaine God Mix.',
      'Jangan lupa hitung Drying Rack sebagai bagian dari jatah 8 stasiun per Botanist!',
    ],
    relatedLinks: [
      { label: 'Staf: Botanist', to: '/atlas/employees/botanist' },
      { label: 'Alat: Management Clipboard', to: '/atlas/equipment/management-clipboard' },
    ],
  },
  {
    slug: 'big-sprinkler',
    name: 'Big Sprinkler',
    group: 'Cultivation',
    price: '$1.000',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Bagman I',
    patchBadge: 'v0.4.5',
    stats: {
      Jangkauan: 'Hingga 8 Pot Sekaligus',
      Fungsi: 'Penyiraman Area Otomatis',
      SumberAir: 'Koneksi Water Tap / Area',
    },
    summary:
      'Alat penyiram raksasa dari Anniversary Update v0.4.5 yang mampu menyiram hingga 8 pot sekaligus dalam satu radius! Menghemat waktu kerja Botanist secara drastis.',
    details: [
      'Dirancang untuk layout cluster 3x3 dengan Big Sprinkler di tengah dan 8 Air Pot mengelilinginya.',
      'Sangat membantu mengatasi sifat Air Pot yang cepat kering tanpa membuat Botanist kewalahan menyiram manual satu per satu.',
    ],
    tips: [
      'Letakkan tepat di pusat grid 8 pot di Barn, Docks Warehouse, atau Hyland Manor agar seluruh pot tercapai semprotannya.',
      'Dengan Big Sprinkler, Botanist lebih cepat memanen, memupuk, dan mengoperasikan Drying Rack.',
    ],
    relatedLinks: [
      { label: 'Kombo: Air Pot', to: '/atlas/equipment/air-pot' },
      { label: 'Alat: Water Tap', to: '/atlas/equipment/water-tap' },
      { label: 'Properti: Barn', to: '/atlas/properties/barn' },
    ],
  },

  // =========================================================================
  // SHROOMS
  // =========================================================================
  {
    slug: 'spore-syringe',
    name: 'Spore Syringe',
    group: 'Shrooms',
    price: '$50',
    shopSlug: 'oscars-warehouse',
    shopName: 'Fungal Phil (Dead Drop)',
    payment: 'Cash',
    unlockRank: 'Mid-Game (Fungal Phil)',
    patchBadge: 'Shrooms',
    stats: {
      Hasil: '1 Inokulasi Grain Bag -> 10 Shrooms',
      Supplier: 'Fungal Phil',
    },
    summary:
      'Suntikan spora jamur bahan baku utama produksi Shrooms. Dipesan melalui supplier khusus Fungal Phil setelah membangun relasi dengan pelanggan Downtown.',
    details: [
      'Disuntikkan ke dalam Grain Bag menggunakan Mushroom Spawn Station untuk menghasilkan Shroom Spawn.',
      'Modalnya sangat ekonomis ($50 per batch 10 unit Shrooms = $5 per unit sebelum substrate).',
    ],
    tips: [
      'Pesan Spore Syringe dalam jumlah banyak sekaligus saat melunasi utang dead drop Fungal Phil agar stok produksi tidak putus.',
    ],
    relatedLinks: [
      { label: 'Supplier: Fungal Phil', to: '/atlas/suppliers/fungal-phil' },
      { label: 'Produk: Shrooms', to: '/atlas/products/shrooms' },
      { label: 'Panduan Shrooms', to: '/atlas/guides/shrooms-cultivation' },
    ],
  },
  {
    slug: 'grain-bag',
    name: 'Grain Bag',
    group: 'Shrooms',
    price: '$15',
    shopSlug: 'oscars-warehouse',
    shopName: 'Fungal Phil / Hardware',
    payment: 'Cash / Bank',
    unlockRank: 'Mid-Game (Fungal Phil)',
    patchBadge: 'Shrooms',
    stats: {
      Fungsi: 'Media Inokulasi Spora',
      Pasangan: 'Spore Syringe + Spawn Station',
    },
    summary:
      'Kantong biji-bijian steril yang berfungsi sebagai media awal pertumbuhan miselium setelah disuntik Spore Syringe.',
    details: [
      'Setelah diinokulasi di Mushroom Spawn Station, Grain Bag berubah menjadi Shroom Spawn yang siap ditanam ke Mushroom Bed.',
    ],
    tips: [
      'Simpan stok Grain Bag di Storage Closet tepat di sebelah Mushroom Spawn Station.',
    ],
    relatedLinks: [
      { label: 'Alat: Mushroom Spawn Station', to: '/atlas/equipment/mushroom-spawn-station' },
    ],
  },
  {
    slug: 'mushroom-spawn-station',
    name: 'Mushroom Spawn Station',
    group: 'Shrooms',
    price: '$450',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse / Fungal Phil",
    payment: 'Cash',
    unlockRank: 'Mid-Game (Fungal Phil)',
    patchBadge: 'Shrooms',
    stats: {
      Fungsi: 'Inokulasi Spore Syringe + Grain Bag',
      Output: 'Shroom Spawn siap tanam',
    },
    summary:
      'Meja kerja steril untuk menginokulasi Spore Syringe ke dalam Grain Bag menjadi Shroom Spawn siap tanam di Mushroom Bed.',
    details: [
      'Menjadi tahap pertama wajib dalam lini produksi Shrooms.',
      'Cukup 1–2 unit untuk melayani 6–8 Mushroom Bed sekaligus.',
    ],
    tips: [
      'Atur rute Handler dari rak pasokan ke Spawn Station dan dari Spawn Station ke rak Mushroom Bed.',
    ],
    relatedLinks: [
      { label: 'Alat: Mushroom Bed', to: '/atlas/equipment/mushroom-bed' },
      { label: 'Panduan Shrooms', to: '/atlas/guides/shrooms-cultivation' },
    ],
  },
  {
    slug: 'mushroom-bed',
    name: 'Mushroom Bed',
    group: 'Shrooms',
    price: '$250',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Mid-Game (Fungal Phil)',
    patchBadge: 'Shrooms',
    stats: {
      Output: '10 Shrooms / Panen',
      SyaratSuhu: '< 15°C (AC Unit)',
      Operator: 'Botanist',
    },
    summary:
      'Bak budidaya jamur tempat menanam Shroom Spawn di atas Mushroom Substrate. Memerlukan suhu ruangan sejuk (<15°C) dan penyemprotan rutin agar jamur tumbuh maksimal.',
    details: [
      'Dapat dikelola otomatis oleh Botanist sama seperti pot tanaman (menghitung ke dalam kapasitas 8 stasiun per Botanist).',
      'Jauhkan dari lampu tanam atau mesin panas (Lab Oven) agar suhu zona tetap biru/dingin di Thermal Heatmap.',
    ],
    tips: [
      'Dedikasikan 1 ruangan tertutup khusus (seperti Stash & Dash atau lantai bawah Barn) lengkap dengan AC Unit khusus untuk Mushroom Bed.',
    ],
    relatedLinks: [
      { label: 'Alat: AC Unit (Thermal Heatmap)', to: '/atlas/equipment/ac-unit' },
      { label: 'Alat: Mushroom Substrate', to: '/atlas/equipment/mushroom-substrate' },
      { label: 'Produk: Shrooms', to: '/atlas/products/shrooms' },
    ],
  },
  {
    slug: 'mushroom-substrate',
    name: 'Mushroom Substrate',
    group: 'Shrooms',
    price: '$20',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse / Fungal Phil",
    payment: 'Cash',
    unlockRank: 'Mid-Game (Fungal Phil)',
    patchBadge: 'Shrooms',
    stats: {
      Fungsi: 'Media Tanam Mushroom Bed',
      BiayaPerUnit: '$2 / Shroom',
    },
    summary:
      'Substrat nutrisi khusus untuk mengisi Mushroom Bed sebelum menanam Shroom Spawn.',
    details: [
      'Berperan layaknya Soil pada tanaman weed/coca, tetapi khusus diformulasikan untuk miselium jamur.',
    ],
    tips: [
      'Selalu jaga stok Mushroom Substrate di Supply Shelf Botanist agar tidak ada Mushroom Bed yang menganggur.',
    ],
    relatedLinks: [
      { label: 'Alat: Mushroom Bed', to: '/atlas/equipment/mushroom-bed' },
    ],
  },
  {
    slug: 'spray-bottle',
    name: 'Spray Bottle',
    group: 'Shrooms',
    price: '$25',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Mid-Game (Fungal Phil)',
    patchBadge: 'Shrooms',
    stats: {
      Fungsi: 'Menjaga Kelembapan Mushroom Bed',
      IsiUlang: 'Water Tap',
    },
    summary:
      'Botol semprot kabut halus untuk melembapkan Mushroom Bed secara manual. Jamur membutuhkan semprotan kabut, bukan siraman teko air.',
    details: [
      'Diisi ulang dari Water Tap terdekat di dalam properti.',
      'Jika kamu sudah menugaskan Botanist ke Mushroom Bed, Botanist akan menjaga kelembapannya otomatis.',
    ],
    tips: [
      'Simpan 1 Spray Bottle di hotbar saat baru memulai kebun Shrooms pertama di Sweatshop atau Stash & Dash.',
    ],
    relatedLinks: [
      { label: 'Alat: Water Tap', to: '/atlas/equipment/water-tap' },
      { label: 'Panduan Shrooms', to: '/atlas/guides/shrooms-cultivation' },
    ],
  },
  {
    slug: 'ac-unit',
    name: 'AC Unit (Thermal Heatmap)',
    group: 'Shrooms',
    price: '$400',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware / Handy Hank's",
    payment: 'Cash / Bank',
    unlockRank: 'Mid-Game (Shrooms)',
    patchBadge: 'Shrooms',
    stats: {
      TargetSuhu: 'Pendinginan < 15°C',
      Visualisasi: 'Mode Thermal Heatmap',
    },
    summary:
      'Pendingin ruangan wajib untuk budidaya Shrooms! Menurunkan suhu area sekitar di bawah 15°C yang dapat dipantau langsung melalui overlay Thermal Heatmap.',
    details: [
      'Satu AC Unit dapat mendinginkan beberapa Mushroom Bed di ruangan kecil; ruangan besar seperti Barn membutuhkan 2–3 AC Unit.',
      'Sangat penting memisahkan zona AC dingin dari sumber panas seperti Lab Oven dan Grow Light.',
    ],
    tips: [
      'Aktifkan tampilan Thermal Heatmap saat menempatkan AC Unit agar kamu yakin seluruh Mushroom Bed berada di zona biru optimal.',
    ],
    relatedLinks: [
      { label: 'Alat: Mushroom Bed', to: '/atlas/equipment/mushroom-bed' },
      { label: 'Panduan Shrooms', to: '/atlas/guides/shrooms-cultivation' },
    ],
  },

  // =========================================================================
  // LAB & PACKING
  // =========================================================================
  {
    slug: 'chemistry-station',
    name: 'Chemistry Station',
    group: 'Lab & Packing',
    price: '$1.000',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      Fungsi: 'Masak Pseudo + Acid + Phosphorus -> Liquid Meth',
      Operator: 'Chemist',
      Batch: '10 Unit Liquid Meth',
    },
    summary:
      'Stasiun kimia utama untuk memasak Meth. Menggabungkan 1 Pseudo, 1 Acid, dan 1 Phosphorus menjadi Liquid Meth yang siap dipanggang di Lab Oven.',
    details: [
      'Dapat dioperasikan manual dengan mini-game kimia maupun otomatis penuh oleh Chemist.',
      'Rasio ideal: 1 Chemistry Station berpasangan dengan 1 Lab Oven agar tidak ada antrean menunggu.',
    ],
    tips: [
      'Atur destinasi output Chemistry Station langsung mengarah ke Lab Oven di Management Clipboard agar Chemist langsung memindahkannya!',
    ],
    relatedLinks: [
      { label: 'Pasangan: Lab Oven', to: '/atlas/equipment/lab-oven' },
      { label: 'Produk: Meth', to: '/atlas/products/meth' },
      { label: 'Staf: Chemist', to: '/atlas/employees/chemist' },
    ],
  },
  {
    slug: 'lab-oven',
    name: 'Lab Oven',
    group: 'Lab & Packing',
    price: '$1.000',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      Fungsi: 'Panggang Liquid Meth & Cocaine Base',
      Operator: 'Chemist',
      Output: '10 Unit Kristal / Kokain',
    },
    summary:
      'Oven laboratorium multifungsi untuk memanggang Liquid Meth menjadi Crystal Meth sekaligus memanggang Cocaine Base menjadi bubuk Cocaine murni.',
    details: [
      'Menghasilkan 10 unit produk jadi per siklus panggang.',
      'Menghasilkan panas ruangan—jauhkan penempatannya dari zona Mushroom Bed.',
    ],
    tips: [
      'Di pabrik Bungalow, 2 Chemistry Station + 2 Lab Oven pas dikelola oleh tepat 1 orang Chemist (kapasitas 4 mesin).',
    ],
    relatedLinks: [
      { label: 'Pasangan: Chemistry Station', to: '/atlas/equipment/chemistry-station' },
      { label: 'Pasangan: Cauldron', to: '/atlas/equipment/cauldron' },
    ],
  },
  {
    slug: 'cauldron',
    name: 'Cauldron',
    group: 'Lab & Packing',
    price: '$3.000',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Enforcer I',
    stats: {
      Resep: '20 Coca Leaf + 1 Gasoline -> 10 Cocaine Base',
      Operator: 'Chemist',
    },
    summary:
      'Kuali ekstraksi Endgame untuk mengolah 20 daun Coca dan 1 Gasoline menjadi 10 Cocaine Base sebelum dipanggang di Lab Oven.',
    details: [
      'Satu-satunya cara memproduksi Cocaine secara mandiri di Hyland Point.',
      'Kualitas daun Coca yang masuk menentukan kualitas Cocaine Base yang keluar.',
    ],
    tips: [
      'Pastikan Handler menyuplai Gasoline secara otomatis dari Storage Closet/Loading Bay ke Cauldron agar Chemist tidak pernah berhenti bekerja.',
    ],
    relatedLinks: [
      { label: 'Produk: Cocaine', to: '/atlas/products/cocaine' },
      { label: 'Bahan: Gasoline', to: '/atlas/ingredients/gasoline' },
      { label: 'Properti: Docks Warehouse', to: '/atlas/properties/docks-warehouse' },
    ],
  },
  {
    slug: 'mixing-station',
    name: 'Mixing Station Mk1 & Mk2',
    group: 'Lab & Packing',
    price: '$500 (Mk1) / $2.000 (Mk2)',
    shopSlug: 'oscars-warehouse',
    shopName: "Dan's Hardware / Oscar's Warehouse",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat IV (Mk1) / Peddler I (Mk2)',
    stats: {
      Mk1: 'Kapasitas 10, proses manual lebih lambat',
      Mk2: 'Kapasitas 20, proses cepat & ramah otomatisasi',
      Operator: 'Chemist',
    },
    summary:
      'Mesin pencampur produk dasar dengan 16 bahan Gas-Mart untuk menciptakan mutasi efek bernilai tinggi. Versi Mk2 wajib untuk lini otomatis 4–8 bahan.',
    details: [
      'Mixing Station Mk2 memiliki kapasitas tumpukan 20 unit (1 stack penuh) dan durasi proses jauh lebih singkat daripada Mk1.',
      'Untuk resep 8 bahan seperti Cocaine God Mix, rangkai 8 Mixing Station Mk2 secara berurutan (Station 1 -> Station 2 -> ... -> Station 8) dan tugaskan 2 Chemist + Handler pengisi bahan.',
    ],
    tips: [
      'Beri nama rak pasokan sesuai nomor urutan bahan (1–8) di dekat tiap Mixing Station Mk2 agar tidak salah menghubungkan rute Handler!',
    ],
    relatedLinks: [
      { label: 'Staf: Chemist', to: '/atlas/employees/chemist' },
      { label: 'Staf: Handler', to: '/atlas/employees/handler' },
      { label: 'Properti: Barn', to: '/atlas/properties/barn' },
    ],
  },
  {
    slug: 'packaging-station',
    name: 'Packaging Station Mk1 & Mk2',
    group: 'Lab & Packing',
    price: '$100 (Mk1) / $750 (Mk2)',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware / Oscar's Warehouse",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat I (Mk1) / Hoodlum II (Mk2)',
    stats: {
      Kemasan: 'Baggie (1 unit, $1) & Jar (5 unit, $3)',
      Mk2: 'Otomatisasi super cepat & hemat tenaga',
      Operator: 'Handler',
    },
    summary:
      'Meja pengemasan produk ke dalam Baggie ($1/unit) atau Jar ($3 per 5 unit = hemat 40%). Mk2 mempercepat proses packing berkali-kali lipat.',
    details: [
      'Jar ($3 untuk 5 unit) adalah standar wajib untuk penjualan langsung (direct deals) dan pelanggan yang memesan 5–10 unit sekaligus.',
      'Untuk menyuplai 6 Dealer, ganti Packaging Station dengan Brick Press agar biaya kemasan $0.',
    ],
    tips: [
      'Upgrade ke Mk2 begitu kamu pindah ke Sweatshop—waktu yang dihemat sangat terasa.',
    ],
    relatedLinks: [
      { label: 'Upgrade: Brick Press', to: '/atlas/equipment/brick-press' },
      { label: 'Staf: Handler', to: '/atlas/employees/handler' },
    ],
  },
  {
    slug: 'brick-press',
    name: 'Brick Press',
    group: 'Lab & Packing',
    price: '$800',
    shopSlug: 'oscars-warehouse',
    shopName: "Oscar's Warehouse",
    payment: 'Cash',
    unlockRank: 'Bagman V',
    stats: {
      Kapasitas: '20 Unit / 1 Brick',
      BiayaKemasan: '$0 (Gratis permanen)',
      Operator: 'Handler',
    },
    summary:
      'Mesin cetak paling hemat di Late-Game! Memadatkan 20 unit produk menjadi 1 Brick tanpa plastik atau toples sama sekali ($0 biaya kemasan).',
    details: [
      'Khusus digunakan untuk menyuplai 6 Dealer (Benji, Molly, Brad, Jane, Wei, Leo). Dealer secara otomatis memecah Brick menjadi satuan untuk pelanggan mereka.',
      'Juga sangat ideal untuk membawa ratusan unit produk saat memenuhi pesanan borongan Special Customer Groups (v0.4.7).',
    ],
    tips: [
      'Jangan pakai Brick untuk deal eceran 1–3 unit langsung ke NPC biasa—tetap sisakan 1 Packaging Station Mk2 (Jar/Baggie) untuk VIP yang kamu layani sendiri.',
    ],
    relatedLinks: [
      { label: 'Staf: Handler', to: '/atlas/employees/handler' },
      { label: 'Special Groups v0.4.7', to: '/atlas/special-customers/bikers' },
    ],
  },

  // =========================================================================
  // STORAGE & BUILDABLES
  // =========================================================================
  {
    slug: 'storage-closets',
    name: 'Storage Closets (Small / Medium / Large / Huge)',
    group: 'Storage & Buildables',
    price: '$60 / $120 / $220 / $400',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware / Handy Hank's",
    payment: 'Cash / Bank',
    unlockRank: 'Bagman I (Large & Huge)',
    patchBadge: 'v0.4.3',
    stats: {
      Varian: 'Small (4) / Medium (8) / Large (12) / Huge (16 slot)',
      Keunggulan: 'Tertutup rapi, hemat ruang, ramah rute Handler',
    },
    summary:
      'Lemari penyimpanan modern dari update v0.4.3 yang menggantikan rak terbuka yang berantakan. Tersedia hingga ukuran Huge berkapasitas 16 slot penuh (320 item)!',
    details: [
      'Jauh lebih ringkas dan rapi untuk menata bahan baku Gas-Mart, benih, pupuk, dan stok Brick siap kirim.',
      'Sepenuhnya didukung sebagai titik asal/tujuan pada rute Handler dan Supply Shelf Botanist/Chemist.',
    ],
    tips: [
      'Gunakan Huge Storage Closet di samping Loading Bay agar bongkar muat pengiriman Delivery Van (16 slot) langsung masuk dalam satu lemari.',
    ],
    relatedLinks: [
      { label: "Toko: Dan's Hardware", to: '/atlas/shops/dans-hardware' },
      { label: "Toko: Handy Hank's", to: '/atlas/shops/handy-hanks' },
      { label: 'Staf: Handler', to: '/atlas/employees/handler' },
    ],
  },
  {
    slug: 'water-tap',
    name: 'Water Tap',
    group: 'Storage & Buildables',
    price: '$50',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat I',
    stats: {
      Fungsi: 'Sumber Air Teko & Spray Bottle',
      Penempatan: 'Dekat zona Pot / Mushroom Bed',
    },
    summary:
      'Keran air tambahan untuk mengisi Watering Can maupun Spray Bottle dengan cepat tanpa harus berjalan jauh ke kamar mandi properti.',
    details: [
      'Sangat membantu di properti luas seperti Barn dan Docks Warehouse agar rute jalan pemain dan Botanist tetap pendek.',
    ],
    tips: [
      'Pasang minimal 1 Water Tap di dekat setiap blok kebun atau ruangan Shrooms.',
    ],
    relatedLinks: [
      { label: 'Alat: Big Sprinkler', to: '/atlas/equipment/big-sprinkler' },
      { label: 'Alat: Spray Bottle', to: '/atlas/equipment/spray-bottle' },
    ],
  },
  {
    slug: 'management-clipboard',
    name: 'Management Clipboard',
    group: 'Storage & Buildables',
    price: 'Gratis (Alat Bawaan)',
    shopSlug: 'oscars-warehouse',
    shopName: 'Inventori Pemain (Hotkey 9)',
    payment: 'Gratis',
    unlockRank: 'Street Rat I',
    stats: {
      Fungsi: 'Atur Staf, Rute, Resep & Target Mesin',
      Jangkauan: 'Semua Properti',
    },
    summary:
      'Papan manajemen pusat kendali seluruh otomatisasi pabrik. Digunakan untuk menugaskan kasur karyawan, menghubungkan output mesin, rute Handler, dan target kualitas Drying Rack.',
    details: [
      'Klik kanan/kiri pada mesin atau karyawan sambil memegang Management Clipboard untuk melihat alur input-output secara visual.',
      'Wajib dikuasai begitu kamu memiliki Bungalow dengan 5 staf agar tidak ada mesin yang macet.',
    ],
    tips: [
      'Jika karyawan diam saja (idle), selalu cek 3 hal lewat Clipboard: kasur & gaji sudah terisi, rak pasokan terhubung, dan mesin tujuan tidak penuh.',
    ],
    relatedLinks: [
      { label: 'Staf: Botanist', to: '/atlas/employees/botanist' },
      { label: 'Staf: Chemist', to: '/atlas/employees/chemist' },
      { label: 'Staf: Handler', to: '/atlas/employees/handler' },
    ],
  },
  {
    slug: 'filing-cabinet',
    name: 'Filing Cabinet',
    group: 'Storage & Buildables',
    price: '$85',
    shopSlug: 'dans-hardware',
    shopName: "Dan's Hardware / Handy Hank's",
    payment: 'Cash / Bank',
    unlockRank: 'Street Rat II',
    stats: {
      Fungsi: 'Penyimpanan Dokumen & Barang Kecil',
      Gaya: 'Kantor / Markas',
    },
    summary:
      'Lemari arsip kantor yang ringkas untuk menyimpan item cadangan seperti senjata, amunisi, uang tunai cadangan, atau produk pribadi Ninja Parkour.',
    details: [
      'Memakan jejak lantai sangat kecil sehingga pas diletakkan di sudut Sweatshop atau kantor belakang Laundromat/Hyland Medical.',
    ],
    tips: [
      'Pisahkan barang pribadi (amunisi, skateboard cadangan, Ninja Parkour) di Filing Cabinet agar tidak tersentuh rute Handler.',
    ],
    relatedLinks: [
      { label: 'Alat: Storage Closets', to: '/atlas/equipment/storage-closets' },
    ],
  },
  {
    slug: 'floor-buildables',
    name: 'Floor Buildables (Rubber Mats & Persian Rugs)',
    group: 'Storage & Buildables',
    price: '$40 – $350',
    shopSlug: 'handy-hanks',
    shopName: "Handy Hank's / Bleuball's Boutique",
    payment: 'Cash / Bank',
    unlockRank: 'Mid-Game / Uptown',
    patchBadge: 'v0.4.7',
    stats: {
      Varian: 'Industrial Rubber Mats & Luxury Persian Rugs',
      Fungsi: 'Penanda Zona Pabrik & Dekorasi Properti',
    },
    summary:
      'Item lantai baru di update v0.4.7! Rubber Mats membantu memetakan zona kerja di pabrik (jalur Mixing vs Packing), sementara Persian Rugs mempermewah interior Hyland Manor.',
    details: [
      'Dapat dipasang langsung di lantai properti di bawah rak atau koridor berjalan tanpa menghalangi jalur AI karyawan.',
      'Rubber Mats dijual di toko hardware (Handy Hank\'s / Dan\'s), sedangkan Persian Rugs tersedia di butik kelas atas Uptown.',
    ],
    tips: [
      'Gunakan warna/pola Rubber Mats untuk menandai batas radius Big Sprinkler dan koridor bongkar muat Loading Bay.',
    ],
    relatedLinks: [
      { label: "Toko: Handy Hank's", to: '/atlas/shops/handy-hanks' },
      { label: 'Toko: Butik & Furnitur', to: '/atlas/shops/boutiques' },
      { label: 'Properti: Hyland Manor', to: '/atlas/properties/hyland-manor' },
    ],
  },
];

export const VEHICLE_ITEMS: VehicleItem[] = [
  {
    slug: 'cheap-skateboard',
    name: 'Cheap Skateboard',
    kind: 'Skateboard',
    price: '$75',
    shopSlug: 'shred-shack',
    shopName: 'Shred Shack',
    payment: 'Cash / Bank',
    slots: 0,
    speedRating: 'Cepat (1.3x Lari)',
    summary:
      'Papan luncur pemula super murah ($75) untuk memangkas waktu jalan kaki saat mengantar pesanan pertama di Northtown.',
    details: [
      'Bisa langsung dimasukkan ke inventori kapan saja (tidak butuh parkir) dan bebas melewati gang sempit.',
    ],
    tips: [
      'Beli di Hari ke-1 atau ke-2, lalu langsung tabung untuk Golden Skateboard.',
    ],
  },
  {
    slug: 'lightweight-skateboard',
    name: 'Lightweight Skateboard',
    kind: 'Skateboard',
    price: '$500',
    shopSlug: 'shred-shack',
    shopName: 'Shred Shack',
    payment: 'Cash / Bank',
    slots: 0,
    speedRating: 'Lebih Cepat (1.6x Lari)',
    summary:
      'Papan luncur ringan dengan akselerasi responsif dan belokan tajam di trotoar padat Downtown.',
    details: [
      'Alternatif bagus jika $1.500 untuk Golden Skateboard masih terasa berat di minggu pertama.',
    ],
    tips: [
      'Sering kali lebih hemat langsung melompat dari Cheap ($75) ke Golden Skateboard ($1.500).',
    ],
  },
  {
    slug: 'cruiser-offroad-board',
    name: 'Cruiser / Offroad Board',
    kind: 'Skateboard',
    price: '$500 – $850',
    shopSlug: 'shred-shack',
    shopName: 'Shred Shack',
    payment: 'Cash / Bank',
    slots: 0,
    speedRating: 'Stabil di Tanah & Rumput (1.7x)',
    summary:
      'Varian papan beroda besar yang tetap melaju mulus di jalur tanah, taman Suburbia, dan tepi kanal Docks tanpa tersendat.',
    details: [
      'Sangat nyaman untuk menjangkau Dead Drop Fungal Phil di kanal dan jalan setapak menuju Barn.',
    ],
    tips: [
      'Bagus sebagai papan transisi jika sering melintas jalan non-aspal sebelum membeli Golden Skateboard.',
    ],
  },
  {
    slug: 'golden-skateboard',
    name: 'Golden Skateboard',
    kind: 'Skateboard',
    price: '$1.500',
    shopSlug: 'shred-shack',
    shopName: 'Shred Shack',
    payment: 'Cash / Bank',
    slots: 0,
    speedRating: 'Tertinggi Skateboard (2.2x+)',
    summary:
      'Item mobilitas nomor satu di seluruh Schedule I! Kecepatan luar biasa, anti macet, bisa dibawa masuk gedung, dan sangat efektif untuk lolos dari patroli polisi.',
    details: [
      'Walaupun sudah punya mobil mewah sekalipun, Golden Skateboard tetap terpakai sepanjang game hingga Endgame.',
      'Kombinasikan dengan racikan Ninja Parkour (Athletic + Anti-Gravity) untuk berpindah distrik dalam hitungan detik.',
    ],
    tips: [
      'Prioritaskan pembelian Golden Skateboard ($1.500) sebelum membeli mobil pertama!',
    ],
  },
  {
    slug: 'shitbox',
    name: 'Shitbox',
    kind: 'Mobil & Van',
    price: '$5.000',
    shopSlug: 'hyland-auto',
    shopName: 'Hyland Auto',
    payment: 'Bank / Card',
    slots: 5,
    speedRating: 'Sedang',
    summary:
      'Mobil sedan tua paling murah di Hyland Auto dengan bagasi 5 slot. Cukup untuk belanja awal, tetapi kalah telak dari Veeper.',
    details: [
      'Kecepatan puncak rendah dan kapasitas bagasi hanya 5 slot (100 item).',
    ],
    tips: [
      'Sebaiknya lewati Shitbox dan langsung menabung $9.000 untuk Veeper Van (16 slot)!',
    ],
  },
  {
    slug: 'veeper',
    name: 'Veeper (Van)',
    kind: 'Mobil & Van',
    price: '$9.000',
    shopSlug: 'hyland-auto',
    shopName: 'Hyland Auto',
    payment: 'Bank / Card',
    slots: 16,
    speedRating: 'Sedang (Logistik)',
    summary:
      'Kendaraan logistik paling penting di Schedule I! Memiliki bagasi terbesar (16 slot = 320 item), wajib untuk belanja masif Gas-Mart dan distribusi antar pabrik.',
    details: [
      'Kapasitas bagasi 16 slot setara dengan 1 Huge Storage Closet atau 1 kali pengiriman Delivery Van.',
      'Sangat membantu saat memindahkan peralatan dari Sweatshop/Bungalow ke Barn atau Docks Warehouse.',
    ],
    tips: [
      'Beli minimal 1 Veeper secepat mungkin (atau 2 unit untuk parkir permanen sebagai gudang berjalan di luar pabrik).',
    ],
  },
  {
    slug: 'bruiser',
    name: 'Bruiser',
    kind: 'Mobil & Van',
    price: '$12.000',
    shopSlug: 'hyland-auto',
    shopName: 'Hyland Auto',
    payment: 'Bank / Card',
    slots: 5,
    speedRating: 'Cepat & Kokoh',
    summary:
      'SUV bertenaga besar dengan bodi tangguh dan 5 slot bagasi. Nyaman untuk melintasi blokade jalanan dan jalanan berbukit Uptown.',
    details: [
      'Handling mantap di kondisi hujan deras (Dynamic Weather v0.4.4) dibanding sedan biasa.',
    ],
    tips: [
      'Cocok sebagai kendaraan harian jika kamu sudah punya Veeper untuk logistik.',
    ],
  },
  {
    slug: 'dinkler',
    name: 'Dinkler',
    kind: 'Mobil & Van',
    price: '$15.000',
    shopSlug: 'hyland-auto',
    shopName: 'Hyland Auto',
    payment: 'Bank / Card',
    slots: 8,
    speedRating: 'Cepat (Pickup)',
    summary:
      'Truk pikap tangguh berkapasitas 8 slot bagasi—titik tengah terbaik antara kecepatan melaju dan daya angkut logistik.',
    details: [
      'Stabil di jalanan tanah Suburbia menuju Barn serta cukup luas untuk mengangkut satu set lengkap Mixing Station atau pasokan Brick.',
    ],
    tips: [
      'Ideal untuk mengirim pasokan harian ke Special Customers yang tersebar jauh di luar pusat kota.',
    ],
  },
  {
    slug: 'hotbox',
    name: 'Hotbox',
    kind: 'Mobil & Van',
    price: '$20.000',
    shopSlug: 'hyland-auto',
    shopName: 'Hyland Auto',
    payment: 'Bank / Card',
    slots: 6,
    speedRating: 'Cepat',
    summary:
      'Mobil klasik bergaya coupe/wagon dengan 6 slot bagasi dan kecepatan jelajah tinggi untuk melesat antar distrik.',
    details: [
      'Memberikan keseimbangan gaya dan fungsionalitas dengan bagasi lebih lega daripada sedan sport.',
    ],
    tips: [
      'Bagus sebagai kendaraan koleksi di garasi Hyland Manor.',
    ],
  },
  {
    slug: 'hounddog',
    name: 'Hounddog',
    kind: 'Mobil & Van',
    price: '$25.000',
    shopSlug: 'hyland-auto',
    shopName: 'Hyland Auto',
    payment: 'Bank / Card',
    slots: 5,
    speedRating: 'Sangat Cepat',
    summary:
      'Muscle car bertenaga tinggi dengan akselerasi spontan yang cocok untuk kabur cepat dari pengejaran polisi maupun ambush Cartel.',
    details: [
      'Memiliki kecepatan puncak mendekati Cheetah dengan harga jauh lebih terjangkau.',
    ],
    tips: [
      'Hati-hati mengerem saat jalanan basah oleh hujan v0.4.4 karena traksi ban belakang cukup liar.',
    ],
  },
  {
    slug: 'cheetah',
    name: 'Cheetah',
    kind: 'Mobil & Van',
    price: '$40.000',
    shopSlug: 'hyland-auto',
    shopName: 'Hyland Auto',
    payment: 'Bank / Card',
    slots: 4,
    speedRating: 'Tercepat di Hyland Point',
    summary:
      'Supercar Endgame tercepat di Schedule I! Dirancang untuk menembus jalan utama dari Docks Warehouse ke Uptown dalam hitungan detik.',
    details: [
      'Bagasi terbatas 4 slot, sehingga murni dipakai untuk mobilitas cepat, transaksi VIP Late Night, dan status Kingpin.',
    ],
    tips: [
      'Simpan di garasi Hyland Manor bersama Veeper agar kebutuhan logistik dan kecepatan keduanya terpenuhi.',
    ],
  },
];

export const WEAPON_ITEMS: WeaponItem[] = [
  {
    slug: 'baseball-bat',
    name: 'Baseball Bat',
    kind: 'Melee',
    price: '$50',
    shopSlug: 'oscars-warehouse',
    shopName: "Stan's Weapons (Warehouse)",
    payment: 'Cash',
    unlockRank: 'Hoodlum V',
    stats: {
      Damage: 'Menengah (Bisa KO tanpa membunuh)',
      Jarak: 'Melee Dekat',
      KegunaanUtama: 'Knockout Dealer Cartel (-100 Influence)',
    },
    summary:
      'Senjata jarak dekat paling praktis untuk melumpuhkan (KO) dealer Cartel Benzies atau pelanggan agresif tanpa menarik perhatian suara tembakan.',
    details: [
      'Serangan berat (charged swing) mampu menjatuhkan target dengan cepat.',
      'Tidak membutuhkan amunisi dan aman dipakai di gang gelap tanpa memicu seluruh polisi distrik.',
    ],
    tips: [
      'Sangat efektif saat menyergap dealer Benzies dari belakang untuk menurunkan Cartel Influence -100 poin!',
    ],
  },
  {
    slug: 'machete',
    name: 'Machete',
    kind: 'Melee',
    price: '$250',
    shopSlug: 'oscars-warehouse',
    shopName: "Stan's Weapons (Warehouse)",
    payment: 'Cash',
    unlockRank: 'Peddler II',
    stats: {
      Damage: 'Tinggi (Lethal Melee)',
      KecepatanAyun: 'Cepat',
    },
    summary:
      'Golok tajam dengan damage melee tertinggi untuk menghabisi musuh jarak dekat dengan cepat dan senyap.',
    details: [
      'Jauh lebih mematikan daripada Baseball Bat, cocok menghadapi penyergapan (ambush) Cartel di lorong sempit.',
    ],
    tips: [
      'Gabungkan dengan efek Athletic agar kamu bisa bermanuver lincah saat bertarung jarak dekat.',
    ],
  },
  {
    slug: 'revolver',
    name: 'Revolver',
    kind: 'Firearm',
    price: '$1.000',
    shopSlug: 'oscars-warehouse',
    shopName: "Stan's Weapons (Warehouse)",
    payment: 'Cash',
    unlockRank: 'Peddler IV',
    stats: {
      Kapasitas: '6 Peluru (.38)',
      Damage: 'Tinggi per Tembakan',
      Amunisi: 'Revolver Magazine ($10)',
    },
    summary:
      'Pistol api pertama yang tersedia dari Stan di Warehouse. Damage per peluru kuat tetapi kapasitas silinder hanya 6 peluru dan reload cukup lambat.',
    details: [
      'Bagus sebagai pertahanan diri pertama menghadapi ambush Benzies sebelum M1911 terbuka.',
    ],
    tips: [
      'Beli cukup amunisi cadangan dari Stan di malam hari karena toko senjata tutup pukul 6 AM.',
    ],
  },
  {
    slug: 'm1911',
    name: 'M1911',
    kind: 'Firearm',
    price: '$2.500',
    shopSlug: 'oscars-warehouse',
    shopName: "Stan's Weapons (Warehouse)",
    payment: 'Cash',
    unlockRank: 'Hustler III',
    stats: {
      Kapasitas: '7 Peluru',
      Reload: 'Cepat (Magasin)',
      Akurasi: 'Stabil',
    },
    summary:
      'Pistol semi-otomatis andalan Mid-Late Game dengan reload magasin cepat dan kontrol tembakan yang jauh lebih baik dari Revolver.',
    details: [
      'Sangat dapat diandalkan untuk bertahan dari kelompok ambush Cartel yang menyerang dengan senjata api.',
    ],
    tips: [
      'Jika sudah mencapai Endgame/Anniversary progression, pertimbangkan upgrade ke Golden M1911 (v0.4.5).',
    ],
  },
  {
    slug: 'golden-m1911',
    name: 'Golden M1911',
    kind: 'Firearm',
    price: '$7.500',
    shopSlug: 'oscars-warehouse',
    shopName: "Stan's Weapons (Warehouse)",
    payment: 'Cash',
    unlockRank: 'Enforcer II',
    patchBadge: 'v0.4.5',
    stats: {
      Akurasi: 'Lebih Tinggi dari M1911 Standar',
      FireRate: 'Lebih Cepat & Presisi',
      Gaya: 'Edisi Emas Anniversary',
    },
    summary:
      'Varian elit berlapis emas dari Anniversary Update v0.4.5! Memiliki akurasi tembakan dan laju tembak (fire rate) lebih tinggi daripada M1911 biasa.',
    details: [
      'Menjadi sidearm paling bergengsi sekaligus paling mematikan untuk mempertahankan wilayah dari anggota The Benzies.',
      'Menggunakan amunisi magasin M1911 yang mudah dibeli di Stan.',
    ],
    tips: [
      'Selalu bawa Golden M1911 saat berpatroli mengecat grafiti atau melintasi perbatasan distrik yang masih dikuasai Benzies.',
    ],
  },
  {
    slug: 'pump-shotgun',
    name: 'Pump Shotgun',
    kind: 'Firearm',
    price: '$5.000',
    shopSlug: 'oscars-warehouse',
    shopName: "Stan's Weapons (Warehouse)",
    payment: 'Cash',
    unlockRank: 'Bagman IV',
    stats: {
      Damage: 'Sangat Tinggi (Jarak Dekat)',
      Peluru: 'Shotgun Shells',
      Fungsi: 'Anti-Ambush & Pertempuran Ruangan',
    },
    summary:
      'Senapan gentel dengan daya hancur jarak dekat paling brutal di game. Mampu melumpuhkan anggota Cartel hanya dalam 1–2 tembakan jarak dekat.',
    details: [
      'Terbaik digunakan ketika disergap kelompok bersenjata di gang sempit atau saat menyerbu markas Benzies.',
    ],
    tips: [
      'Pasangkan Pump Shotgun untuk jarak dekat dan Golden M1911 untuk jarak menengah.',
    ],
  },
  {
    slug: 'rdx-explosives',
    name: 'RDX Improvised Explosives',
    kind: 'Explosive',
    price: 'Misi Cerita / Pasar Gelap',
    shopSlug: 'oscars-warehouse',
    shopName: 'Alur Misi Cartel Benzies',
    payment: 'Cash',
    unlockRank: 'Enforcer / Akhir Konflik Cartel',
    patchBadge: 'v0.4.0',
    stats: {
      Fungsi: 'Menghancurkan Markas Cartel The Benzies',
      Reward: 'Membuka Pembelian Hyland Manor ($250k)',
    },
    summary:
      'Bahan peledak rakitan RDX yang diperkenalkan di update Rival Cartels v0.4.0! Digunakan pada misi klimaks untuk meruntuhkan kekuasaan Cartel The Benzies dan membuka Hyland Manor.',
    details: [
      'Didapatkan melalui rangkaian misi perlawanan terhadap The Benzies setelah pengaruh mereka ditekan di seluruh distrik.',
      'Setelah markas Benzies dihancurkan, properti termegah Hyland Manor ($250.000) akhirnya tersedia untuk dibeli melalui Ray\'s Real Estate.',
    ],
    tips: [
      'Siapkan senjata lengkap (Pump Shotgun + Golden M1911) serta persediaan obat sebelum menjalankan misi peledakan markas Benzies.',
    ],
  },
];
