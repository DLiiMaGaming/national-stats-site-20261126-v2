// StatistikNusa — dataset angka resmi Indonesia.
// Setiap deret dicantumkan sumber dan tahunnya di halaman Sumber.
// Angka dibulatkan untuk keterbacaan; publikasi asli BPS / Bank Indonesia /
// Bank Dunia adalah rujukan definitif bila ada selisih pembulatan.
// Satuan: penduduk dalam juta jiwa, PDB dalam Rp triliun, persen dalam %.

export const META = {
  country: "Indonesia",
  updated: "November 2026",
  currency: "Rp",
};

// Penduduk pertengahan tahun (BPS, Estimasi Penduduk, 2015–2024).
export const POPULATION = [
  { year: 2015, total: 255.46, growth: 1.28, density: 134 },
  { year: 2016, total: 258.71, growth: 1.27, density: 135 },
  { year: 2017, total: 261.89, growth: 1.23, density: 137 },
  { year: 2018, total: 265.02, growth: 1.19, density: 139 },
  { year: 2019, total: 268.07, growth: 1.15, density: 140 },
  { year: 2020, total: 271.07, growth: 1.12, density: 142 },
  { year: 2021, total: 273.87, growth: 1.03, density: 143 },
  { year: 2022, total: 275.77, growth: 1.07, density: 144 },
  { year: 2023, total: 278.70, growth: 1.06, density: 146 },
  { year: 2024, total: 281.60, growth: 1.11, density: 147 },
];

// Struktur umur 2024 (BPS, Estimasi Penduduk 2024), dalam juta jiwa.
export const AGE_GROUPS = [
  { group: "0–14 tahun", value: 68.7, share: 24.4 },
  { group: "15–24 tahun", value: 46.8, share: 16.6 },
  { group: "25–54 tahun", value: 116.4, share: 41.3 },
  { group: "55–64 tahun", value: 29.9, share: 10.6 },
  { group: "65+ tahun", value: 19.8, share: 7.0 },
];

// PDB harga berlaku dan pertumbuhan (BPS, PDB Indonesia 2015–2024).
export const GDP = [
  { year: 2015, nominal: 11526, growth: 4.88, perCapita: 45.1 },
  { year: 2016, nominal: 12401, growth: 5.03, perCapita: 47.9 },
  { year: 2017, nominal: 13588, growth: 5.07, perCapita: 51.9 },
  { year: 2018, nominal: 14838, growth: 5.17, perCapita: 56.0 },
  { year: 2019, nominal: 15833, growth: 5.02, perCapita: 59.1 },
  { year: 2020, nominal: 15443, growth: -2.07, perCapita: 57.0 },
  { year: 2021, nominal: 16977, growth: 3.70, perCapita: 62.0 },
  { year: 2022, nominal: 19588, growth: 5.31, perCapita: 71.0 },
  { year: 2023, nominal: 20892, growth: 5.05, perCapita: 75.0 },
  { year: 2024, nominal: 22139, growth: 5.03, perCapita: 78.6 },
];

// Pangsa lapangan usaha terhadap PDB 2024 (BPS, %).
export const SECTORS_2024 = [
  { name: "Industri pengolahan", share: 18.67 },
  { name: "Perdagangan", share: 12.93 },
  { name: "Pertanian, kehutanan, perikanan", share: 12.53 },
  { name: "Konstruksi", share: 10.30 },
  { name: "Pertambangan & penggalian", share: 9.35 },
  { name: "Administrasi pemerintahan", share: 7.14 },
  { name: "Transportasi & pergudangan", share: 5.42 },
  { name: "Keuangan & asuransi", share: 4.32 },
  { name: "Informasi & komunikasi", share: 4.12 },
  { name: "Lainnya", share: 15.22 },
];

