import type { Recipe } from '../types';

export const CURATED_RECIPES: Recipe[] = [
  { id: 'c1',  name: 'OG Kush Early Hemat (3 Bahan)', baseId: 'og-kush', ingredients: ['Banana', 'Cuke', 'Banana'], tier: 'Early', note: 'Modal bahan cuma $6, cocok buat hari-hari pertama di Motel.' },
  { id: 'c2',  name: 'Green Crack Cepat & Praktis (2 Bahan)', baseId: 'green-crack', ingredients: ['Viagor', 'Mega Bean'], tier: 'Early', note: 'Langsung dapat Cyclopean (+56%) & Tropic Thunder (+46%).' },
  { id: 'c3',  name: 'Green Crack Cuan Stabil (4 Bahan)', baseId: 'green-crack', ingredients: ['Cuke', 'Viagor', 'Banana', 'Mega Bean'], tier: 'Mid', note: 'Kombinasi 4 bahan mantap dengan modal ringan.' },
  { id: 'c4',  name: 'OG Kush Cuan Menengah (6 Bahan)', baseId: 'og-kush', ingredients: ['Donut', 'Mouth Wash', 'Cuke', 'Banana', 'Viagor', 'Flu Medicine'], tier: 'Mid', note: 'Racikan 6 bahan populer untuk menaikkan margin OG Kush.' },
  { id: 'c5',  name: 'OG Kush Max Profit (8 Bahan)', baseId: 'og-kush', ingredients: ['Horse Semen', 'Paracetamol', 'Gasoline', 'Cuke', 'Mega Bean', 'Paracetamol', 'Mega Bean', 'Battery'], tier: 'Late', note: 'Racikan 8 bahan penuh untuk OG Kush otomatis.' },
  { id: 'c6',  name: 'Granddaddy Purple "Ninja Parkour"', baseId: 'granddaddy-purple', ingredients: ['Energy Drink', 'Paracetamol'], tier: 'Personal', isUtility: true, note: 'Pakai sendiri! Lari cepat (Athletic) + Loncat tinggi (Anti-Gravity) + Sneaky.' },
  { id: 'c7',  name: 'Meth Super Hemat Awal (2 Bahan)', baseId: 'meth', ingredients: ['Banana', 'Cuke'], tier: 'Early', note: 'Modal bahan cuma $4, langsung dapat Thought-Provoking (+44%).' },
  { id: 'c8',  name: 'Meth Paling Cuan 2 Bahan', baseId: 'meth', ingredients: ['Cuke', 'Mega Bean'], tier: 'Mid', note: 'Wajib Cuke dulu baru Mega Bean! Hasil: Cyclopean (+56%) & Foggy.' },
  { id: 'c9',  name: 'Meth Horse Semen (2 Bahan)', baseId: 'meth', ingredients: ['Viagor', 'Horse Semen'], tier: 'Mid', note: 'Profit bersih 2 bahan tertinggi jika Horse Semen sudah terbuka.' },
  { id: 'c10', name: 'Meth Hemat Waktu (3 Bahan)', baseId: 'meth', ingredients: ['Paracetamol', 'Cuke', 'Banana'], tier: 'Mid', note: 'Modal bahan cuma $7 tapi profit bersihnya mantap.' },
  { id: 'c11', name: 'Meth Menengah (4 Bahan)', baseId: 'meth', ingredients: ['Gasoline', 'Cuke', 'Battery', 'Mega Bean'], tier: 'Mid', note: 'Dapat Zombifying (+58%) & Cyclopean (+56%) hanya 4 bahan.' },
  { id: 'c12', name: 'Meth Max Profit (8 Bahan — $340)', baseId: 'meth', ingredients: ['Banana', 'Cuke', 'Paracetamol', 'Gasoline', 'Cuke', 'Battery', 'Horse Semen', 'Mega Bean'], tier: 'Late', note: '8 efek bernilai tinggi untuk jalur Mixing Station otomatis.' },
  { id: 'c13', name: 'Shrooms Cepat & Cuan (2 Bahan)', baseId: 'shrooms', ingredients: ['Battery', 'Horse Semen'], tier: 'Mid', note: 'Langsung ubah Euphoric jadi Zombifying (+58%) + Long Faced (+52%).' },
  { id: 'c14', name: 'Shrooms High Profit (4 Bahan)', baseId: 'shrooms', ingredients: ['Battery', 'Cuke', 'Mega Bean', 'Horse Semen'], tier: 'Mid', note: 'Kombinasi 4 bahan Shrooms dengan Zombifying + Cyclopean.' },
  { id: 'c15', name: 'Shrooms Mini-Mode (Shrinking +60%!)', baseId: 'shrooms', ingredients: ['Iodine', 'Mega Bean', 'Energy Drink', 'Horse Semen'], tier: 'Personal', isUtility: true, note: 'Memicu efek termahal Shrinking (+60%) yang bikin badan jadi mini!' },
  { id: 'c16', name: 'Shrooms Max Profit (6 Bahan)', baseId: 'shrooms', ingredients: ['Motor Oil', 'Cuke', 'Paracetamol', 'Gasoline', 'Cuke', 'Battery'], tier: 'Late', note: 'Racikan 6 bahan Shrooms dengan profit bersih tinggi.' },
  { id: 'c17', name: 'Cocaine Cepat (4 Bahan)', baseId: 'cocaine', ingredients: ['Iodine', 'Horse Semen', 'Battery', 'Viagor'], tier: 'Late', note: 'Cocaine praktis 4 bahan sebelum setup jalur 8 bahan.' },
  { id: 'c18', name: 'Cocaine God Mix (8 Bahan — $735!)', baseId: 'cocaine', ingredients: ['Motor Oil', 'Cuke', 'Paracetamol', 'Gasoline', 'Cuke', 'Battery', 'Horse Semen', 'Mega Bean'], tier: 'Endgame', note: 'Resep endgame legendaris! Harga saran $735 sebelum markup HP & Curfew.' },
];
