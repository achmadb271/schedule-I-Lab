import type { WikiItem } from '../types';

export const WIKI_EQUIPMENT: WikiItem[] = [
  { slug: 'grow-tent', name: 'Grow Tent', icon: '⛺', price: '$100', shop: "Dan's Hardware", stats: { Kecepatan: '100%', Kapasitas: '1 Tanaman' }, desc: 'Alat tanam pemula. Tidak bisa digabung Air Pot/Full-Spectrum; segera ganti & jual di Pawn Shop.' },
  { slug: 'plastic-pot', name: 'Plastic Pot', icon: '🪴', price: '$20', shop: "Dan's Hardware", stats: { Kecepatan: '100%', Butuh: 'Suspension Rack + Light' }, desc: 'Pot dasar murah untuk mulai beralih dari Grow Tent.' },
  { slug: 'moisture-pot', name: 'Moisture-Preserving Pot', icon: '💧', price: '$50', shop: "Dan's Hardware", stats: { Air: '+40% Lebih Awet', Cocok: 'Early–Mid Manual' }, desc: 'Mengurangi frekuensi menyiram secara drastis sebelum menyewa Botanist.' },
  { slug: 'air-pot', name: 'Air Pot', icon: '💨', price: '$120', shop: "Oscar's Warehouse", stats: { Kecepatan: '+15% Cepat', Cocok: 'Botanist Otomatis' }, desc: 'Pot terbaik di game! Pasangkan dengan Full-Spectrum Grow Light & Botanist.' },
  { slug: 'halogen-light', name: 'Halogen Grow Light', icon: '💡', price: '$40', shop: "Dan's Hardware", stats: { Kecepatan: '100%' }, desc: 'Lampu dasar paling murah. Segera upgrade ke LED atau Full-Spectrum.' },
  { slug: 'led-light', name: 'LED Grow Light', icon: '🔦', price: '$80', shop: "Dan's Hardware", stats: { Kecepatan: '+15% Cepat' }, desc: 'Upgrade hemat yang langsung mempercepat panen di Sweatshop.' },
  { slug: 'full-spectrum-light', name: 'Full-Spectrum Grow Light', icon: '☀️', price: '$200', shop: "Oscar's Warehouse", stats: { Kecepatan: '+30% Tercepat' }, desc: 'Lampu tercepat di Schedule I. Kombo wajib untuk Coca Plant & pabrik Barn/Warehouse.' },
  { slug: 'soil', name: 'Soil (Standard)', icon: '🟤', price: '$10', shop: "Dan's Hardware", stats: { Ketahanan: '1x Panen' }, desc: 'Tanah sekali pakai.' },
  { slug: 'long-life-soil', name: 'Long-Life Soil', icon: '🟫', price: '$30', shop: "Dan's Hardware", stats: { Ketahanan: '2x Panen' }, desc: 'Bisa dipakai untuk 2 siklus panen tanpa isi ulang tanah.' },
  { slug: 'extra-long-life-soil', name: 'Extra Long-Life Soil', icon: '⬛', price: '$60', shop: "Oscar's Warehouse", stats: { Ketahanan: '3x Panen' }, desc: 'Tanah terbaik agar Botanist lebih fokus menanam & memanen.' },
  { slug: 'pgr', name: 'PGR', icon: '🧴', price: '$30', shop: "Oscar's Warehouse", stats: { Hasil: '12–16 buds', Kualitas: '-1 Tingkat' }, desc: 'Meningkatkan jumlah panen drastis, tetapi menurunkan kualitas jika tidak dinetralkan Fertilizer.' },
  { slug: 'speed-grow', name: 'Speed Grow', icon: '⚡', price: '$30', shop: "Oscar's Warehouse", stats: { Kecepatan: '+50% Instan', Kualitas: '-1 Tingkat' }, desc: 'Mempercepat pertumbuhan instan. Cocok dikombinasikan dengan Drying Rack.' },
  { slug: 'fertilizer', name: 'Fertilizer', icon: '🌿', price: '$30', shop: "Oscar's Warehouse", stats: { Kualitas: '+1 Tingkat' }, desc: 'Menaikkan kualitas panen (Standard → Premium) untuk pelanggan Uptown.' },
  { slug: 'drying-rack', name: 'Drying Rack', icon: '🧺', price: '$250', shop: "Oscar's Warehouse", stats: { Kapasitas: '20 unit/batch', Kualitas: 'Heavenly ★' }, desc: 'Menjemur hasil panen hingga kualitas tertinggi (Heavenly ★).' },
  { slug: 'chemistry-station', name: 'Chemistry Station', icon: '⚗️', price: '$1.000', shop: "Oscar's Warehouse", stats: { Fungsi: 'Masak Liquid Meth', Operator: 'Chemist' }, desc: 'Mesin utama untuk memasak Pseudo + Acid + Phosphorus menjadi Liquid Meth.' },
  { slug: 'lab-oven', name: 'Lab Oven', icon: '🔥', price: '$1.000', shop: "Oscar's Warehouse", stats: { Fungsi: 'Panggang Meth & Cocaine', Operator: 'Chemist' }, desc: 'Memanggang Liquid Meth menjadi Crystal Meth dan Cocaine Base menjadi Cocaine.' },
  { slug: 'cauldron', name: 'Cauldron', icon: '🫕', price: '$3.000', shop: "Oscar's Warehouse", stats: { Fungsi: 'Olah Daun Coca + Gasoline', Operator: 'Chemist' }, desc: 'Mesin Endgame untuk mengubah 20 Daun Coca + 1 Gasoline menjadi 10 Cocaine Base.' },
  { slug: 'mixing-station', name: 'Mixing Station Mk1 & Mk2', icon: '🧪', price: '$500 / $2.000', shop: "Dan's / Oscar's", stats: { Mk2: 'Kapasitas 20 & Cepat' }, desc: 'Mk2 adalah upgrade wajib saat mulai jalur 4–8 bahan otomatis menggunakan Chemist.' },
  { slug: 'packaging-station', name: 'Packaging Station Mk1 & Mk2', icon: '📦', price: '$100 / $750', shop: "Dan's / Oscar's", stats: { Fungsi: 'Bungkus Baggie & Jar' }, desc: 'Upgrade ke Mk2 di Sweatshop menghemat banyak waktu membungkus.' },
  { slug: 'brick-press', name: 'Brick Press', icon: '🧱', price: '$800', shop: "Oscar's Warehouse", stats: { Kapasitas: '20 unit / Brick', BiayaKemasan: '$0' }, desc: 'Alat paling hemat di Late Game! Cetak 20 unit jadi 1 Brick tanpa plastik untuk Dealer.' },
];

