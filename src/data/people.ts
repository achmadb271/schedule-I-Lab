import type {
  DealerEntry,
  EmployeeEntry,
  SpecialCustomerGroup,
  SupplierEntry,
} from '../types';

export const SUPPLIERS: SupplierEntry[] = [
  {
    slug: 'albert-hoover',
    id: 'albert-hoover',
    name: 'Albert Hoover',
    specialty: 'Benih Weed (OG Kush, Sour Diesel, Green Crack, Granddaddy Purple)',
    deadDropLocation: 'Kotak Dead Drop dinding belakang area Northtown (dekat Dan\'s Hardware)',
    unlockCondition: 'Terbuka otomatis di awal permainan melalui pesan Uncle Nelson.',
    summary:
      'Supplier pertama yang memasok seluruh varietas benih weed. Setelah hubungan mencapai tingkat Loyal, kamu dapat bertemu langsung (Meet-up) dengannya untuk transaksi tanpa limit utang dead drop.',
    supplies: [
      { name: 'OG Kush Seed', price: '$30', note: 'Efek bawaan Calming (+10%), panen 8 bud.' },
      { name: 'Sour Diesel Seed', price: '$35', note: 'Efek bawaan Refreshing (+14%), panen 8 bud.' },
      { name: 'Green Crack Seed', price: '$40', note: 'Adiksi 60% & Energizing (+22%), terbaik Early Game.' },
      { name: 'Granddaddy Purple Seed', price: '$45', note: 'Sedating (+26%), bahan wajib Ninja Parkour.' },
    ],
    tips: [
      'Selalu lunasi utang di Stash Box Albert tepat waktu agar limit kredit meningkat dan opsi Meet-up cepat terbuka.',
      'Fokuskan order pada Green Crack Seed begitu Street Rat V tercapai.',
    ],
  },
  {
    slug: 'shirley-watts',
    id: 'shirley-watts',
    name: 'Shirley Watts',
    specialty: 'Pseudoephedrine (Bahan Baku Meth — Low, Standard, High Quality)',
    deadDropLocation: 'Dead Drop tersembunyi di gang samping area Westville',
    unlockCondition: 'Bangun hubungan ramah dengan pelanggan Westville (seperti Meg Cooley / Jerry Montero) hingga Shirley menghubungi HP kamu.',
    summary:
      'Pemasok utama bahan baku Meth (Pseudo). Kualitas Pseudo yang kamu beli dari Shirley menentukan langsung kualitas akhir Crystal Meth yang keluar dari Lab Oven.',
    supplies: [
      { name: 'Low-Quality Pseudo', price: '$60', note: 'Menghasilkan Meth kualitas Poor (hindari untuk Downtown+).' },
      { name: 'Pseudo (Standard)', price: '$80', note: 'Standar paling seimbang untuk Bungalow & Westville.' },
      { name: 'High-Quality Pseudo', price: '$110', note: 'Menghasilkan Meth kualitas Premium untuk Suburbia & Uptown.' },
    ],
    tips: [
      'Begitu punya arus kas stabil di Barn, beralihlah ke High-Quality Pseudo ($110) agar seluruh pelanggan kelas atas menerima Meth-mu tanpa penolakan.',
      'Beli Acid ($40) dan Phosphorus ($40) dari Oscar\'s Warehouse, karena Shirley hanya menjual Pseudo.',
    ],
  },
  {
    slug: 'fungal-phil',
    id: 'fungal-phil',
    name: 'Fungal Phil',
    specialty: 'Spore Syringe, Grain Bag, & Pasokan Budidaya Shrooms',
    deadDropLocation: 'Dead Drop tersembunyi di belakang Central Gas Station dekat tepi kanal',
    unlockCondition: 'Tingkatkan relasi dengan pelanggan Downtown (terutama Kevin Oakley atau Elizabeth Homley) sampai mereka merekomendasikan Fungal Phil.',
    summary:
      'Supplier nyentrik spesialis psikedelik dari Shrooms Update. Menyediakan Spore Syringe dan perlengkapan inokulasi untuk membangun kebun Shrooms berbiaya super rendah.',
    supplies: [
      { name: 'Spore Syringe', price: '$50', note: 'Disuntik ke Grain Bag di Spawn Station -> hasil 10 Shrooms.' },
      { name: 'Grain Bag', price: '$15', note: 'Media steril inokulasi spora.' },
      { name: 'Mushroom Substrate', price: '$20', note: 'Media tanam untuk Mushroom Bed.' },
    ],
    tips: [
      'Cek kotak drop di balik tembok Central Gas Station dekat kanal air begitu pesan konfirmasi Phil masuk.',
      'Karena modal Shrooms cuma $7/unit, utang Dead Drop Phil sangat cepat lunas hanya dari 1 batch panen.',
    ],
  },
  {
    slug: 'salvador-moreno',
    id: 'salvador-moreno',
    name: 'Salvador Moreno',
    specialty: 'Coca Seed (Bahan Baku Cocaine Endgame)',
    deadDropLocation: 'Dead Drop area Docks (dekat gerbang kontainer pelabuhan)',
    unlockCondition: 'Buka wilayah Docks (turunkan Cartel Influence Benzies <300) lalu bangun relasi baik dengan pelanggan Docks (Mac Cooper / Javier Perez).',
    summary:
      'Supplier Endgame kelas kakap yang memegang pasokan Coca Seed di Hyland Point. Satu biji Coca menghasilkan daun yang dapat diolah menjadi 10 unit Cocaine bernilai hingga $735+ per unit.',
    supplies: [
      { name: 'Coca Seed', price: '$150', note: 'Menghasilkan Coca Leaf -> 20 daun + 1 Gasoline di Cauldron = 10 Cocaine Base.' },
    ],
    tips: [
      'Siapkan minimal 8–12 Air Pot + Full-Spectrum Light + Extra Long-Life Soil sebelum memesan Coca Seed dalam jumlah besar.',
      'Selalu jemur daun Coca di Drying Rack hingga Heavenly agar Cocaine God Mix kamu langsung keluar di kualitas tertinggi!',
    ],
  },
];

