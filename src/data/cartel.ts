import type { CartelDistrictInfo } from '../types';

export const CARTEL_DISTRICTS: CartelDistrictInfo[] = [
  {
    id: 'westville',
    name: 'Westville',
    unlockThreshold: 300,
    maxInfluence: 1000,
    keyUnlock: 'Buka wilayah Downtown, Bungalow, & Supplier Shirley Watts',
    dealerName: 'Molly Presley',
    tip: 'Semprot grafiti di Westville saat status Cartel hostile + buka semua customer Westville agar pengaruh langsung anjlok di bawah 300.',
  },
  {
    id: 'downtown',
    name: 'Downtown',
    unlockThreshold: 300,
    maxInfluence: 1000,
    keyUnlock: 'Buka wilayah Docks, Fungal Phil (Shrooms), & Ray\'s Real Estate',
    dealerName: 'Brad Crosby',
    tip: 'Intai Cartel Dealer di Downtown pas lagi smoke break! KO (-100) lalu habisi (-100 lagi = -200 total) dan pickpocket isi tasnya.',
  },
  {
    id: 'docks',
    name: 'Docks',
    unlockThreshold: 300,
    maxInfluence: 1000,
    keyUnlock: 'Buka wilayah Suburbia, Docks Warehouse, & Barn',
    dealerName: 'Jane Lucero',
    tip: 'Bawa senjata (Machete/M1911) saat malam di Docks karena sering terjadi Ambush dari anak buah Benzies (-100 pengaruh kalau menang).',
  },
  {
    id: 'suburbia',
    name: 'Suburbia',
    unlockThreshold: 300,
    maxInfluence: 1000,
    keyUnlock: 'Buka wilayah elit Uptown & Salvador Moreno (Coca Seed)',
    dealerName: 'Wei Long',
    tip: 'Jaga hubungan customer tetap tinggi supaya order tidak dibajak dealer Benzies.',
  },
  {
    id: 'uptown',
    name: 'Uptown',
    unlockThreshold: 300,
    maxInfluence: 1000,
    keyUnlock: 'Dominasi penuh Hyland Point & akses bebas VIP Sultan Uptown',
    dealerName: 'Leo Rivers',
    tip: 'Area paling ketat! Siapkan produk kualitas Premium/Heavenly dan senjata lengkap sebelum menyapu bersih Benzies di Uptown.',
  },
];

export const CARTEL_ACTIONS = [
  { label: 'Grafiti Wilayah', delta: -50, icon: '🎨', note: 'Hanya menurunkan pengaruh saat status Cartel Hostile' },
  { label: 'Buka Customer Baru', delta: -75, icon: '🤝', note: 'Kasih sampel sukses di distrik target' },
  { label: 'KO Cartel Dealer', delta: -100, icon: '🥊', note: 'Bisa di-pickpocket / sergap saat smoke break' },
  { label: 'Kill Cartel Dealer', delta: -100, icon: '💀', note: 'Tambahan -100 setelah KO (total -200!)' },
  { label: 'Menang Ambush', delta: -100, icon: '🔫', note: 'Bertahan hidup dari penyergapan Benzies' },
];
