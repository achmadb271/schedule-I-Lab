import type { GameGuideArticle } from '../types';

export const GAME_GUIDES: GameGuideArticle[] = [
  {
    id: 'cartel-benzies',
    title: 'Perang Cartel (The Benzies) & Buka Wilayah',
    icon: '🏴‍☠️',
    badge: 'Cartel Update',
    summary: 'Sistem kontrol wilayah: cara menurunkan pengaruh Benzies di bawah 300 poin untuk membuka distrik baru & tips panen loot dari dealer musuh.',
    sections: [
      {
        heading: 'Cara Membuka Wilayah Baru',
        bullets: [
          'Setiap distrik setelah Northtown dikuasai Cartel Benzies dengan poin pengaruh awal 1.000.',
          'Tekan pengaruh di bawah ambang 300 poin untuk membuka distrik berikutnya (Westville → Downtown → Docks → Suburbia → Uptown).',
          'Aksi pengurang pengaruh: Grafiti (-50 saat hostile), Buka Customer (-75), KO Cartel Dealer (-100), Kill Cartel Dealer (+-100 lagi = total -200), dan Menang Ambush (-100).',
        ],
      },
      {
        heading: 'Trik Pro Lawan Dealer Cartel',
        bullets: [
          'Dealer Benzies secara rutin melakukan "smoke break" di area terbuka — ini momen terbaik buat menyergap atau pickpocket mereka.',
          'Kamu bisa mencuri item langka (termasuk Cocaine lebih awal!) dari saku dealer Cartel sebelum wilayah Endgame terbuka.',
          'Jaga hubungan pelanggan tetap tinggi; pelanggan yang hubungannya rendah bisa dibajak order-nya oleh dealer Benzies.',
        ],
      },
    ],
  },
  {
    id: 'shrooms-pipeline',
    title: 'Panduan Lengkap Shrooms & Fungal Phil',
    icon: '🍄',
    badge: 'Shrooms Update',
    summary: 'Cara membuka supplier Fungal Phil, menanam Magic Mushrooms dengan manajemen suhu AC, dan resep profit tercepat.',
    sections: [
      {
        heading: 'Cara Membuka Fungal Phil (Supplier ke-4)',
        bullets: [
          'Buka wilayah Downtown terlebih dahulu dengan menekan pengaruh Cartel di Westville.',
          'Bangun hubungan "Friendly" dengan pelanggan Downtown seperti Kevin Oakley (di supermarket) atau Elizabeth Homley lewat transaksi tepat waktu.',
          'Setelah akrab, mereka akan mengenalkanmu dan Fungal Phil akan mengirim pesan untuk quest "Vibin\' on the \'Cybin".',
          'Lokasi Dead Drop Stash Fungal Phil: di belakang Central Gas Station, dekat tepi kanal.',
        ],
      },
      {
        heading: 'Alur Tanam & Manajemen Suhu (Thermal Heatmap)',
        bullets: [
          'Peralatan wajib: Spore Syringe, Grain Bag, Mushroom Spawn Station, Mushroom Bed, Substrate, Spray Bottle, dan AC Unit.',
          'Suntikkan Spore ke Grain Bag di Spawn Station → campur spawn ke Mushroom Bed + Substrate → semprot (mist) rutin.',
          'Pasang AC Unit & pantau thermal heatmap ruangan agar suhu tetap sejuk — ruangan terlalu panas membuat jamur lambat atau rusak.',
          'Resep instan Shrooms: Efek bawaan Euphoric (+18%) + 1 Battery langsung bermutasi jadi Zombifying (+58%)!',
        ],
      },
    ],
  },
  {
    id: 'police-curfew-heat',
    title: 'Polisi, Jam Malam (Curfew), Checkpoint & Pickpocket',
    icon: '🚔',
    badge: 'Survival',
    summary: 'Strategi menghindari razia polisi, memanfaatkan jam beku 4:00 AM, dan mekanik pencopetan (pickpocketing).',
    sections: [
      {
        heading: 'Aturan Curfew (9 PM – 5 AM) & Waktu Beku 4:00 AM',
        bullets: [
          'Jam malam berlaku pukul 9:00 PM – 5:00 AM. Polisi berpatroli ketat, tetapi setiap transaksi manual memberi Curfew Bonus +20% gratis!',
          'Jam 4:00 AM waktu berhenti total (freeze) sampai kamu tidur. Manfaatkan sepuasnya untuk mixing, restock dealer, dan keliling antar VIP.',
          'Gunakan Golden Skateboard atau efek Sneaky + Athletic + Anti-Gravity ("Ninja Parkour") untuk melompati pagar dan menghindari garis pandang polisi.',
        ],
      },
      {
        heading: 'Checkpoint, Wanted Level & Pickpocketing',
        bullets: [
          'Jangan lewat jembatan utama pakai mobil berisi barang ilegal saat Checkpoint aktif — gunakan gang samping, skateboard, atau jalan kaki.',
          'Hindari membawa barang ilegal di slot hotbar saat digeledah; taruh barang di bagasi tersembunyi atau kabur ke semak/lorong gelap sampai bar Wanted turun.',
          'Pickpocketing: jongkok di belakang NPC/Dealer Cartel yang sedang diam, tekan tombol curi, dan hentikan panah tepat di zona hijau.',
        ],
      },
    ],
  },
  {
    id: 'referral-unlock-tree',
    title: 'Jalur Referral Customer → Dealer & Supplier',
    icon: '🕸️',
    badge: 'Progression',
    summary: 'NPC kunci yang wajib kamu buat "Friendly" lebih dulu agar cepat membuka semua Dealer dan 4 Supplier utama.',
    sections: [
      {
        heading: '4 Supplier Utama & Cara Bukanya',
        bullets: [
          'Albert Hoover (Biji Weed) — Terbuka otomatis di awal permainan (Northtown).',
          'Shirley Watts (Pseudo / Meth) — Akrabkan diri dengan pelanggan Westville (seperti Meg Cooley / Jerry Montero) setelah Westville terbuka.',
          'Fungal Phil (Spore / Shrooms) — Akrabkan diri dengan Kevin Oakley atau Elizabeth Homley di Downtown.',
          'Salvador Moreno (Coca Seed / Cocaine) — Akrabkan diri dengan pelanggan Docks/Suburbia (seperti Mac Cooper / Javier Perez) di fase Late Game.',
        ],
      },
      {
        heading: 'Tips Sampel Gratis 100% Sukses',
        bullets: [
          'Sebelum kasih sampel gratis ke NPC baru, cek 3 Efek Favorit mereka di tab Wilayah → Dealer & NPC.',
          'Klik tombol "Cocokkan Resep di Solver" — cukup 1 efek cocok + kualitas sesuai standar wilayah sudah menaikkan peluang diterima jadi 90–100%!',
        ],
      },
    ],
  },
  {
    id: 'casino-and-economy',
    title: 'Panduan Casino, Kualitas & Formula Kecanduan',
    icon: '🎰',
    badge: 'Ekonomi',
    summary: 'Cara menggandakan uang tunai di Casino, rahasia kualitas Heavenly, dan batas aman markup counter-offer.',
    sections: [
      {
        heading: 'Strategi Casino Hyland Point',
        bullets: [
          'Ride the Bus: potensi penggandaan tertinggi (hingga 20× jika menang 4 ronde berturut-turut), cocok untuk taruhan kecil-menengah.',
          'Blackjack: paling stabil untuk menggandakan modal awal ($100–$500) jika mengikuti basic strategy (stand di 17+, double di 11).',
          'Ingat: hasil menang Casino berupa uang tunai (Cash), tetap butuh bisnis cuci uang agar masuk saldo Bank.',
        ],
      },
      {
        heading: 'Kualitas, Kecanduan & Batas Markup HP',
        bullets: [
          '5 Tingkat Kualitas: Trash → Poor (Northtown) → Standard (Westville/Downtown/Docks) → Premium (Suburbia/Uptown) → Heavenly ★ (via Drying Rack).',
          'Produk dengan Addictiveness > 60% (Green Crack, Meth, Cocaine) aman dipasang harga 1.4x–1.6x dari Suggested Price di aplikasi Products.',
          'Manajemen Karyawan terbaru: 1 Cleaner bisa menangani hingga 6 tong sampah (efektif di Barn/Warehouse), dan kamu bisa rename rak & stasiun lewat Clipboard!',
        ],
      },
    ],
  },
];