export const DEALERS: DealerEntry[] = [
  {
    slug: 'benji',
    id: 'benji',
    name: 'Benji Coleman',
    districtSlug: 'northtown',
    districtName: 'Northtown',
    unlockCost: '$500',
    baseLocation: 'Motel Kamar 2 (sebelah kamar awal pemain)',
    cutPercent: 20,
    recommendedCustomers: [
      'Austin Steiner',
      'Beth Penn',
      'Chloe Bowers',
      'Donna Martin',
      'Kathy Henderson',
      'Kyle Cooley',
      'Ludwig Meyer',
      'Peggy Myers',
    ],
    keepAsVip: [
      { name: 'Jessi Waters', reason: 'Sangat loyal, adiksi cepat naik, dan rutin membeli dalam jumlah besar.' },
      { name: 'Geraldine Poon', reason: 'Budget harian tertinggi di Northtown dan mudah menerima markup harga tinggi.' },
    ],
    summary:
      'Dealer pertama sekaligus yang paling ramah di Northtown. Mengambil komisi standar 20% dan otomatis memecah Jar maupun Brick menjadi eceran.',
    tips: [
      'Rekrut Benji secepatnya ($500) begitu memiliki minimal 4–5 pelanggan aktif di Northtown.',
      'Sisakan slot inventori Benji hanya untuk 1 jenis produk utama (misalnya Green Crack mix) agar stoknya tidak cepat penuh.',
    ],
  },
  {
    slug: 'molly',
    id: 'molly',
    name: 'Molly Presley',
    districtSlug: 'westville',
    districtName: 'Westville',
    unlockCost: '$1.000',
    baseLocation: 'Apartemen dekat Gas-Mart Westville',
    cutPercent: 20,
    recommendedCustomers: [
      'Charles Rowland',
      'Dean Webster',
      'Doris Lubbin',
      'Jerry Montero',
      'Joyce Ball',
      'Keith Wagner',
      'Meg Cooley',
      'Trent Sherman',
    ],
    keepAsVip: [
      { name: 'George Greene', reason: 'Budget belanja terbesar di Westville; jauh lebih cuan dilayani langsung.' },
      { name: 'Kim Delaney', reason: 'Sering memesan paket bernilai tinggi dan responsif pada transaksi malam.' },
    ],
    summary:
      'Dealer kedua yang menguasai Westville. Sangat dekat dengan Bungalow dan Gas-Mart West sehingga mudah disuplai setiap hari.',
    tips: [
      'Begitu produksi Meth di Bungalow jalan, suplai Molly dengan Jar atau Brick Meth 2 bahan agar perputaran tunai meledak.',
      'Pastikan pengaruh Cartel Benzies di Westville sudah ditekan agar dealer tidak sering diganggu.',
    ],
  },
  {
    slug: 'brad',
    id: 'brad',
    name: 'Brad Crosby',
    districtSlug: 'downtown',
    districtName: 'Downtown',
    unlockCost: '$2.000',
    baseLocation: 'Tenda di bawah jembatan utama Downtown',
    cutPercent: 20,
    recommendedCustomers: [
      'Elizabeth Homley',
      'Eugene Buckley',
      'Greg Figgle',
      'Jeff Gilmore',
      'Jennifer Rivera',
      'Kevin Oakley',
      'Lucy Pennington',
      'Philip Wentworth',
    ],
    keepAsVip: [
      { name: 'Louis Fourier', reason: 'Pelanggan elit Downtown dengan budget harian tinggi.' },
      { name: 'Randy Caulfield', reason: 'Sangat menguntungkan bila dilayani sendiri pada jam Curfew / Late Night.' },
    ],
    summary:
      'Dealer strategis di jantung Downtown yang menampung pelanggan kelas menengah-atas. Ideal mulai disuplai produk kualitas Standard hingga Premium.',
    tips: [
      'Prioritaskan mendekati Kevin Oakley dan Elizabeth Homley terlebih dulu untuk membuka akses Fungal Phil (Shrooms) sebelum menugaskan mereka ke Brad.',
      'Suplai Brad menggunakan Brick Meth atau Shrooms agar kamu tidak perlu berkunjung setiap hari.',
    ],
  },
  {
    slug: 'jane',
    id: 'jane',
    name: 'Jane Lucero',
    districtSlug: 'docks',
    districtName: 'Docks',
    unlockCost: '$3.000',
    baseLocation: 'RV terparkir di kawasan pelabuhan Docks',
    cutPercent: 20,
    recommendedCustomers: [
      'Anna Chesterfield',
      'Billy Kramer',
      'Cranky Frank',
      'Genghis Barn',
      'Javier Perez',
      'Lisa Gardener',
      'Mac Cooper',
      'Marco Barone',
    ],
    keepAsVip: [
      { name: 'Melissa Wood', reason: 'VIP Docks dengan budget besar; wajib serahkan Cranky Frank ke Jane karena perangainya agresif.' },
    ],
    summary:
      'Dealer tangguh wilayah pelabuhan Docks. Sangat dekat dengan Oscar\'s Warehouse dan Docks Warehouse.',
    tips: [
      'Wajib assign Cranky Frank ke Jane karena NPC tersebut terkenal agresif dan mudah menyerang jika negosiasi gagal!',
      'Dekati Mac Cooper dan Javier Perez sebelum diserahkan ke Jane untuk mempercepat kontak Salvador Moreno.',
    ],
  },
  {
    slug: 'wei',
    id: 'wei',
    name: 'Wei Long',
    districtSlug: 'suburbia',
    districtName: 'Suburbia',
    unlockCost: '$4.000',
    baseLocation: 'Rumah pinggiran di kawasan perumahan Suburbia',
    cutPercent: 20,
    recommendedCustomers: [
      'Alison Knight',
      'Carl Bundy',
      'Dennis Kennedy',
      'Hank Stevenson',
      'Harold Colt',
      'Jackie Stevenson',
      'Jeremy Wilkinson',
      'Karen Kennedy',
    ],
    keepAsVip: [
      { name: 'Chris Sullivan', reason: 'VIP Suburbia dengan budget belanja paling royal di kawasan perumahan.' },
    ],
    summary:
      'Dealer wilayah Suburbia yang berada dekat dengan properti Barn. Pelanggan Suburbia menuntut kualitas minimal Premium.',
    tips: [
      'Jangan beri Wei produk kualitas Poor/Standard; kirimkan Meth High-Quality atau Cocaine/Weed yang sudah dijemur Premium.',
      'Lokasi Wei sangat dekat dari Barn sehingga mudah dicek saat mengambil uang setoran pagi hari.',
    ],
  },
  {
    slug: 'leo',
    id: 'leo',
    name: 'Leo Rivers',
    districtSlug: 'uptown',
    districtName: 'Uptown',
    unlockCost: '$5.000',
    baseLocation: 'Dekat area gereja dan taman elit Uptown',
    cutPercent: 20,
    recommendedCustomers: [
      'Fiona Hancock',
      'Herbert Bleuball',
      'Jen Heard',
      'Lily Turner',
      'Michael Boog',
      'Pearl Moore',
      'Tobias Wentworth',
      'Walter Cussler',
    ],
    keepAsVip: [
      { name: 'Tobias Wentworth', reason: 'Sultan terbesar Uptown! Layani sendiri saat Late Night (4:00 AM) dengan Cocaine God Mix.' },
      { name: 'Michael Boog', reason: 'Budget harian luar biasa besar dan rela membayar markup 1.4x–1.6x.' },
      { name: 'Pearl Moore', reason: 'Sangat royal dan konsisten memesan produk kualitas Heavenly setiap malam.' },
    ],
    summary:
      'Dealer terakhir di kawasan paling kaya Hyland Point (Uptown). Seluruh pelanggan Uptown meminta kualitas Premium/Heavenly dan memiliki daya beli sangat tinggi.',
    tips: [
      'Walau Leo bisa menampung hingga 8 pelanggan Uptown, sangat disarankan tetap memegang Tobias Wentworth, Michael Boog, dan Pearl Moore secara pribadi agar kamu tidak kehilangan 20% komisi pada transaksi ribuan dolar!',
      'Suplai Leo dengan Brick Cocaine God Mix kualitas Heavenly.',
    ],
  },
];

