import type { DealerData, NpcProfile } from '../types';

export const DEALERS_DATA: DealerData[] = [
  {
    id: 'benji',
    name: 'Benji Coleman',
    district: 'Northtown',
    unlockCost: '$500',
    base: 'Motel Kamar 2',
    customers: ['Austin Steiner', 'Beth Penn', 'Chloe Bowers', 'Donna Martin', 'Kathy Henderson', 'Kyle Cooley', 'Ludwig Meyer', 'Peggy Myers'],
    vips: [
      { name: 'Jessi Waters', note: 'Loyal & sering beli banyak' },
      { name: 'Geraldine Poon', note: 'Budget tinggi & cepat ketagihan' },
    ],
  },
  {
    id: 'molly',
    name: 'Molly Presley',
    district: 'Westville',
    unlockCost: '$1.000',
    base: 'Apartemen dekat Gas-Mart Westville',
    customers: ['Charles Rowland', 'Dean Webster', 'Doris Lubbin', 'Jerry Montero', 'Joyce Ball', 'Keith Wagner', 'Meg Cooley', 'Trent Sherman'],
    vips: [
      { name: 'George Greene', note: 'Budget terbesar di Westville' },
      { name: 'Kim Delaney', note: 'Sering pesan nilai tinggi' },
    ],
  },
  {
    id: 'brad',
    name: 'Brad Crosby',
    district: 'Downtown',
    unlockCost: '$2.000',
    base: 'Tenda bawah jembatan Downtown',
    customers: ['Elizabeth Homley', 'Eugene Buckley', 'Greg Figgle', 'Jeff Gilmore', 'Jennifer Rivera', 'Kevin Oakley', 'Lucy Pennington', 'Philip Wentworth'],
    vips: [
      { name: 'Louis Fourier', note: 'VIP budget tinggi di Downtown' },
      { name: 'Randy Caulfield', note: 'Cuan banget saat Late Night' },
    ],
  },
  {
    id: 'jane',
    name: 'Jane Lucero',
    district: 'Docks',
    unlockCost: '$3.000',
    base: 'RV area pelabuhan Docks',
    customers: ['Anna Chesterfield', 'Billy Kramer', 'Cranky Frank', 'Genghis Barn', 'Javier Perez', 'Lisa Gardener', 'Mac Cooper', 'Marco Barone'],
    vips: [
      { name: 'Melissa Wood', note: 'VIP Docks; Cranky Frank wajib kasih Jane!' },
    ],
  },
  {
    id: 'wei',
    name: 'Wei Long',
    district: 'Suburbia',
    unlockCost: '$4.000',
    base: 'Rumah area Suburbia',
    customers: ['Alison Knight', 'Carl Bundy', 'Dennis Kennedy', 'Hank Stevenson', 'Harold Colt', 'Jackie Stevenson', 'Jeremy Wilkinson', 'Karen Kennedy'],
    vips: [
      { name: 'Chris Sullivan', note: 'VIP Suburbia' },
    ],
  },
  {
    id: 'leo',
    name: 'Leo Rivers',
    district: 'Uptown',
    unlockCost: '$5.000',
    base: 'Dekat gereja / taman Uptown',
    customers: ['Fiona Hancock', 'Herbert Bleuball', 'Jen Heard', 'Lily Turner', 'Michael Boog', 'Pearl Moore', 'Tobias Wentworth', 'Walter Cussler'],
    vips: [
      { name: 'Tobias Wentworth', note: 'Sultan Uptown! Handle sendiri pas Late Night!' },
      { name: 'Michael Boog', note: 'Budget harian sangat besar' },
      { name: 'Pearl Moore', note: 'Sangat cuan dilayani sendiri' },
    ],
  },
];

