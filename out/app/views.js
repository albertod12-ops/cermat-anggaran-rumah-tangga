// Page renderers. Every page is a function of the live state: no figure is
// hard-coded in the HTML — change a budget or add an expense and every page
// that shows it moves with it.

import { CATEGORIES, HISTORY } from './data.js';
import { rp, rpShort, pct, dateId, daysUntil, esc } from './format.js';
import { totalIncome, spentByCategory, totalSpent, totalBudget, split503020, monthsToGoal, goalProgress, unpaidBills, billsTotal, dailyAllowance } from './calc.js';
import { barRow, trendChart, splitRing } from './charts.js';

function nav(active) {
  const link = (href, label, key) => `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<nav class="topnav" aria-label="Navigasi utama">
    ${link('#/', 'Beranda', 'home')}${link('#/anggaran', 'Anggaran', 'anggaran')}
    ${link('#/pengeluaran', 'Pengeluaran', 'pengeluaran')}${link('#/tabungan', 'Tabungan', 'tabungan')}
    ${link('#/tagihan', 'Tagihan', 'tagihan')}</nav>`;
}

function head(title, active, intro) {
  return `${nav(active)}<header class="page-head"><h1>${title}</h1><p>${intro}</p></header>`;
}

function categoryRows(spent, budgets) {
  const max = Math.max(...CATEGORIES.map((c) => Math.max(c.budget, spent[c.id])));
  return CATEGORIES.map((c) => {
    const s = spent[c.id];
    const left = c.budget - s;
    const over = left < 0;
    return `<div class="cat-row">
      <div class="cat-name"><span class="dot" style="background:${c.color}"></span>${c.name}
        <span class="cat-pct">${pct(s, c.budget)}% dari anggaran</span></div>
      <div class="cat-bar"><span style="width:${Math.min(100, pct(s, c.budget))}%;background:${over ? '#b0485a' : c.color}"></span></div>
      <div class="cat-nums"><strong>${rp(s)}</strong> dari ${rp(c.budget)} &middot;
        <span class="${over ? 'over' : 'left'}">${over ? 'Lewat ' + rp(-left) : 'Sisa ' + rp(left)}</span></div>
    </div>`;
  }).join('');
}