export const EMPLOYEES: EmployeeEntry[] = [
  {
    slug: 'botanist',
    name: 'Botanist',
    hireCost: '$1.000',
    dailyWage: '$200 / hari',
    capacity: '8 Stasiun (Pot, Drying Rack, atau Mushroom Bed)',
    recruiter: "Manny (Oscar's Warehouse, 6 PM – 6 AM)",
    summary:
      'Staf budidaya otomatis yang menanam benih/spawn, mengisi tanah/substrat, menyiram/menyemprot, memberi pupuk, memanen, dan otomatis memindahkan hasil panen ke Drying Rack.',
    tasks: [
      'Menanam benih Weed, Coca Seed, atau Shroom Spawn dari Supply Shelf.',
      'Menyiram pot (atau menyemprot Mushroom Bed) dan mengaplikasikan PGR / Speed Grow / Fertilizer.',
      'Memanen hasil matang lalu memindahkannya otomatis ke Drying Rack atau rak penyimpanan tujuan.',
    ],
    tips: [
      'Selalu hitung Drying Rack dalam batas 8 stasiun per Botanist (misal: 6 Air Pot + 2 Drying Rack = 8 stasiun pas).',
      'Pasang Big Sprinkler (v0.4.5) di tengah 8 pot agar Botanist tidak kehabisan waktu menyiram manual.',
      'Jangan lupa menempatkan kasur (Bed) dan meletakkan uang gaji di koper kasur agar Botanist mau bekerja.',
    ],
  },
  {
    slug: 'chemist',
    name: 'Chemist',
    hireCost: '$1.500',
    dailyWage: '$300 / hari',
    capacity: '4 Stasiun Mesin',
    recruiter: "Manny (Oscar's Warehouse, 6 PM – 6 AM)",
    summary:
      'Ahli kimia pabrik yang mengoperasikan seluruh mesin berat: Chemistry Station, Lab Oven, Cauldron, dan Mixing Station Mk1/Mk2.',
    tasks: [
      'Memasak Liquid Meth di Chemistry Station lalu memindahkannya ke Lab Oven.',
      'Mengolah Coca Leaf + Gasoline di Cauldron menjadi Cocaine Base lalu memanggangnya di Lab Oven.',
      'Mengoperasikan hingga 4 Mixing Station Mk2 secara berantai untuk resep 4–8 bahan.',
    ],
    tips: [
      'Chemist TIDAK mengambil bahan dari rak penyimpanan umum—kamu wajib mempekerjakan Handler untuk menyuplai bahan ke dalam mesin Chemist!',
      'Untuk resep 8 bahan (God Mix), siapkan tepat 2 Chemist (masing-masing menangani 4 Mixing Station Mk2).',
    ],
  },
  {
    slug: 'handler',
    name: 'Handler',
    hireCost: '$1.000',
    dailyWage: '$200 / hari',
    capacity: '5 Rute Transfer + Stasiun Packing / Brick Press',
    recruiter: "Manny (Oscar's Warehouse, 6 PM – 6 AM)",
    summary:
      'Tulang punggung logistik pabrik! Memindahkan barang antar Loading Bay, Storage Closet, mesin Chemist, sekaligus mengoperasikan Packaging Station & Brick Press.',
    tasks: [
      'Bongkar muat kiriman Delivery Van dari Loading Bay langsung ke Storage Closet.',
      'Menyuplai bahan Gas-Mart ke Mixing Station, Acid/Phosphorus/Pseudo ke Chemistry Station, dan Gasoline ke Cauldron.',
      'Mengoperasikan Packaging Station Mk2 (Baggie/Jar) dan Brick Press (20 unit -> 1 Brick).',
    ],
    tips: [
      'Atur rute transfer dengan rapi via Management Clipboard; hindari jalur bolak-balik terlalu jauh antar lantai.',
      'Di Barn atau Docks Warehouse, 2–3 Handler memastikan lini 8 Mixing Station tidak pernah kehabisan bahan.',
    ],
  },
  {
    slug: 'cleaner',
    name: 'Cleaner',
    hireCost: '$1.000',
    dailyWage: '$100 / hari',
    capacity: 'Hingga 6 Tong Sampah (Trash Can)',
    recruiter: "Manny (Oscar's Warehouse, 6 PM – 6 AM)",
    summary:
      'Petugas kebersihan paling ekonomis ($100/hari) yang menyapu seluruh sampah plastik, kantong tanah, dan botol kosong lalu membuangnya ke dumpster.',
    tasks: [
      'Mengumpulkan sampah berserakan dalam radius setiap Trash Can yang ditugaskan (hingga 6 tong).',
      'Mengemas kantong sampah penuh dan membuangnya otomatis ke tempat sampah luar.',
    ],
    tips: [
      'Selain menjaga estetika pabrik, Cleaner sangat penting untuk menjaga performa FPS tetap mulus pada pabrik besar berdurasi lama!',
      'Letakkan Trash Can di dekat area Pot, Cauldron, dan Packaging Station tempat sampah paling cepat menumpuk.',
    ],
  },
];

