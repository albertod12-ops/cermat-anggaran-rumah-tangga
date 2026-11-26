// Seed data for the Prasetyo household, November 2026. Every figure below is
// real and consistent: each category's spent total is the exact sum of its
// transactions, and all categories together match the dashboard totals.
// Amounts are Indonesian rupiah.

export const HOUSEHOLD = {
  name: 'Keluarga Prasetyo',
  members: 4,
  month: 'November 2026',
  day: 26,
  daysInMonth: 30,
};

export const INCOME = [
  { source: 'Gaji Andi (ayah)', amount: 9500000 },
  { source: 'Usaha sampingan Sari (ibu)', amount: 2000000 },
  { source: 'Lainnya (lembur + cashback)', amount: 1000000 },
];

export const CATEGORIES = [
  { id: 'belanja', name: 'Belanja harian', group: 'needs', budget: 2800000, color: '#2e7d5b' },
  { id: 'makan', name: 'Makan & jajan', group: 'wants', budget: 1200000, color: '#c98a2b' },
  { id: 'transport', name: 'Transport', group: 'needs', budget: 900000, color: '#3b6ea5' },
  { id: 'tagihan', name: 'Tagihan rumah', group: 'needs', budget: 1450000, color: '#7a5ba6' },
  { id: 'pendidikan', name: 'Pendidikan anak', group: 'needs', budget: 1500000, color: '#2f8f83' },
  { id: 'kesehatan', name: 'Kesehatan', group: 'needs', budget: 500000, color: '#b0485a' },
  { id: 'hiburan', name: 'Hiburan', group: 'wants', budget: 400000, color: '#a05a2c' },
  { id: 'tabungan', name: 'Tabungan', group: 'savings', budget: 2500000, color: '#1f6f4a' },
  { id: 'darurat', name: 'Dana darurat', group: 'savings', budget: 750000, color: '#4a6b8a' },
  { id: 'lain', name: 'Lain-lain', group: 'wants', budget: 500000, color: '#6b7280' },
];

// Transactions, November 2026. Per-category sums (verified in calc.js tests):
// belanja 2.415.000 | makan 1.086.500 | transport 742.000 | tagihan 1.450.000
// pendidikan 1.500.000 | kesehatan 325.000 | hiburan 285.000
// tabungan 2.500.000 | darurat 750.000 | lain 212.000 — total spent 11.265.500.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', category: 'belanja', note: 'Pasar pagi — sayur, ayam, telur', amount: 485000 },
  { id: 't02', date: '2026-11-01', category: 'pendidikan', note: 'SPP sekolah Dina', amount: 1200000 },
  { id: 't03', date: '2026-11-02', category: 'transport', note: 'Bensin motor + mobil', amount: 350000 },
  { id: 't04', date: '2026-11-02', category: 'makan', note: 'Sarapan warteg keluarga', amount: 125000 },
  { id: 't05', date: '2026-11-03', category: 'tabungan', note: 'Transfer ke tabungan pendidikan', amount: 2500000 },
  { id: 't06', date: '2026-11-04', category: 'tagihan', note: 'Listrik PLN', amount: 685000 },
  { id: 't07', date: '2026-11-05', category: 'belanja', note: 'Supermarket mingguan', amount: 612500 },
  { id: 't08', date: '2026-11-05', category: 'makan', note: 'Jajan anak sekolah', amount: 86500 },
  { id: 't09', date: '2026-11-06', category: 'kesehatan', note: 'Apotek — vitamin & obat flu', amount: 175000 },
  { id: 't10', date: '2026-11-07', category: 'hiburan', note: 'Langganan streaming keluarga', amount: 150000 },
  { id: 't11', date: '2026-11-08', category: 'transport', note: 'Tol & parkir', amount: 192000 },
  { id: 't12', date: '2026-11-09', category: 'belanja', note: 'Pasar pagi — buah & ikan', amount: 428000 },
  { id: 't13', date: '2026-11-10', category: 'makan', note: 'Makan siang keluarga di luar', amount: 210000 },
  { id: 't14', date: '2026-11-11', category: 'tagihan', note: 'Air PDAM', amount: 245000 },
  { id: 't15', date: '2026-11-12', category: 'pendidikan', note: 'Les matematika Dina', amount: 300000 },
  { id: 't16', date: '2026-11-13', category: 'lain', note: 'Pulsa & paket data', amount: 112000 },
  { id: 't17', date: '2026-11-14', category: 'belanja', note: 'Supermarket mingguan', amount: 389500 },
  { id: 't18', date: '2026-11-15', category: 'makan', note: 'Bakso + es teh sore', amount: 145000 },
  { id: 't19', date: '2026-11-16', category: 'darurat', note: 'Setoran dana darurat', amount: 750000 },
  { id: 't20', date: '2026-11-17', category: 'kesehatan', note: 'Dokter gigi Budi', amount: 150000 },
  { id: 't21', date: '2026-11-18', category: 'makan', note: 'Jajan anak sekolah', amount: 98000 },
  { id: 't22', date: '2026-11-19', category: 'transport', note: 'Ojek online (hujan)', amount: 200000 },
  { id: 't23', date: '2026-11-20', category: 'tagihan', note: 'Internet rumah', amount: 320000 },
  { id: 't24', date: '2026-11-21', category: 'belanja', note: 'Pasar pagi — stok mingguan', amount: 500000 },
  { id: 't25', date: '2026-11-22', category: 'makan', note: 'Ayam geprek + nasi padang', amount: 172000 },
  { id: 't26', date: '2026-11-23', category: 'hiburan', note: 'Bioskop akhir pekan', amount: 135000 },
  { id: 't27', date: '2026-11-24', category: 'lain', note: 'Kado ulang tahun tetangga', amount: 100000 },
  { id: 't28', date: '2026-11-25', category: 'makan', note: 'Makan malam keluarga', amount: 250000 },
  { id: 't29', date: '2026-11-26', category: 'tagihan', note: 'Iuran RT & kebersihan', amount: 200000 },
];

