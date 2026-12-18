import type { Ingredient } from '../types';

export const INGREDIENTS: Ingredient[] = [
  {
    slug: 'cuke',
    name: 'Cuke',
    cost: 2,
    baseEffect: 'Energizing',
    unlockRankId: 'street-rat',
    unlockRankLabel: 'Street Rat I',
    summary:
      'Minuman soda paling murah ($2) dan paling serbaguna di seluruh game. Kunci utama untuk mengubah Gingeritis -> Thought-Provoking, Foggy -> Cyclopean, dan Toxic -> Euphoric.',
    reactions: {
      Toxic: 'Euphoric',
      Slippery: 'Munchies',
      Sneaky: 'Paranoia',
      Foggy: 'Cyclopean',
      Gingeritis: 'Thought-Provoking',
      Munchies: 'Athletic',
      Euphoric: 'Laxative',
    },
  },
  {
    slug: 'banana',
    name: 'Banana',
    cost: 2,
    baseEffect: 'Gingeritis',
    unlockRankId: 'street-rat',
    unlockRankLabel: 'Street Rat I',
    summary:
      'Bahan awal termurah ($2) bersama Cuke. Mengubah Energizing menjadi Thought-Provoking (+44%) dan menyelamatkan Smelly menjadi Anti-Gravity (+54%).',
    reactions: {
      Energizing: 'Thought-Provoking',
      Calming: 'Sneaky',
      Toxic: 'Smelly',
      'Long Faced': 'Refreshing',
      Cyclopean: 'Thought-Provoking',
      Disorienting: 'Focused',
      Focused: 'Seizure-Inducing',
      Paranoia: 'Jennerising',
      Smelly: 'Anti-Gravity',
    },
  },
  {
    slug: 'paracetamol',
    name: 'Paracetamol',
    cost: 3,
    baseEffect: 'Sneaky',
    unlockRankId: 'street-rat',
    unlockRankLabel: 'Street Rat I',
    summary:
      'Obat pereda nyeri murah ($3) dengan jangkauan mutasi luas. Sangat krusial untuk mengubah Munchies -> Anti-Gravity (+54%) dan Toxic -> Tropic Thunder (+46%).',
    reactions: {
      Energizing: 'Paranoia',
      Calming: 'Slippery',
      Toxic: 'Tropic Thunder',
      Spicy: 'Bright-Eyed',
      Glowing: 'Toxic',
      Foggy: 'Calming',
      Munchies: 'Anti-Gravity',
      Paranoia: 'Balding',
      Electrifying: 'Athletic',
      Focused: 'Gingeritis',
    },
  },
  {
    slug: 'donut',
    name: 'Donut',
    cost: 3,
    baseEffect: 'Calorie-Dense',
    unlockRankId: 'street-rat',
    unlockRankLabel: 'Street Rat I',
    summary:
      'Donat manis ($3) dengan efek dasar Calorie-Dense (+28%). Waspada: menggabungkan Donut dengan Calorie-Dense memicu efek berbahaya Explosive!',
    reactions: {
      'Calorie-Dense': 'Explosive',
      Balding: 'Sneaky',
      'Anti-Gravity': 'Slippery',
      Jennerising: 'Gingeritis',
      Focused: 'Euphoric',
      Shrinking: 'Energizing',
    },
  },
  {
    slug: 'viagor',
    name: 'Viagor',
    cost: 4,
    baseEffect: 'Tropic Thunder',
    unlockRankId: 'hoodlum',
    unlockRankLabel: 'Hoodlum II',
    summary:
      'Salah satu bahan dengan rasio harga-ke-pengali terbaik di game! Hanya $4 tetapi langsung memberikan efek Sultan Tropic Thunder (+46%).',
    reactions: {
      Athletic: 'Sneaky',
      Euphoric: 'Bright-Eyed',
      Laxative: 'Calming',
      Disorienting: 'Toxic',
    },
  },
  {
    slug: 'mouth-wash',
    name: 'Mouth Wash',
    cost: 4,
    baseEffect: 'Balding',
    unlockRankId: 'hoodlum',
    unlockRankLabel: 'Hoodlum III',
    summary:
      'Obat kumur ($4) yang menjadi shortcut terbaik mengubah Calming (OG Kush) langsung menjadi Anti-Gravity (+54%), serta menetralkan Explosive.',
    reactions: {
      Calming: 'Anti-Gravity',
      'Calorie-Dense': 'Sneaky',
      Explosive: 'Sedating',
      Focused: 'Jennerising',
    },
  },
  {
    slug: 'flu-medicine',
    name: 'Flu Medicine',
    cost: 5,
    baseEffect: 'Sedating',
    unlockRankId: 'hoodlum',
    unlockRankLabel: 'Hoodlum IV',
    summary:
      'Sirup flu ($5) dengan efek Sedating (+26%). Berguna untuk memicu Bright-Eyed (+40%) dari Calming dan mengubah Laxative menjadi Euphoric.',
    reactions: {
      Calming: 'Bright-Eyed',
      Athletic: 'Munchies',
      'Thought-Provoking': 'Gingeritis',
      Cyclopean: 'Foggy',
      Munchies: 'Slippery',
      Laxative: 'Euphoric',
      Euphoric: 'Toxic',
      Focused: 'Calming',
      Electrifying: 'Refreshing',
      Shrinking: 'Paranoia',
    },
  },
  {
    slug: 'gasoline',
    name: 'Gasoline',
    cost: 5,
    baseEffect: 'Toxic',
    unlockRankId: 'hoodlum',
    unlockRankLabel: 'Hoodlum V',
    summary:
      'Selain wajib dipakai di Cauldron untuk memproduksi Cocaine, Gasoline ($5) adalah katalis rantai panjang yang mengubah Sneaky -> Tropic Thunder dan Disorienting -> Glowing.',
    reactions: {
      Gingeritis: 'Smelly',
      Jennerising: 'Sneaky',
      Sneaky: 'Tropic Thunder',
      Munchies: 'Sedating',
      Energizing: 'Euphoric',
      Euphoric: 'Spicy',
      Laxative: 'Foggy',
      Disorienting: 'Glowing',
      Paranoia: 'Calming',
      Electrifying: 'Disorienting',
      Shrinking: 'Focused',
    },
  },
  {
    slug: 'energy-drink',
    name: 'Energy Drink',
    cost: 6,
    baseEffect: 'Athletic',
    unlockRankId: 'peddler',
    unlockRankLabel: 'Peddler I',
    summary:
      'Kunci untuk memicu efek termahal di Schedule I: Focused + Energy Drink -> Shrinking (+60%)! Juga menjadi bahan utama racikan Ninja Parkour dan Electrifying.',
    reactions: {
      Sedating: 'Munchies',
      Euphoric: 'Energizing',
      Spicy: 'Euphoric',
      'Tropic Thunder': 'Sneaky',
      Glowing: 'Disorienting',
      Foggy: 'Laxative',
      Disorienting: 'Electrifying',
      Schizophrenic: 'Balding',
      Focused: 'Shrinking',
    },
  },
  {
    slug: 'motor-oil',
    name: 'Motor Oil',
    cost: 6,
    baseEffect: 'Slippery',
    unlockRankId: 'peddler',
    unlockRankLabel: 'Peddler II',
    summary:
      'Oli mesin ($6) yang membuka resep Endgame Cocaine God Mix ($735). Juga mampu menyulap Paranoia yang zonk langsung menjadi Anti-Gravity (+54%).',
    reactions: {
      Energizing: 'Munchies',
      Foggy: 'Toxic',
      Euphoric: 'Sedating',
      Paranoia: 'Anti-Gravity',
      Munchies: 'Schizophrenic',
    },
  },
  {
    slug: 'mega-bean',
    name: 'Mega Bean',
    cost: 7,
    baseEffect: 'Foggy',
    unlockRankId: 'peddler',
    unlockRankLabel: 'Peddler III',
    summary:
      'Bahan wajib di hampir semua resep profit tinggi! Mengubah Energizing -> Cyclopean (+56%), Calming -> Glowing (+48%), dan Seizure-Inducing -> Focused.',
    reactions: {
      Energizing: 'Cyclopean',
      Calming: 'Glowing',
      Sneaky: 'Calming',
      Jennerising: 'Paranoia',
      Athletic: 'Laxative',
      Slippery: 'Toxic',
      'Thought-Provoking': 'Energizing',
      'Seizure-Inducing': 'Focused',
      Focused: 'Disorienting',
      Shrinking: 'Electrifying',
    },
  },
  {
    slug: 'chili',
    name: 'Chili',
    cost: 7,
    baseEffect: 'Spicy',
    unlockRankId: 'peddler',
    unlockRankLabel: 'Peddler IV',
    summary:
      'Cabai pedas ($7) dengan efek dasar Spicy (+38%). Dapat mengubah Laxative menjadi Long Faced (+52%) dan Sneaky menjadi Bright-Eyed (+40%).',
    reactions: {
      Athletic: 'Euphoric',
      'Anti-Gravity': 'Tropic Thunder',
      Sneaky: 'Bright-Eyed',
      Munchies: 'Toxic',
      Laxative: 'Long Faced',
      Shrinking: 'Refreshing',
    },
  },
  {
    slug: 'battery',
    name: 'Battery',
    cost: 8,
    baseEffect: 'Bright-Eyed',
    unlockRankId: 'peddler',
    unlockRankLabel: 'Peddler V',
    summary:
      'Satu-satunya bahan yang memicu Zombifying (+58%) dari Euphoric! Juga mengubah Cyclopean -> Glowing dan Munchies -> Tropic Thunder.',
    reactions: {
      Munchies: 'Tropic Thunder',
      Euphoric: 'Zombifying',
      Electrifying: 'Euphoric',
      Laxative: 'Calming',
      Cyclopean: 'Glowing',
      Shrinking: 'Munchies',
    },
  },
  {
    slug: 'iodine',
    name: 'Iodine',
    cost: 8,
    baseEffect: 'Jennerising',
    unlockRankId: 'hustler',
    unlockRankLabel: 'Hustler I',
    summary:
      'Larutan yodium ($8) berefek dasar Jennerising (+42%). Menjadi pembuka jalur Mini-Mode Shrinking pada Shrooms (Euphoric -> Seizure-Inducing -> Focused -> Shrinking).',
    reactions: {
      Calming: 'Balding',
      Toxic: 'Sneaky',
      Foggy: 'Paranoia',
      'Calorie-Dense': 'Gingeritis',
      Euphoric: 'Seizure-Inducing',
      Refreshing: 'Thought-Provoking',
    },
  },
  {
    slug: 'addy',
    name: 'Addy',
    cost: 9,
    baseEffect: 'Thought-Provoking',
    unlockRankId: 'hustler',
    unlockRankLabel: 'Hustler II',
    summary:
      'Pil stimulan ($9) dengan efek langsung Thought-Provoking (+44%). Mampu memutasi Long Faced menjadi Electrifying (+50%) dan menetralkan Explosive.',
    reactions: {
      Sedating: 'Gingeritis',
      'Long Faced': 'Electrifying',
      Glowing: 'Refreshing',
      Foggy: 'Energizing',
      Explosive: 'Euphoric',
    },
  },
  {
    slug: 'horse-semen',
    name: 'Horse Semen',
    cost: 9,
    baseEffect: 'Long Faced',
    unlockRankId: 'hustler',
    unlockRankLabel: 'Hustler III',
    summary:
      'Bahan penutup (finisher) termahal ($9) sekaligus paling dicari di Late-Game. Langsung memberi Long Faced (+52%) dan meng-upgrade Thought-Provoking -> Electrifying (+50%).',
    reactions: {
      'Anti-Gravity': 'Calming',
      Gingeritis: 'Refreshing',
      'Thought-Provoking': 'Electrifying',
    },
  },
];

export const INGREDIENT_MAP: Record<string, Ingredient> = Object.fromEntries(
  INGREDIENTS.map((i) => [i.name, i])
);

export function getIngredientBySlug(slug: string): Ingredient | undefined {
  const normalized = slug.toLowerCase();
  return INGREDIENTS.find(
    (i) => i.slug === normalized || i.name.toLowerCase() === normalized
  );
}
