import type { EffectInfo } from '../types';

export const EFFECTS: Record<string, EffectInfo> = {
  Shrinking: {
    slug: 'shrinking',
    name: 'Shrinking',
    mult: 0.60,
    tier: 'Sultan',
    desc: 'Ukuran tubuh mengecil drastis (pengali harga tertinggi di game).',
    gameplayNote:
      'Efek dengan pengali tertinggi (+60%). Cara paling praktis memicunya adalah mengubah Focused + Energy Drink -> Shrinking. Jika dikonsumsi pemain, hitbox mengecil sehingga bisa menyelinap di celah sempit.',
  },
  Zombifying: {
    slug: 'zombifying',
    name: 'Zombifying',
    mult: 0.58,
    tier: 'Sultan',
    desc: 'Kulit berubah hijau pucat dengan gestur seperti zombi.',
    gameplayNote:
      'Pengali tertinggi kedua (+58%). Dipicu melalui reaksi Euphoric + Battery. Sangat mudah didapat pada Shrooms karena efek bawaannya langsung Euphoric.',
  },
  Cyclopean: {
    slug: 'cyclopean',
    name: 'Cyclopean',
    mult: 0.56,
    tier: 'Sultan',
    desc: 'Kedua mata menyatu menjadi satu mata besar di tengah dahi.',
    gameplayNote:
      'Andalan profit Mid-Game (+56%) karena super mudah dipicu: Energizing + Mega Bean (atau Foggy + Cuke). Menjadi pilar utama resep Green Crack & Meth 2 bahan.',
  },
  'Anti-Gravity': {
    slug: 'anti-gravity',
    name: 'Anti-Gravity',
    mult: 0.54,
    tier: 'Sultan',
    desc: 'Gravitasi tubuh menurun drastis sehingga bisa melompat tinggi dan melayang.',
    gameplayNote:
      'Selain bernilai jual sangat tinggi (+54%), efek ini sangat krusial untuk mobilitas pribadi (kombo Ninja Parkour) agar bisa melompati pagar, gedung, dan blokade polisi.',
  },
  'Long Faced': {
    slug: 'long-faced',
    name: 'Long Faced',
    mult: 0.52,
    tier: 'Sultan',
    desc: 'Leher dan struktur wajah memanjang secara ekstrem.',
    gameplayNote:
      'Efek dasar langsung dari Horse Semen ($9) atau hasil mutasi Laxative + Chili. Pengali +52% menjadikannya salah satu penutup (finisher) terbaik untuk resep Late-Game.',
  },
  Electrifying: {
    slug: 'electrifying',
    name: 'Electrifying',
    mult: 0.50,
    tier: 'Sultan',
    desc: 'Percikan listrik biru menyambar di sekitar tubuh pengguna.',
    gameplayNote:
      'Pengali tepat +50%. Dapat dipicu lewat Thought-Provoking + Horse Semen, Long Faced + Addy, atau Disorienting + Energy Drink. Favorit banyak pelanggan kelas atas.',
  },
  Glowing: {
    slug: 'glowing',
    name: 'Glowing',
    mult: 0.48,
    tier: 'Sultan',
    desc: 'Seluruh tubuh memancarkan cahaya hijau neon di malam hari.',
    gameplayNote:
      'Mudah dicapai lewat Calming + Mega Bean atau Cyclopean + Battery. Hati-hati: jangan tambahkan Paracetamol setelah Glowing karena akan rusak menjadi Toxic (0%).',
  },
  'Tropic Thunder': {
    slug: 'tropic-thunder',
    name: 'Tropic Thunder',
    mult: 0.46,
    tier: 'Sultan',
    desc: 'Pigmen kulit berubah drastis menjadi sangat gelap.',
    gameplayNote:
      'Efek Sultan paling murah karena merupakan efek bawaan langsung dari Viagor ($4), juga bisa muncul dari Sneaky + Gasoline atau Toxic + Paracetamol.',
  },
  'Thought-Provoking': {
    slug: 'thought-provoking',
    name: 'Thought-Provoking',
    mult: 0.44,
    tier: 'Menengah',
    desc: 'Ukuran kepala membesar seperti pemikir jenius.',
    gameplayNote:
      'Efek bawaan Addy ($9), namun jauh lebih hemat jika dipicu dari Energizing + Banana (modal cuma $4 di Meth!). Bisa di-upgrade lagi ke Electrifying (+50%) dengan Horse Semen.',
  },
  Jennerising: {
    slug: 'jennerising',
    name: 'Jennerising',
    mult: 0.42,
    tier: 'Menengah',
    desc: 'Mengubah fitur wajah dan tampilan karakter secara mencolok.',
    gameplayNote:
      'Efek dasar Iodine ($8) atau hasil mutasi Paranoia + Banana / Focused + Mouth Wash. Nilai jual stabil +42% tanpa penalti mekanik.',
  },
  'Bright-Eyed': {
    slug: 'bright-eyed',
    name: 'Bright-Eyed',
    mult: 0.40,
    tier: 'Menengah',
    desc: 'Kedua mata bersinar terang layaknya lampu senter.',
    gameplayNote:
      'Efek bawaan Battery ($8) sekaligus hasil Calming + Flu Medicine atau Sneaky + Chili. Berguna jika dikonsumsi saat malam hari untuk menerangi gang gelap tanpa senter.',
  },
  Spicy: {
    slug: 'spicy',
    name: 'Spicy',
    mult: 0.38,
    tier: 'Menengah',
    desc: 'Kepala pengguna menyemburkan api dan asap panas.',
    gameplayNote:
      'Efek bawaan Chili ($7) atau hasil Euphoric + Gasoline. Hati-hati dengan Paracetamol karena Spicy + Paracetamol hanya naik tipis ke Bright-Eyed (+40%).',
  },
  Foggy: {
    slug: 'foggy',
    name: 'Foggy',
    mult: 0.36,
    tier: 'Menengah',
    desc: 'Memunculkan kabut tebal di sekitar tubuh pengguna.',
    gameplayNote:
      'Efek bawaan Mega Bean ($7). Selain bernilai +36%, Foggy bisa di-upgrade dengan Cuke menjadi Cyclopean (+56%). Jangan campur dengan Motor Oil karena akan turun jadi Toxic.',
  },
  Slippery: {
    slug: 'slippery',
    name: 'Slippery',
    mult: 0.34,
    tier: 'Menengah',
    desc: 'Pijakan menjadi licin seperti meluncur di atas es.',
    gameplayNote:
      'Efek bawaan Motor Oil ($6) atau Calming + Paracetamol. Pada beberapa resep God Mix, Motor Oil dipakai di langkah 1 sebagai pemicu rantai mutasi panjang.',
  },
  Athletic: {
    slug: 'athletic',
    name: 'Athletic',
    mult: 0.32,
    tier: 'Menengah',
    desc: 'Kecepatan berlari meningkat secara drastis.',
    gameplayNote:
      'Efek bawaan Energy Drink ($6) atau hasil Munchies + Cuke. Wajib ada pada racikan pribadi agar bisa berlari lebih kencang dari kejaran polisi maupun anggota Cartel.',
  },
  Balding: {
    slug: 'balding',
    name: 'Balding',
    mult: 0.30,
    tier: 'Menengah',
    desc: 'Seluruh rambut rontok seketika hingga kepala botak licin.',
    gameplayNote:
      'Efek dasar Mouth Wash ($4) atau hasil Paranoia + Paracetamol / Schizophrenic + Energy Drink. Cocok menyelamatkan racikan yang terlanjur kena Paranoia.',
  },
  'Calorie-Dense': {
    slug: 'calorie-dense',
    name: 'Calorie-Dense',
    mult: 0.28,
    tier: 'Dasar',
    desc: 'Proporsi tubuh melebar dan tampak jauh lebih gemuk.',
    gameplayNote:
      'Efek bawaan Donut ($3). Peringatan keras: jangan pernah campurkan Donut dua kali berturut-turut karena Calorie-Dense + Donut berubah menjadi Explosive!',
  },
  Sedating: {
    slug: 'sedating',
    name: 'Sedating',
    mult: 0.26,
    tier: 'Dasar',
    desc: 'Gerakan melambat dengan sensasi visual tenang dan berat.',
    gameplayNote:
      'Efek bawaan Granddaddy Purple dan Flu Medicine ($5). Menjadi batu loncatan resep Ninja Parkour (Sedating + Energy Drink -> Munchies -> Anti-Gravity).',
  },
  Sneaky: {
    slug: 'sneaky',
    name: 'Sneaky',
    mult: 0.24,
    tier: 'Dasar',
    desc: 'Mengurangi jarak deteksi polisi dan patroli malam.',
    gameplayNote:
      'Efek dasar Paracetamol ($3). Sangat bermanfaat untuk transaksi di dekat pos polisi atau saat berburu grafiti di wilayah Cartel Benzies.',
  },
  Energizing: {
    slug: 'energizing',
    name: 'Energizing',
    mult: 0.22,
    tier: 'Dasar',
    desc: 'Kecepatan gerak dan stamina meningkat ringan.',
    gameplayNote:
      'Efek bawaan Green Crack dan Cuke ($2). Salah satu efek transisi paling fleksibel karena bisa berubah menjadi Cyclopean (Mega Bean) atau Thought-Provoking (Banana).',
  },
  Gingeritis: {
    slug: 'gingeritis',
    name: 'Gingeritis',
    mult: 0.20,
    tier: 'Dasar',
    desc: 'Warna rambut berubah menjadi merah oranye cerah.',
    gameplayNote:
      'Efek dasar Banana ($2). Jika digabung Cuke akan naik tajam menjadi Thought-Provoking (+44%), menjadikannya combo termurah di seluruh game.',
  },
  Euphoric: {
    slug: 'euphoric',
    name: 'Euphoric',
    mult: 0.18,
    tier: 'Dasar',
    desc: 'Memicu rasa bahagia intens dan senyum lebar.',
    gameplayNote:
      'Efek bawaan Shrooms dan hasil Toxic + Cuke. Merupakan gerbang emas menuju Zombifying (+58%) saat dicampur dengan Battery.',
  },
  Refreshing: {
    slug: 'refreshing',
    name: 'Refreshing',
    mult: 0.14,
    tier: 'Dasar',
    desc: 'Memberikan sensasi segar ringan pada pengguna.',
    gameplayNote:
      'Efek bawaan Sour Diesel. Bisa langsung dinaikkan menjadi Thought-Provoking (+44%) menggunakan Iodine.',
  },
  Calming: {
    slug: 'calming',
    name: 'Calming',
    mult: 0.10,
    tier: 'Dasar',
    desc: 'Memberikan ketenangan ringan dengan pengali dasar +10%.',
    gameplayNote:
      'Efek bawaan OG Kush. Nilai jualnya kecil, namun sangat kaya cabang mutasi: Mouth Wash (Anti-Gravity +54%), Mega Bean (Glowing +48%), Flu Medicine (Bright-Eyed +40%).',
  },
  Focused: {
    slug: 'focused',
    name: 'Focused',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Ketajaman visual meningkat, tetapi pengali harga 0%.',
    gameplayNote:
      'Jangan jual produk yang masih menyisakan Focused. Gunakan sebagai jembatan menuju Shrinking (+60%) dengan menambahkan Energy Drink!',
  },
  Munchies: {
    slug: 'munchies',
    name: 'Munchies',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Rasa lapar berlebih dengan pengali harga 0%.',
    gameplayNote:
      'Efek transisi super berguna: Paracetamol mengubahnya menjadi Anti-Gravity (+54%), Battery mengubahnya menjadi Tropic Thunder (+46%), dan Cuke mengubahnya menjadi Athletic (+32%).',
  },
  Toxic: {
    slug: 'toxic',
    name: 'Toxic',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Menyebabkan mual dan muntah (pengali harga 0%).',
    gameplayNote:
      'Efek bawaan Gasoline ($5). Sangat krusial dalam rantai resep besar: Paracetamol mengubah Toxic menjadi Tropic Thunder (+46%), sementara Cuke mengubahnya menjadi Euphoric -> Zombifying.',
  },
  Explosive: {
    slug: 'explosive',
    name: 'Explosive',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Pengguna meledak sesaat setelah mengonsumsi! Nilai jual $0 dan sangat berbahaya.',
    gameplayNote:
      'Terbentuk dari Calorie-Dense + Donut. Akan membunuh NPC (atau diri sendiri) dan membuat pelanggan tidak bisa memesan sementara waktu. Netralkan dengan Mouth Wash (Sedating) atau Addy (Euphoric).',
    danger: true,
  },
  Laxative: {
    slug: 'laxative',
    name: 'Laxative',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Efek pencahar mendadak tanpa nilai jual tambahan.',
    gameplayNote:
      'Bisa diselamatkan secara spektakuler dengan Chili: Laxative + Chili langsung berubah menjadi Long Faced (+52%)!',
  },
  Paranoia: {
    slug: 'paranoia',
    name: 'Paranoia',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Pengguna merasa terus diawasi dan gelisah (pengali 0%).',
    gameplayNote:
      'Sering muncul secara tidak sengaja dari Energizing + Paracetamol. Ubah segera dengan Motor Oil -> Anti-Gravity (+54%) atau Banana -> Jennerising (+42%).',
  },
  'Seizure-Inducing': {
    slug: 'seizure-inducing',
    name: 'Seizure-Inducing',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Menyebabkan kejang-kejang hebat di tempat (pengali 0%).',
    gameplayNote:
      'Muncul dari Focused + Banana atau Euphoric + Iodine. Dapat diubah menjadi Focused dengan Mega Bean, lalu dilanjut Energy Drink untuk mencetak Shrinking (+60%)!',
  },
  Schizophrenic: {
    slug: 'schizophrenic',
    name: 'Schizophrenic',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Memicu halusinasi suara dan visual acak (pengali 0%).',
    gameplayNote:
      'Terjadi dari Munchies + Motor Oil. Dapat dibersihkan menjadi Balding (+30%) dengan Energy Drink.',
  },
  Disorienting: {
    slug: 'disorienting',
    name: 'Disorienting',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Mengacaukan arah gerak dan orientasi kamera (pengali 0%).',
    gameplayNote:
      'Jembatan mutasi berharga: Energy Drink mengubahnya menjadi Electrifying (+50%), sedangkan Gasoline mengubahnya menjadi Glowing (+48%).',
  },
  Smelly: {
    slug: 'smelly',
    name: 'Smelly',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Mengeluarkan awan bau menyengat di sekitar tubuh (pengali 0%).',
    gameplayNote:
      'Muncul dari Toxic + Banana atau Gingeritis + Gasoline. Jika ditambahkan Banana lagi, Smelly langsung berevolusi menjadi Anti-Gravity (+54%)!',
  },
  Lethal: {
    slug: 'lethal',
    name: 'Lethal',
    mult: 0.00,
    tier: 'Zonk',
    desc: 'Efek fatal yang langsung melumpuhkan pengguna. Hindari untuk dijual.',
    gameplayNote:
      'Efek berbahaya bernilai $0. Jangan dijual ke pelanggan reguler agar reputasi dan alur pesanan harian tidak terganggu.',
    danger: true,
  },
};

export const EFFECT_LIST: EffectInfo[] = Object.values(EFFECTS).sort((a, b) => {
  if (b.mult !== a.mult) return b.mult - a.mult;
  return a.name.localeCompare(b.name);
});

export function getEffectBySlug(slug: string): EffectInfo | undefined {
  const normalized = slug.toLowerCase();
  return EFFECT_LIST.find(
    (e) => e.slug === normalized || e.name.toLowerCase() === normalized
  );
}