export const WIKI_PACK_VEHICLES: WikiItem[] = [
  { slug: 'baggie', name: 'Baggie (Plastik)', icon: '🛍️', price: '$1 / pcs', shop: "Dan's Hardware", stats: { Isi: '1 unit', BiayaPerUnit: '$1.00' }, desc: 'Kemasan dasar eceran Early Game.' },
  { slug: 'jar', name: 'Jar (Toples)', icon: '🫙', price: '$3 / pcs', shop: "Dan's Hardware", stats: { Isi: '5 unit', BiayaPerUnit: '$0.60 (Hemat 40%)' }, desc: '5x lebih ringkas dari plastik dan 40% lebih murah.' },
  { slug: 'brick', name: 'Brick (Bata)', icon: '🧱', price: '$0 (Brick Press)', shop: 'Brick Press', stats: { Isi: '20 unit', BiayaPerUnit: '$0.00' }, desc: 'Khusus suplai Dealer. Dealer otomatis memecahnya jadi satuan!' },
  { slug: 'cheap-skateboard', name: 'Cheap Skateboard', icon: '🛹', price: '$75', shop: 'Shred Shack', stats: { Kecepatan: 'Sedang' }, desc: 'Transportasi awal murah di Northtown.' },
  { slug: 'golden-skateboard', name: 'Golden Skateboard', icon: '✨', price: '$1.500', shop: 'Shred Shack', stats: { Kecepatan: 'Sangat Cepat', Keunggulan: 'Lincah & Anti Macet' }, desc: 'Item mobilitas terbaik di game! Wajib beli secepatnya.' },
  { slug: 'shitbox', name: 'Shitbox', icon: '🚗', price: '$5.000', shop: 'Hyland Auto', stats: { Bagasi: '5 slot' }, desc: 'Mobil termurah, tapi lebih baik menabung langsung untuk Veeper.' },
  { slug: 'veeper', name: 'Veeper (Van)', icon: '🚐', price: '$9.000', shop: 'Hyland Auto', stats: { Bagasi: '16 slot (Terbesar!)' }, desc: 'Mobil logistik terbaik! Bagasi 16 slot wajib untuk belanja bahan di Gas-Mart.' },
  { slug: 'cheetah', name: 'Cheetah', icon: '🏎️', price: '$40.000', shop: 'Hyland Auto', stats: { Bagasi: '4 slot', Kecepatan: 'Tercepat' }, desc: 'Supercar Endgame untuk melesat di jalan utama Hyland Point.' },
];