// Enriched NPC Directory with favorite effects, quality standards & daily budgets (Schedule I)
export const NPC_DIRECTORY: NpcProfile[] = [
  // Northtown
  { name: 'Jessi Waters', district: 'Northtown', dealerId: 'benji', isVip: true, vipNote: 'Loyal, cepat kecanduan, sering beli borongan!', favorites: ['Energizing', 'Paranoia', 'Sneaky'], minQuality: 'Poor', dailyBudget: '$400–$800', hangout: 'Motel / Parkiran Northtown' },
  { name: 'Geraldine Poon', district: 'Northtown', dealerId: 'benji', isVip: true, vipNote: 'Budget tinggi di Early Game, simpan buat sendiri!', favorites: ['Balding', 'Long Faced', 'Sedating'], minQuality: 'Poor', dailyBudget: '$450–$900', hangout: 'Dekat Laundromat Northtown' },
  { name: 'Austin Steiner', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Calorie-Dense', 'Euphoric', 'Munchies'], minQuality: 'Poor', dailyBudget: '$150–$300', hangout: 'Apartemen Northtown' },
  { name: 'Beth Penn', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Schizophrenic', 'Seizure-Inducing', 'Electrifying'], minQuality: 'Poor', dailyBudget: '$150–$300', hangout: 'Motel Northtown' },
  { name: 'Chloe Bowers', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Euphoric', 'Shrinking', 'Munchies'], minQuality: 'Poor', dailyBudget: '$180–$320', hangout: 'Dekat Taco Ticklers / Northtown' },
  { name: 'Donna Martin', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Refreshing', 'Lethal', 'Munchies'], minQuality: 'Poor', dailyBudget: '$160–$280', hangout: 'Resepsionis Motel' },
  { name: 'Kathy Henderson', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Athletic', 'Energizing', 'Focused'], minQuality: 'Poor', dailyBudget: '$200–$350', hangout: 'Sekitar Barber / Northtown' },
  { name: 'Kyle Cooley', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Calming', 'Munchies', 'Smelly'], minQuality: 'Poor', dailyBudget: '$150–$280', hangout: 'Taco Ticklers' },
  { name: 'Ludwig Meyer', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Euphoric', 'Refreshing', 'Energizing'], minQuality: 'Poor', dailyBudget: '$180–$350', hangout: 'Area Parkir Utara' },
  { name: 'Peggy Myers', district: 'Northtown', dealerId: 'benji', isVip: false, favorites: ['Bright-Eyed', 'Calorie-Dense', 'Refreshing'], minQuality: 'Poor', dailyBudget: '$160–$300', hangout: 'Northtown Selatan' },

  // Westville
  { name: 'George Greene', district: 'Westville', dealerId: 'molly', isVip: true, vipNote: 'Budget terbesar di Westville, wajib layani sendiri!', favorites: ['Energizing', 'Focused', 'Glowing'], minQuality: 'Standard', dailyBudget: '$600–$1.200', hangout: 'Rumah Westville' },
  { name: 'Kim Delaney', district: 'Westville', dealerId: 'molly', isVip: true, vipNote: 'Sering order nominal besar saat malam.', favorites: ['Shrinking', 'Jennerising', 'Focused'], minQuality: 'Standard', dailyBudget: '$550–$1.050', hangout: 'Dekat Gas-Mart Westville' },
  { name: 'Charles Rowland', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Sedating', 'Disorienting', 'Foggy'], minQuality: 'Standard', dailyBudget: '$250–$450', hangout: 'Westville Utara' },
  { name: 'Dean Webster', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Glowing', 'Laxative', 'Spicy'], minQuality: 'Standard', dailyBudget: '$280–$500', hangout: 'Tattoo Shop Westville' },
  { name: 'Doris Lubbin', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Spicy', 'Tropic Thunder', 'Balding'], minQuality: 'Standard', dailyBudget: '$240–$420', hangout: 'Perumahan Westville' },
  { name: 'Jerry Montero', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Gingeritis', 'Smelly', 'Thought-Provoking'], minQuality: 'Standard', dailyBudget: '$260–$480', hangout: 'Dekat Car Wash Westville' },
  { name: 'Joyce Ball', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Euphoric', 'Thought-Provoking', 'Calorie-Dense'], minQuality: 'Standard', dailyBudget: '$250–$460', hangout: 'Taman Westville' },
  { name: 'Keith Wagner', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Slippery', 'Sneaky', 'Tropic Thunder'], minQuality: 'Standard', dailyBudget: '$260–$450', hangout: 'Apartemen Westville' },
  { name: 'Meg Cooley', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Sneaky', 'Slippery', 'Thought-Provoking'], minQuality: 'Standard', dailyBudget: '$250–$440', hangout: 'Gas-Mart West' },
  { name: 'Trent Sherman', district: 'Westville', dealerId: 'molly', isVip: false, favorites: ['Athletic', 'Balding', 'Calorie-Dense'], minQuality: 'Standard', dailyBudget: '$270–$500', hangout: 'Rumah Dekat Bungalow' },

  // Downtown
  { name: 'Louis Fourier', district: 'Downtown', dealerId: 'brad', isVip: true, vipNote: 'VIP sultan Downtown, cocok buat Meth/Cocaine!', favorites: ['Seizure-Inducing', 'Electrifying', 'Refreshing'], minQuality: 'Standard', dailyBudget: '$750–$1.400', hangout: 'Downtown Pusat' },
  { name: 'Randy Caulfield', district: 'Downtown', dealerId: 'brad', isVip: true, vipNote: 'Sangat cuan kalau transaksi Late Night (+20%).', favorites: ['Calming', 'Laxative', 'Bright-Eyed'], minQuality: 'Standard', dailyBudget: '$700–$1.350', hangout: 'Sekitar Ray\'s Real Estate' },
  { name: 'Elizabeth Homley', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Sedating', 'Tropic Thunder', 'Toxic'], minQuality: 'Standard', dailyBudget: '$320–$600', hangout: 'Downtown Timur' },
  { name: 'Eugene Buckley', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Schizophrenic', 'Toxic', 'Calming'], minQuality: 'Standard', dailyBudget: '$300–$580', hangout: 'Dekat Pawn Shop' },
  { name: 'Greg Figgle', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Euphoric', 'Tropic Thunder', 'Calming'], minQuality: 'Standard', dailyBudget: '$340–$620', hangout: 'Dekat Casino / Downtown' },
  { name: 'Jeff Gilmore', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Sedating', 'Long Faced', 'Laxative'], minQuality: 'Standard', dailyBudget: '$320–$580', hangout: 'Shred Shack' },
  { name: 'Jennifer Rivera', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Slippery', 'Toxic', 'Shrinking'], minQuality: 'Standard', dailyBudget: '$350–$650', hangout: 'Downtown Barat' },
  { name: 'Kevin Oakley', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Focused', 'Thought-Provoking', 'Zombifying'], minQuality: 'Standard', dailyBudget: '$340–$620', hangout: 'Dekat Post Office' },
  { name: 'Lucy Pennington', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Calorie-Dense', 'Euphoric', 'Glowing'], minQuality: 'Standard', dailyBudget: '$360–$660', hangout: 'Area Bank Downtown' },
  { name: 'Philip Wentworth', district: 'Downtown', dealerId: 'brad', isVip: false, favorites: ['Refreshing', 'Foggy', 'Shrinking'], minQuality: 'Standard', dailyBudget: '$400–$700', hangout: 'Downtown Selatan' },

  // Docks
  { name: 'Melissa Wood', district: 'Docks', dealerId: 'jane', isVip: true, vipNote: 'VIP Docks; Cranky Frank wajib lempar ke Jane saja!', favorites: ['Anti-Gravity', 'Slippery', 'Refreshing'], minQuality: 'Standard', dailyBudget: '$800–$1.500', hangout: 'Kasino / Pelabuhan Docks' },
  { name: 'Anna Chesterfield', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Refreshing', 'Thought-Provoking', 'Euphoric'], minQuality: 'Standard', dailyBudget: '$420–$750', hangout: 'Docks Utara' },
  { name: 'Billy Kramer', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Spicy', 'Schizophrenic', 'Long Faced'], minQuality: 'Standard', dailyBudget: '$400–$720', hangout: 'Gudang Pelabuhan' },
  { name: 'Cranky Frank', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Laxative', 'Toxic', 'Tropic Thunder'], minQuality: 'Standard', dailyBudget: '$380–$680', hangout: 'Pelabuhan Docks (sering galak, kasih Jane!)' },
  { name: 'Genghis Barn', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Electrifying', 'Gingeritis', 'Athletic'], minQuality: 'Standard', dailyBudget: '$420–$760', hangout: 'Dermaga Docks' },
  { name: 'Javier Perez', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Calming', 'Sedating', 'Sneaky'], minQuality: 'Standard', dailyBudget: '$400–$700', hangout: 'Pabrik Docks' },
  { name: 'Lisa Gardener', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Laxative', 'Schizophrenic', 'Anti-Gravity'], minQuality: 'Standard', dailyBudget: '$430–$780', hangout: 'Area Kontainer Docks' },
  { name: 'Mac Cooper', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Focused', 'Spicy', 'Long Faced'], minQuality: 'Standard', dailyBudget: '$450–$800', hangout: 'Docks Selatan' },
  { name: 'Marco Barone', district: 'Docks', dealerId: 'jane', isVip: false, favorites: ['Sneaky', 'Long Faced', 'Focused'], minQuality: 'Standard', dailyBudget: '$440–$780', hangout: 'Bengkel Docks' },

  // Suburbia
  { name: 'Chris Sullivan', district: 'Suburbia', dealerId: 'wei', isVip: true, vipNote: 'VIP Suburbia dengan pesanan bernilai tinggi!', favorites: ['Sneaky', 'Euphoric', 'Electrifying'], minQuality: 'Premium', dailyBudget: '$950–$1.800', hangout: 'Kompleks Suburbia' },
  { name: 'Alison Knight', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Gingeritis', 'Calorie-Dense', 'Munchies'], minQuality: 'Premium', dailyBudget: '$550–$950', hangout: 'Perumahan Suburbia' },
  { name: 'Carl Bundy', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Glowing', 'Athletic', 'Disorienting'], minQuality: 'Premium', dailyBudget: '$520–$900', hangout: 'Jalan Utama Suburbia' },
  { name: 'Dennis Kennedy', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Athletic', 'Focused', 'Bright-Eyed'], minQuality: 'Premium', dailyBudget: '$580–$980', hangout: 'Rumah Suburbia Timur' },
  { name: 'Hank Stevenson', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Sneaky', 'Toxic', 'Schizophrenic'], minQuality: 'Premium', dailyBudget: '$560–$960', hangout: 'Dekat Barn' },
  { name: 'Harold Colt', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Foggy', 'Spicy', 'Seizure-Inducing'], minQuality: 'Premium', dailyBudget: '$540–$940', hangout: 'Suburbia Utara' },
  { name: 'Jackie Stevenson', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Jennerising', 'Calorie-Dense', 'Thought-Provoking'], minQuality: 'Premium', dailyBudget: '$550–$950', hangout: 'Rumah Suburbia' },
  { name: 'Jeremy Wilkinson', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Balding', 'Slippery', 'Calorie-Dense'], minQuality: 'Premium', dailyBudget: '$580–$1.000', hangout: 'Dealer Mobil / Suburbia' },
  { name: 'Karen Kennedy', district: 'Suburbia', dealerId: 'wei', isVip: false, favorites: ['Disorienting', 'Munchies', 'Long Faced'], minQuality: 'Premium', dailyBudget: '$600–$1.050', hangout: 'Perumahan Suburbia' },

  // Uptown
  { name: 'Tobias Wentworth', district: 'Uptown', dealerId: 'leo', isVip: true, vipNote: 'Sultan #1 Uptown! Wajib layani sendiri pas 4:00 AM!', favorites: ['Spicy', 'Bright-Eyed', 'Lethal'], minQuality: 'Premium', dailyBudget: '$1.300–$2.500+', hangout: 'Mansion Uptown' },
  { name: 'Michael Boog', district: 'Uptown', dealerId: 'leo', isVip: true, vipNote: 'Budget harian super tebal untuk Cocaine God Mix.', favorites: ['Jennerising', 'Calming', 'Schizophrenic'], minQuality: 'Premium', dailyBudget: '$1.200–$2.300', hangout: 'Uptown Boulevard' },
  { name: 'Pearl Moore', district: 'Uptown', dealerId: 'leo', isVip: true, vipNote: 'Sangat cuan dilayani sendiri dengan markup 1.5x.', favorites: ['Schizophrenic', 'Gingeritis', 'Explosive'], minQuality: 'Premium', dailyBudget: '$1.150–$2.200', hangout: 'Area Butik Uptown' },
  { name: 'Fiona Hancock', district: 'Uptown', dealerId: 'leo', isVip: false, favorites: ['Lethal', 'Tropic Thunder', 'Thought-Provoking'], minQuality: 'Premium', dailyBudget: '$750–$1.350', hangout: 'Uptown Tengah' },
  { name: 'Herbert Bleuball', district: 'Uptown', dealerId: 'leo', isVip: false, favorites: ['Slippery', 'Foggy', 'Explosive'], minQuality: 'Premium', dailyBudget: '$800–$1.450', hangout: 'Butik Bleuball Uptown' },
  { name: 'Jen Heard', district: 'Uptown', dealerId: 'leo', isVip: false, favorites: ['Disorienting', 'Energizing', 'Foggy'], minQuality: 'Premium', dailyBudget: '$780–$1.400', hangout: 'Taman Uptown' },
  { name: 'Lily Turner', district: 'Uptown', dealerId: 'leo', isVip: false, favorites: ['Jennerising', 'Refreshing', 'Cyclopean'], minQuality: 'Premium', dailyBudget: '$760–$1.380', hangout: 'Uptown Selatan' },
  { name: 'Walter Cussler', district: 'Uptown', dealerId: 'leo', isVip: false, favorites: ['Schizophrenic', 'Calming', 'Balding'], minQuality: 'Premium', dailyBudget: '$820–$1.500', hangout: 'Gereja Uptown' },
];