// Ekspor dan impor barang (BPS / Bank Indonesia, US$ miliar).
export const TRADE = [
  { year: 2015, exports: 150.4, imports: 142.7 },
  { year: 2016, exports: 145.2, imports: 135.7 },
  { year: 2017, exports: 168.8, imports: 156.9 },
  { year: 2018, exports: 180.0, imports: 188.7 },
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.5 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Inflasi Desember year-on-year (BPS, %), dengan sasaran Bank Indonesia.
export const INFLATION = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Kelompok pengeluaran penyumbang inflasi 2024 (BPS, andil dalam poin %).
export const INFLATION_GROUPS_2024 = [
  { name: "Makanan, minuman & tembakau", contribution: 0.55 },
  { name: "Perumahan, air, listrik & gas", contribution: 0.28 },
  { name: "Transportasi", contribution: 0.19 },
  { name: "Pendidikan", contribution: 0.11 },
  { name: "Kesehatan", contribution: 0.09 },
  { name: "Pakaian & alas kaki", contribution: 0.07 },
  { name: "Lainnya", contribution: 0.28 },
];

// Tingkat pengangguran terbuka, Agustus (BPS, Sakernas, %).
export const UNEMPLOYMENT = [
  { year: 2015, value: 6.18 },
  { year: 2016, value: 5.61 },
  { year: 2017, value: 5.50 },
  { year: 2018, value: 5.34 },
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Profil tenaga kerja Agustus 2024 (BPS, Sakernas).
export const LABOUR_2024 = {
  labourForce: 152.11, // juta orang
  employed: 144.64, // juta orang
  unemployed: 7.47, // juta orang
  formal: 41.32, // % dari yang bekerja
  informal: 58.68, // % dari yang bekerja
  youthUnemployment: 16.16, // % usia 15–24
  participation: 71.04, // % TPAK
};

// Kemiskinan Maret (BPS, %) dan rasio Gini (BPS, Maret).
export const POVERTY = [
  { year: 2015, rate: 11.22, poor: 28.59, gini: 0.408 },
  { year: 2016, rate: 10.86, poor: 27.76, gini: 0.397 },
  { year: 2017, rate: 10.64, poor: 26.58, gini: 0.393 },
  { year: 2018, rate: 9.82, poor: 25.95, gini: 0.389 },
  { year: 2019, rate: 9.41, poor: 25.14, gini: 0.380 },
  { year: 2020, rate: 9.78, poor: 26.42, gini: 0.381 },
  { year: 2021, rate: 10.14, poor: 27.54, gini: 0.384 },
  { year: 2022, rate: 9.54, poor: 26.36, gini: 0.384 },
  { year: 2023, rate: 9.36, poor: 25.90, gini: 0.379 },
  { year: 2024, rate: 9.03, poor: 25.22, gini: 0.379 },
];

// Indeks Pembangunan Manusia (BPS, 2015–2024).
export const HDI = [
  { year: 2015, value: 69.55 },
  { year: 2016, value: 70.18 },
  { year: 2017, value: 70.81 },
  { year: 2018, value: 71.39 },
  { year: 2019, value: 71.92 },
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 72.91 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Profil pembangunan manusia 2024 (BPS).
export const HUMAN_2024 = {
  lifeExpectancy: 74.15, // tahun
  expectedSchooling: 13.21, // tahun
  meanSchooling: 9.18, // tahun
  literacy: 96.6, // % usia 15+, 2023
  expenditurePerCapita: 12863, // Rp ribu per kapita per tahun (disesuaikan)
};

// 38 provinsi: penduduk estimasi pertengahan 2024 (BPS, juta jiwa).
// Angka dibulatkan ke 2 desimal; provinsi pemekaran Papua memakai estimasi 2024.
export const PROVINCES = [
  { name: "Jawa Barat", island: "Jawa", pop: 49.94 },
  { name: "Jawa Timur", island: "Jawa", pop: 41.81 },
  { name: "Jawa Tengah", island: "Jawa", pop: 38.01 },
  { name: "Sumatera Utara", island: "Sumatera", pop: 16.05 },
  { name: "Banten", island: "Jawa", pop: 12.43 },
  { name: "DKI Jakarta", island: "Jawa", pop: 10.68 },
  { name: "Sulawesi Selatan", island: "Sulawesi", pop: 9.49 },
  { name: "Lampung", island: "Sumatera", pop: 9.42 },
  { name: "Sumatera Selatan", island: "Sumatera", pop: 8.84 },
  { name: "Riau", island: "Sumatera", pop: 6.85 },
  { name: "Sumatera Barat", island: "Sumatera", pop: 5.76 },
  { name: "Nusa Tenggara Barat", island: "Bali & Nusa Tenggara", pop: 5.68 },
  { name: "Nusa Tenggara Timur", island: "Bali & Nusa Tenggara", pop: 5.66 },
  { name: "Kalimantan Barat", island: "Kalimantan", pop: 5.61 },
  { name: "Aceh", island: "Sumatera", pop: 5.45 },
  { name: "Bali", island: "Bali & Nusa Tenggara", pop: 4.34 },
  { name: "Kalimantan Selatan", island: "Kalimantan", pop: 4.26 },
  { name: "Kalimantan Timur", island: "Kalimantan", pop: 4.01 },
  { name: "Kalimantan Utara", island: "Kalimantan", pop: 0.73 },
  { name: "DI Yogyakarta", island: "Jawa", pop: 3.78 },
  { name: "Jambi", island: "Sumatera", pop: 3.62 },
  { name: "Sulawesi Tengah", island: "Sulawesi", pop: 3.10 },
  { name: "Sulawesi Tenggara", island: "Sulawesi", pop: 2.77 },
  { name: "Kalimantan Tengah", island: "Kalimantan", pop: 2.74 },
  { name: "Sulawesi Utara", island: "Sulawesi", pop: 2.70 },
  { name: "Kepulauan Riau", island: "Sumatera", pop: 2.24 },
  { name: "Bengkulu", island: "Sumatera", pop: 2.09 },
  { name: "Maluku", island: "Maluku & Papua", pop: 1.94 },
  { name: "Sulawesi Barat", island: "Sulawesi", pop: 1.60 },
  { name: "Bangka Belitung", island: "Sumatera", pop: 1.52 },
  { name: "Papua Pegunungan", island: "Maluku & Papua", pop: 1.47 },
  { name: "Maluku Utara", island: "Maluku & Papua", pop: 1.42 },
  { name: "Papua Tengah", island: "Maluku & Papua", pop: 1.35 },
  { name: "Gorontalo", island: "Sulawesi", pop: 1.24 },
  { name: "Papua", island: "Maluku & Papua", pop: 1.21 },
  { name: "Papua Barat Daya", island: "Maluku & Papua", pop: 0.62 },
  { name: "Papua Barat", island: "Maluku & Papua", pop: 0.56 },
  { name: "Papua Selatan", island: "Maluku & Papua", pop: 0.54 },
];

// Ekonomi terbesar dunia 2024 (Bank Dunia, WDI 2024, PDB nominal US$ triliun).
// Indonesia ditampilkan di baris terakhir sebagai pembanding.
export const WORLD_2024 = [
  { name: "Amerika Serikat", gdp: 29.18, pop: 340.1 },
  { name: "Tiongkok", gdp: 18.75, pop: 1412.0 },
  { name: "Jerman", gdp: 4.66, pop: 84.6 },
  { name: "Jepang", gdp: 4.03, pop: 124.5 },
  { name: "India", gdp: 3.91, pop: 1450.9 },
  { name: "Britania Raya", gdp: 3.64, pop: 69.1 },
  { name: "Prancis", gdp: 3.16, pop: 68.4 },
  { name: "Italia", gdp: 2.38, pop: 59.0 },
  { name: "Kanada", gdp: 2.24, pop: 40.0 },
  { name: "Brasil", gdp: 2.17, pop: 212.0 },
  { name: "Rusia", gdp: 2.16, pop: 144.8 },
  { name: "Korea Selatan", gdp: 1.87, pop: 51.7 },
  { name: "Indonesia", gdp: 1.40, pop: 281.6, highlight: true },
];

// Rilis data terbaru yang dikutip situs ini.
export const RELEASES = [
  { date: "Nov 2025", title: "Pertumbuhan Ekonomi Indonesia Triwulan III-2025", source: "BPS" },
  { date: "Okt 2025", title: "Ekspor Indonesia September 2025 mencapai US$ 23,79 miliar", source: "BPS" },
  { date: "Jul 2025", title: "Profil Kemiskinan di Indonesia, Maret 2025", source: "BPS" },
  { date: "Mei 2025", title: "Keadaan Ketenagakerjaan Indonesia, Februari 2025", source: "BPS" },
  { date: "Feb 2025", title: "Pertumbuhan Ekonomi Indonesia 2024: 5,03%", source: "BPS" },
  { date: "Jan 2025", title: "Indeks Pembangunan Manusia 2024: 75,02", source: "BPS" },
];

export const ISLANDS = ["Semua", "Jawa", "Sumatera", "Kalimantan", "Sulawesi", "Bali & Nusa Tenggara", "Maluku & Papua"];