export const WIKI_BIZ_STAFF: WikiItem[] = [
  { slug: 'motel-room', name: 'Motel Room', icon: '🛏️', price: '$75', shop: 'Northtown', stats: { Karyawan: '0' }, desc: 'Markas pertama dekat Benji Coleman.' },
  { slug: 'sweatshop', name: 'Sweatshop', icon: '🏠', price: '$800', shop: 'Northtown', stats: { Karyawan: '1' }, desc: 'Di atas restoran China. Cocok untuk 4–6 pot Green Crack.' },
  { slug: 'bungalow', name: 'Bungalow', icon: '🏡', price: '$6.000', shop: 'Westville', stats: { Karyawan: '5' }, desc: 'Properti Mid-Game terbaik dengan loading bay untuk pabrik Meth pertama.' },
  { slug: 'barn', name: 'Barn', icon: '🏚️', price: '$25.000', shop: 'Suburbia', stats: { Karyawan: '10' }, desc: 'Gudang 2 lantai luas untuk 8 Mixing Station + Brick Press.' },
  { slug: 'docks-warehouse', name: 'Docks Warehouse', icon: '🏭', price: '$50.000', shop: 'Docks', stats: { Karyawan: '10' }, desc: 'Properti terbesar dengan 2 loading bay untuk jalur Cocaine God Mix.' },
  { slug: 'botanist', name: 'Botanist', icon: '🌱', price: 'Rekrut $1.000', shop: 'Manny (Warehouse)', stats: { Gaji: '$200 / hari', Kapasitas: '8 Pot / Rack' }, desc: 'Menanam, menyiram, memupuk, memanen, & menjemur otomatis.' },
  { slug: 'chemist', name: 'Chemist', icon: '🧪', price: 'Rekrut $1.500', shop: 'Manny (Warehouse)', stats: { Gaji: '$300 / hari', Kapasitas: '4 Stasiun Mesin' }, desc: 'Mengoperasikan Chemistry Station, Lab Oven, Cauldron, & Mixing Station.' },
  { slug: 'handler', name: 'Handler', icon: '📦', price: 'Rekrut $1.000', shop: 'Manny (Warehouse)', stats: { Gaji: '$200 / hari', Kapasitas: '5 Rute + Packing' }, desc: 'Memindahkan barang antar rak/mesin & mengoperasikan Packaging/Brick Press.' },
  { slug: 'cleaner', name: 'Cleaner', icon: '🧹', price: 'Rekrut $1.000', shop: 'Manny (Warehouse)', stats: { Gaji: '$100 / hari', Kapasitas: '3 Tong Sampah' }, desc: 'Membersihkan sampah agar pabrik rapi & FPS tetap mulus.' },
  { slug: 'laundromat', name: 'Laundromat', icon: '🧺', price: '$4.000', shop: "Ray's Real Estate", stats: { KapasitasCuci: '$2.000 / hari' }, desc: 'Bisnis cuci uang pertama.' },
  { slug: 'post-office', name: 'Post Office', icon: '✉️', price: '$10.000', shop: "Ray's Real Estate", stats: { KapasitasCuci: '$4.000 / hari' }, desc: 'Bisnis cuci uang kedua.' },
  { slug: 'car-wash', name: 'Car Wash', icon: '🚗', price: '$20.000', shop: "Ray's Real Estate", stats: { KapasitasCuci: '$6.000 / hari' }, desc: 'Bisnis cuci uang ketiga.' },
  { slug: 'taco-ticklers', name: 'Taco Ticklers', icon: '🌮', price: '$50.000', shop: "Ray's Real Estate", stats: { KapasitasCuci: '$8.000 / hari' }, desc: 'Bisnis cuci uang terbesar (Total 4 bisnis = $20.000/hari).' },
];
