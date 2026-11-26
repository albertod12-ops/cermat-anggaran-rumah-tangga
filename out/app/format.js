// Formatting helpers: rupiah, dates and percentages. One place, so every
// page prints the same number the same way.

export function rp(n) {
  const v = Math.round(Number(n) || 0);
  return 'Rp ' + v.toLocaleString('id-ID');
}

export function rpShort(n) {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1000000) return 'Rp ' + (v / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' jt';
  if (Math.abs(v) >= 1000) return 'Rp ' + Math.round(v / 1000) + ' rb';
  return rp(v);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function dateId(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

export function daysUntil(iso, todayIso) {
  const a = new Date(iso + 'T00:00:00');
  const b = new Date(todayIso + 'T00:00:00');
  return Math.round((a - b) / 86400000);
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
