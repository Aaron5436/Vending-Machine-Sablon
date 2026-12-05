export const COMPANY_PROFILE = {
  brand: 'BAILEY',
  company: 'PT Bailey De Haine',
  productTitle: 'Custom T-Shirt Printer',
  tagline: 'Express yourself through your own design.',
  speedClaim: '5–10 Menit/Pcs',
  city: 'Surakarta',
  targetPrice: 75000,
  marketplaceAvgPrice: 138000,
  savingsPercent: 46,
  machineCount: 2,
  maxDailyCapacity: 120,
  locations: ['Area Kampus UNS', 'Pusat Perbelanjaan (Mal)', 'Stasiun & Transit', 'Destinasi Wisata Solo'],
  team: [
    { name: 'M. Darrel Pradipta', nim: 'F0225074', role: 'Operasional & Mesin' },
    { name: 'Ristina Meiza S.', nim: 'F0225090', role: 'Pemasaran & Kemitraan' },
    { name: 'Tsania Wildatinnabila', nim: 'F0225094', role: 'Keuangan & Riset' },
    { name: 'Aaron Athalah P.S.', nim: 'F0225097', role: 'Sistem Digital & UI/UX' },
    { name: 'Adilla Shinta R.', nim: 'F0225098', role: 'Desain & Konten' },
  ],
};

export const MARKET_METRICS = [
  {
    label: 'TAM (Surakarta)',
    value: 'Rp 903 Miliar/th',
    detail: '520 rb penduduk & 5,5 jt wisatawan',
  },
  {
    label: 'SAM (Usia 17–25 th)',
    value: 'Rp 11,175 Miliar/th',
    detail: '74.500 prospek aktif (lokal & wisata)',
  },
  {
    label: 'SOM Tahun 1 (3% SAM)',
    value: 'Rp 335,25 Juta/th',
    detail: '4.470 pcs/th · ±12 pcs/hari (2 mesin)',
  },
  {
    label: 'Validasi Lapangan (GOOTB)',
    value: '76% JTBD Sesuai',
    detail: '19/25 responden cocok · 52% urgensi tinggi',
  },
];

export interface CompetitorRow {
  name: string;
  type: 'Langsung' | 'Tak Langsung' | 'BAILEY';
  price: string;
  leadTime: string;
  customOption: string;
  limitation: string;
}

export const COMPETITOR_ROWS: CompetitorRow[] = [
  {
    name: 'BAILEY (PT Bailey De Haine)',
    type: 'BAILEY',
    price: 'Rp 75.000/pcs',
    leadTime: '5–10 menit langsung jadi',
    customOption: 'Template & upload QR, bisa kaos sendiri',
    limitation: 'Perlu edukasi merek baru & stok ukuran rutin',
  },
  {
    name: 'Marketplace DTF (New States / Tokopedia)',
    type: 'Langsung',
    price: 'Rp 138.000/pcs',
    leadTime: 'PreOrder + kirim 2–7 hari',
    customOption: 'Desain bebas full colour',
    limitation: 'Harga lebih tinggi 46% & harus menunggu kirim',
  },
  {
    name: 'Cobottex & Wowbasic',
    type: 'Langsung',
    price: 'Rp 90.000 – Rp 100.000',
    leadTime: 'Pesan online, tunggu produksi',
    customOption: 'Kaos polos + sablon satuan',
    limitation: 'Tidak tersedia instan di lokasi keramaian',
  },
  {
    name: 'Stiker Iron-On DIY (Lazada / PasTee)',
    type: 'Tak Langsung',
    price: 'Rp 71.900 – Rp 122.900',
    leadTime: '2–7 hari kirim + setrika sendiri',
    customOption: 'Tempel film transfer mandiri',
    limitation: 'Hasil bergantung keahlian setrika sendiri',
  },
  {
    name: 'Cititex Solo',
    type: 'Tak Langsung',
    price: 'Rp 55.000 – Rp 75.000',
    leadTime: '1 hari jadi di outlet',
    customOption: 'DTF / Polyflex / Bordir',
    limitation: 'Antrean padat jam sibuk, harus ke outlet',
  },
];

export const FUNNEL_STAGES = [
  {
    step: '01. Awareness',
    metric: '74.500 prospek SAM · Kampus, Mal & Transit',
    summary: 'Pelajar, mahasiswa (17–25 th), dan wisatawan mengenal mesin sablon instan tanpa antre.',
  },
  {
    step: '02. Interest',
    metric: '76% responden JTBD sesuai · 52% urgensi tinggi',
    summary: 'Tertarik cetak satuan (1 pcs), tanpa MOQ, dalam 5–10 menit untuk event atau kado.',
  },
  {
    step: '03. Consideration',
    metric: 'Rp 75.000/pcs · 46% lebih hemat vs marketplace',
    summary: 'Melihat preview desain langsung di layar dan contoh fisik kain & hasil sablon DTF/DTG.',
  },
  {
    step: '04. Conversion',
    metric: 'Target 4.470 pcs/tahun · ±12 pcs/hari',
    summary: 'Unggah desain via QR, pilih ukuran/opsi kaos sendiri, bayar QRIS, ambil kaos di tempat.',
  },
  {
    step: '05. Loyalty & Advocacy',
    metric: 'Asumsi repeat order 2x/tahun · UGC Medsos',
    summary: 'Promo paket komunitas kampus dan kampanye #CetakTanpaAntre memicu word-of-mouth organik.',
  },
];

export const TRIPLE_BOTTOM_LINE = [
  {
    pillar: 'Profit (Ekonomi)',
    point: 'Harga terjangkau Rp 75.000/pcs, operasional self-service QRIS, dan bebas risiko stok mati.',
  },
  {
    pillar: 'People (Sosial)',
    point: 'Akses sablon satuan tanpa MOQ untuk mahasiswa, komunitas, UMKM, dan wisatawan.',
  },
  {
    pillar: 'Planet (Lingkungan)',
    point: 'Produksi on-demand mencegah overproduction, memakai tinta ramah lingkungan & kemasan ringkas.',
  },
];