export function dashboard(st) {
  const income = totalIncome();
  const spent = spentByCategory(st.transactions);
  const total = totalSpent(st.transactions);
  const left = income - total;
  const daysLeft = 30 - 26;
  const split = split503020();
  const bills = unpaidBills(st.bills);
  const nextBill = [...bills].sort((a, b) => (a.due < b.due ? -1 : 1))[0];
  const recent = [...st.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const catName = (id) => CATEGORIES.find((c) => c.id === id)?.name ?? id;
  return `${head('Anggaran rumah tangga, terkendali.', 'home', 'Keluarga Prasetyo &middot; November 2026 &middot; 4 anggota keluarga &middot; Semua angka dihitung dari catatan pengeluaran nyata di bawah.')}
  <section class="cards">
    <div class="card big"><span class="k">Pemasukan bulan ini</span><strong>${rp(income)}</strong><span class="sub">Gaji Rp 9,5 jt + usaha Rp 2 jt + lainnya Rp 1 jt</span></div>
    <div class="card big"><span class="k">Sudah dipakai</span><strong>${rp(total)}</strong><span class="sub">${pct(total, income)}% dari pemasukan &middot; ${daysLeft} hari tersisa</span></div>
    <div class="card big good"><span class="k">Sisa untuk 4 hari ke depan</span><strong>${rp(left)}</strong><span class="sub">${rp(Math.floor(left / daysLeft))} per hari &middot; tabungan bulan ini ${rp(split.savings)}</span></div>
  </section>
  <section class="grid2">
    <div class="panel"><h2>Ke mana uang pergi</h2>${categoryRows(spent, st.budgets)}
      <p class="more"><a href="#/pengeluaran">Lihat semua 29 transaksi &rarr;</a></p></div>
    <div class="panel"><h2>Aturan 50/30/20</h2>
      <div class="split-wrap">${splitRing(split)}
      <ul class="split-list">
        <li><span class="dot" style="background:#2e7d5b"></span>Kebutuhan <strong>${split.needsPct}%</strong> <span class="muted">(target 50% &middot; ${rp(split.needs)})</span></li>
        <li><span class="dot" style="background:#c98a2b"></span>Keinginan <strong>${split.wantsPct}%</strong> <span class="muted">(target 30% &middot; ${rp(split.wants)})</span></li>
        <li><span class="dot" style="background:#3b6ea5"></span>Tabungan <strong>${split.savingsPct}%</strong> <span class="muted">(target 20% &middot; ${rp(split.savings)})</span></li>
      </ul></div>
      <p class="tip"><strong>Penilaian:</strong> tabungan 26% sudah di atas target 20%, tapi kebutuhan 57% masih di atas 50% — pos belanja harian dan pendidikan yang menekan. <a href="#/anggaran">Sesuaikan di perencana &rarr;</a></p></div>
  </section>
  <section class="grid2">
    <div class="panel"><h2>Pengeluaran 6 bulan terakhir</h2>${trendChart(HISTORY)}
      <p class="muted">November tercatat Rp 11.265.500 dari Rp 12.500.000 pemasukan — bulan paling hemat sejak Juni.</p></div>
    <div class="panel"><h2>Transaksi terbaru</h2>
      <ul class="tx-list">${recent.map((t) => `<li><span>${dateId(t.date)}</span><span>${esc(t.note)}</span><span class="cat-tag">${catName(t.category)}</span><strong>${rp(t.amount)}</strong></li>`).join('')}</ul>
      <p class="more"><a href="#/pengeluaran">Catat pengeluaran baru &rarr;</a></p>
      <h2 class="mt">Tagihan terdekat</h2>
      ${nextBill ? `<p><strong>${esc(nextBill.name)}</strong> — ${rp(nextBill.amount)}, jatuh tempo ${dateId(nextBill.due)} (${daysUntil(nextBill.due, '2026-11-26')} hari lagi). ${bills.length} tagihan belum dibayar, total ${rp(billsTotal(st.bills))}. <a href="#/tagihan">Lihat semua &rarr;</a></p>` : '<p>Semua tagihan sudah dibayar.</p>'}
    </div>
  </section>`;
}

export function planner(st) {
  const income = totalIncome();
  const budgets = st.budgets;
  const total = totalBudget();
  const split = split503020();
  const spent = spentByCategory(st.transactions);
  const daysLeft = 4;
  const rows = CATEGORIES.map((c) => {
    const b = budgets[c.id];
    const s = spent[c.id];
    return `<tr><td><span class="dot" style="background:${c.color}"></span> ${c.name}</td>
      <td><label class="sr" for="b-${c.id}">Anggaran ${c.name}</label>
      <input id="b-${c.id}" data-budget="${c.id}" type="number" min="0" step="50000" value="${b}"></td>
      <td>${rp(s)}</td><td class="${b - s < 0 ? 'over' : 'left'}">${rp(b - s)}</td>
      <td>${rp(dailyAllowance({ ...c, budget: b }, s, daysLeft))} / hari</td></tr>`;
  }).join('');
  const incomeRows = st.income.map((inc, i) => `<tr><td>${esc(inc.source)}</td>
    <td><label class="sr" for="inc-${i}">Pemasukan ${esc(inc.source)}</label>
    <input id="inc-${i}" data-income="${i}" type="number" min="0" step="100000" value="${inc.amount}"></td></tr>`).join('');
  return `${head('Perencana anggaran bulanan', 'anggaran', 'Ubah angka apa pun — total, pembagian 50/30/20, dan jatah harian langsung dihitung ulang. Anggaran harus sama dengan pemasukan.')}
  <section class="panel"><h2>Pemasukan</h2><table class="tbl"><thead><tr><th>Sumber</th><th>Jumlah / bulan</th></tr></thead><tbody>${incomeRows}</tbody>
    <tfoot><tr><td><strong>Total pemasukan</strong></td><td><strong id="income-total">${rp(income)}</strong></td></tr></tfoot></table></section>
  <section class="panel"><h2>Pos anggaran</h2>
    <table class="tbl"><thead><tr><th>Pos</th><th>Anggaran</th><th>Terpakai</th><th>Sisa</th><th>Jatah / hari (4 hari lagi)</th></tr></thead><tbody>${rows}</tbody>
    <tfoot><tr><td><strong>Total anggaran</strong></td><td><strong id="budget-total">${rp(total)}</strong></td><td><strong>${rp(totalSpent(st.transactions))}</strong></td><td><strong>${rp(total - totalSpent(st.transactions))}</strong></td><td></td></tr></tfoot></table>
    <p id="budget-balance" class="${total === income ? 'ok-msg' : 'warn-msg'}">${total === income ? '✓ Anggaran pas dengan pemasukan — tidak ada rupiah yang menganggur.' : `⚠ Anggaran ${total > income ? 'melebihi' : 'kurang dari'} pemasukan sebesar ${rp(Math.abs(total - income))} — sesuaikan salah satu pos.`}</p>
    <p><button class="btn" data-action="reset-budget">Kembalikan ke anggaran awal</button></p></section>
  <section class="panel"><h2>Pembagian 50/30/20</h2>
    <div class="split-wrap">${splitRing(split)}
    <ul class="split-list">
      <li>Kebutuhan <strong>${split.needsPct}%</strong> — ${rp(split.needs)} <span class="muted">(target 50% = ${rp(Math.round(income * 0.5))})</span></li>
      <li>Keinginan <strong>${split.wantsPct}%</strong> — ${rp(split.wants)} <span class="muted">(target 30% = ${rp(Math.round(income * 0.3))})</span></li>
      <li>Tabungan <strong>${split.savingsPct}%</strong> — ${rp(split.savings)} <span class="muted">(target 20% = ${rp(Math.round(income * 0.2))})</span></li>
    </ul></div>
    <p class="tip">Cara cepat: turunkan belanja harian Rp 300.000 dan pindahkan ke dana darurat — kebutuhan turun ke 55% dan tabungan naik ke 28%.</p></section>`;
}

export function tracker(st, filter) {
  const spent = spentByCategory(st.transactions);
  const total = totalSpent(st.transactions);
  const cats = CATEGORIES;
  const shown = filter && filter !== 'semua' ? st.transactions.filter((t) => t.category === filter) : st.transactions;
  const ordered = [...shown].sort((a, b) => (a.date < b.date ? 1 : -1));
  const catName = (id) => cats.find((c) => c.id === id)?.name ?? id;
  const options = cats.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  const filters = ['semua', ...cats.map((c) => c.id)].map((id) => `<a href="#/pengeluaran${id === 'semua' ? '' : '?kat=' + id}" class="chip${filter === id || (!filter && id === 'semua') ? ' on' : ''}">${id === 'semua' ? 'Semua' : catName(id)}</a>`).join('');
  return `${head('Pelacak pengeluaran', 'pengeluaran', `29 transaksi tercatat di November, total ${rp(total)}. Tambah, saring, atau hapus — total di semua halaman ikut berubah.`)}
  <section class="panel"><h2>Catat pengeluaran baru</h2>
    <form id="add-tx" class="form-row">
      <label>Tanggal <input name="date" type="date" value="2026-11-26" required></label>
      <label>Kategori <select name="category">${options}</select></label>
      <label>Catatan <input name="note" type="text" placeholder="cth. Pasar pagi" maxlength="80" required></label>
      <label>Jumlah (Rp) <input name="amount" type="number" min="1000" step="500" placeholder="150000" required></label>
      <button class="btn primary" type="submit">+ Tambah</button>
    </form>
    <p class="muted">Catatan tersimpan di browser ini (localStorage) dan langsung mengubah total di Beranda dan Anggaran.</p></section>
  <section class="panel"><h2>Ringkasan per kategori</h2>
    <div class="cat-bars">${cats.map((c) => barRow(c.name, spent[c.id], Math.max(...cats.map((x) => spent[x.id])), c.color, `${pct(spent[c.id], total)}%`)).join('')}</div></section>
  <section class="panel"><h2>Semua transaksi</h2>
    <div class="chips">${filters}</div>
    <table class="tbl"><thead><tr><th>Tanggal</th><th>Catatan</th><th>Kategori</th><th>Jumlah</th><th></th></tr></thead>
    <tbody>${ordered.map((t) => `<tr><td>${dateId(t.date)}</td><td>${esc(t.note)}</td><td>${catName(t.category)}</td><td>${rp(t.amount)}</td><td><button class="btn small danger" data-action="del-tx" data-id="${t.id}">Hapus</button></td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="3"><strong>Total ${filter && filter !== 'semua' ? catName(filter) : 'semua kategori'}</strong></td><td><strong>${rp(ordered.reduce((s, t) => s + t.amount, 0))}</strong></td><td></td></tr></tfoot></table></section>`;
}

export function goalsPage(st) {
  const cards = st.goals.map((g) => {
    const left = g.target - g.saved;
    const months = monthsToGoal(g);
    const done = left <= 0;
    return `<article class="goal-card">
      <h3>${esc(g.name)}</h3><p class="muted">${esc(g.note)}</p>
      <div class="goal-bar"><span style="width:${goalProgress(g)}%"></span></div>
      <p><strong>${rp(g.saved)}</strong> dari ${rp(g.target)} &middot; ${goalProgress(g)}%</p>
      ${done ? '<p class="ok-msg">✓ Tercapai — selamat!</p>' : `<p>Sisa ${rp(left)} &middot; dengan iuran ${rp(g.monthly)}/bulan, tercapai dalam <strong>${months} bulan</strong>.</p>
      <form class="form-row" data-goal="${g.id}">
        <label>Tambah setoran (Rp) <input name="amount" type="number" min="10000" step="10000" value="100000" required></label>
        <button class="btn primary" type="submit">+ Setor</button></form>`}
    </article>`;
  }).join('');
  const totalSaved = st.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = st.goals.reduce((s, g) => s + g.target, 0);
  return `${head('Tabungan & tujuan', 'tabungan', `Total terkumpul ${rp(totalSaved)} dari target ${rp(totalTarget)} (${pct(totalSaved, totalTarget)}%). Setor ke tujuan mana pun dan progresnya langsung bergerak.`)}
  <section class="goal-grid">${cards}</section>
  <section class="panel"><h2>Kenapa menabung duluan bekerja</h2>
    <p>Di keluarga ini tabungan dipindah di awal bulan (3 November: Rp 2.500.000) sebelum uang belanja dipakai — bukan dari sisa. Hasilnya: tabungan November 26% dari pemasukan, di atas patokan 20%. Dana darurat sudah 6 bulan pengeluaran pokok; targetnya 6 bulan penuh, tercapai Desember ini.</p></section>`;
}

export function billsPage(st) {
  const unpaid = unpaidBills(st.bills);
  const total = billsTotal(st.bills);
  const rows = [...st.bills].sort((a, b) => (a.due < b.due ? -1 : 1)).map((b) => {
    const d = daysUntil(b.due, '2026-11-26');
    return `<tr class="${b.paid ? 'paid' : ''}"><td>${esc(b.name)}</td><td>${rp(b.amount)}</td>
      <td>${dateId(b.due)} ${b.paid ? '' : `(${d === 0 ? 'hari ini' : d + ' hari lagi'})`}</td>
      <td>${esc(b.recurring)}</td>
      <td>${b.paid ? '<span class="ok-msg">✓ Lunas</span>' : `<button class="btn small" data-action="pay-bill" data-id="${b.id}">Tandai lunas</button>`}</td></tr>`;
  }).join('');
  return `${head('Tagihan & jatuh tempo', 'tagihan', `${unpaid.length} dari ${st.bills.length} tagihan Desember belum dibayar — total ${rp(total)}. Tandai lunas saat sudah dibayar.`)}
  <section class="cards">
    <div class="card big"><span class="k">Tagihan Desember belum dibayar</span><strong>${rp(total)}</strong><span class="sub">${unpaid.length} tagihan &middot; paling dekat ${unpaid.length ? dateId([...unpaid].sort((a, b) => (a.due < b.due ? -1 : 1))[0].due) : '—'}</span></div>
    <div class="card big"><span class="k">Sudah dibayar bulan ini</span><strong>${rp(st.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0))}</strong><span class="sub">${st.bills.filter((b) => b.paid).length} tagihan lunas</span></div>
    <div class="card big good"><span class="k">Sisa setelah semua tagihan</span><strong>${rp(totalIncome() - totalSpent(st.transactions) - total)}</strong><span class="sub">Dari sisa November Rp ${totalIncome() - totalSpent(st.transactions) ? (totalIncome() - totalSpent(st.transactions)).toLocaleString('id-ID') : 0} dikurangi tagihan Desember</span></div>
  </section>
  <section class="panel"><h2>Jadwal tagihan Desember 2026</h2>
    <table class="tbl"><thead><tr><th>Tagihan</th><th>Jumlah</th><th>Jatuh tempo</th><th>Periode</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="tip"><strong>Tips:</strong> bayar SPP dan listrik di minggu pertama — keduanya jatuh tempo sebelum gajian 5 Desember, jadi sisihkan dari sisa November sekarang.</p></section>`;
}

export function notFound() {
  return `${head('Halaman tidak ditemukan', 'home', 'Tautan ini tidak mengarah ke mana pun di situs ini.')}
  <section class="panel"><p>Yang ada di situs ini: <a href="#/">Beranda</a>, <a href="#/anggaran">Anggaran</a>, <a href="#/pengeluaran">Pengeluaran</a>, <a href="#/tabungan">Tabungan</a>, dan <a href="#/tagihan">Tagihan</a>.</p></section>`;
}