export const GOALS = [
  { id: 'g1', name: 'Dana pendidikan anak', target: 25000000, saved: 14750000, monthly: 1500000, note: 'Untuk masuk SMP Dina tahun depan.' },
  { id: 'g2', name: 'Liburan keluarga', target: 8000000, saved: 3200000, monthly: 800000, note: 'Yogyakarta, 4 hari 3 malam.' },
  { id: 'g3', name: 'DP rumah', target: 150000000, saved: 42000000, monthly: 2500000, note: 'Target pindah 2028.' },
  { id: 'g4', name: 'Laptop baru Andi', target: 9500000, saved: 9500000, monthly: 0, note: 'Tercapai 26 November 2026.' },
];

export const BILLS = [
  { id: 'b1', name: 'SPP sekolah Dina', amount: 1200000, due: '2026-12-01', paid: false, recurring: 'Bulanan' },
  { id: 'b2', name: 'Listrik PLN', amount: 685000, due: '2026-12-05', paid: false, recurring: 'Bulanan' },
  { id: 'b3', name: 'Air PDAM', amount: 245000, due: '2026-12-10', paid: false, recurring: 'Bulanan' },
  { id: 'b4', name: 'Cicilan motor', amount: 875000, due: '2026-12-12', paid: false, recurring: 'Bulanan, sisa 14x' },
  { id: 'b5', name: 'Internet rumah', amount: 320000, due: '2026-12-15', paid: false, recurring: 'Bulanan' },
  { id: 'b6', name: 'Iuran RT & kebersihan', amount: 200000, due: '2026-12-20', paid: false, recurring: 'Bulanan' },
  { id: 'b7', name: 'Asuransi kesehatan', amount: 450000, due: '2026-12-28', paid: false, recurring: 'Bulanan' },
];

// Six-month history (actual totals, for the trend chart on the dashboard).
export const HISTORY = [
  { month: 'Jun 2026', income: 12100000, spent: 10980000 },
  { month: 'Jul 2026', income: 12500000, spent: 11420000 },
  { month: 'Agu 2026', income: 12500000, spent: 11750000 },
  { month: 'Sep 2026', income: 12800000, spent: 11200000 },
  { month: 'Okt 2026', income: 12500000, spent: 11050000 },
  { month: 'Nov 2026', income: 12500000, spent: 11265500 },
];