export const SPECIAL_CUSTOMER_GROUPS: SpecialCustomerGroup[] = [
  {
    slug: 'hippies',
    id: 'hippies',
    name: 'Hippies (Komunitas Psikedelik)',
    leader: 'Amethyst Pidley',
    meetingSpot: 'Area perkemahan / taman terbuka pinggiran Northtown–Suburbia',
    bulkVolume: '40 – 90+ unit / pesanan borongan',
    preferredProducts: ['Shrooms', 'Weed (OG Kush / Granddaddy Purple / Green Crack)'],
    preferredEffectsNote: 'Sangat menyukai efek psikedelik & santai: Euphoric, Glowing, Anti-Gravity, Calming, Zombifying.',
    consoleCommand: 'spawnhippies / triggerdeal hippies',
    summary:
      'Grup pelanggan borongan dari update v0.4.7 yang dipimpin Amethyst Pidley. Sangat gemar memborong Shrooms dan Weed dalam jumlah puluhan unit sekaligus tanpa perlu repot meladeni transaksi eceran satu per satu.',
    strategy: [
      'Siapkan stok Shrooms (resep Battery -> Horse Semen atau Shrinking) atau Green Crack dalam bentuk Brick / tumpukan Jar.',
      'Cocok untuk menguras kelebihan panen kebun Shrooms dalam sekali pertemuan bernilai ribuan dolar.',
      'Selalu bawa tas kosong atau parkir Veeper di dekat titik pertemuan karena pembayaran tunainya sangat besar.',
    ],
  },
  {
    slug: 'party-bus',
    id: 'party-bus',
    name: 'Party Bus (Rombongan Pesta)',
    leader: 'Chad Chaddington',
    meetingSpot: 'Dekat overpass selatan Suburbia / area parkir RV',
    bulkVolume: '60 – 100+ unit / pesanan borongan',
    preferredProducts: ['Cocaine', 'Meth', 'Shrooms'],
    preferredEffectsNote: 'Mencari efek pesta energik dan nyentrik: Energizing, Athletic, Electrifying, Cyclopean, Tropic Thunder.',
    consoleCommand: 'spawnpartybus / triggerdeal partybus',
    summary:
      'Rombongan bus pesta mewah dipimpin Chad Chaddington yang muncul di dekat overpass selatan Suburbia. Membeli stimulan pesta dalam skala besar dengan bayaran premium.',
    strategy: [
      'Gunakan jalur produksi Barn untuk memasok Meth 4–8 bahan atau Cocaine cepat saat Chad mengirim pesan kedatangan Party Bus.',
      'Pastikan kualitas produk minimal Standard–Premium agar seluruh rombongan menerima harga penawaran tanpa menawar turun.',
      'Lakukan pengiriman menjelang malam jika ingin sekaligus memaksimalkan rute bisnis di Suburbia.',
    ],
  },
  {
    slug: 'businessmen',
    id: 'businessmen',
    name: 'Businessmen (Eksekutif Korporat)',
    leader: 'Eksekutif Korporat Uptown',
    meetingSpot: 'Kawasan distrik bisnis Downtown / Uptown',
    bulkVolume: '50 – 110+ unit / pesanan borongan',
    preferredProducts: ['Cocaine', 'Meth (High Quality)'],
    preferredEffectsNote: 'Menuntut kualitas Premium/Heavenly dengan efek fokus & prestise: Thought-Provoking, Electrifying, Shrinking, Long Faced.',
    consoleCommand: 'spawnbusinessmen / triggerdeal businessmen',
    summary:
      'Kelompok eksekutif berdasi dari kawasan bisnis yang rela membayar harga tertinggi untuk Cocaine dan Meth berkualitas tinggi dalam volume besar.',
    strategy: [
      'Jangan pernah membawa produk kualitas Trash atau Poor ke rombongan ini—siapkan Cocaine God Mix kualitas Heavenly.',
      'Transaksi dengan Businessmen adalah sumber pemasukan tercepat untuk membiayai Hyland Medical ($75.000) dan Hyland Manor ($250.000).',
      'Segera cuci hasil tunai dari deal ini melalui seluruh 5 bisnis cuci uang (hingga $30.000/hari).',
    ],
  },
  {
    slug: 'bikers',
    id: 'bikers',
    name: 'Bikers (Geng Motor Hyland)',
    leader: 'Butch Malone / Bob Harley',
    meetingSpot: 'Area gudang Docks & jalan lingkar pinggiran kota',
    bulkVolume: '80 – 120+ unit / pesanan borongan',
    preferredProducts: ['Meth', 'Cocaine', 'Weed'],
    preferredEffectsNote: 'Menyukai stimulan keras dan efek ekstrem: Spicy, Zombifying, Tropic Thunder, Electrifying, Athletic.',
    consoleCommand: 'spawnbikers / triggerdeal bikers',
    summary:
      'Geng motor besar yang dipimpin Butch Malone dan Bob Harley! Memesan volume terbesar di antara semua grup v0.4.7 (bisa mencapai 120+ unit dalam sehari).',
    strategy: [
      'Bawa stok dalam bentuk Brick (6 Brick = 120 unit!) menggunakan Veeper Van atau Dinkler agar inventori tidak kewalahan.',
      'Selalu bawa senjata (Golden M1911 / Pump Shotgun) untuk berjaga-jaga dari ambush Cartel di perjalanan menuju lokasi Docks.',
      'Gunakan pabrik Docks Warehouse dan Barn secara paralel untuk menjaga pasokan bagi Bikers tanpa mengosongkan stok 6 Dealer.',
    ],
  },
];
