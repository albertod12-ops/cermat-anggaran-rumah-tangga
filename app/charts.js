// Charts: horizontal bars and a small trend chart, drawn with plain HTML/CSS
// so they render identically on desktop and phone, with no library.

import { rpShort } from './format.js';

// A labelled horizontal bar: label, bar (width % of max), value text.
export function barRow(label, value, max, color, note) {
  const w = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return `<div class="bar-row"><span class="bar-label">${label}</span>
    <span class="bar-track"><span class="bar-fill" style="width:${w}%;background:${color}"></span></span>
    <span class="bar-value">${rpShort(value)}${note ? ` <span class="bar-note">${note}</span>` : ''}</span></div>`;
}

// Six-month income vs spending trend: paired bars, tallest month = 100%.
export function trendChart(history) {
  const max = Math.max(...history.flatMap((h) => [h.income, h.spent]));
  const cols = history
    .map(
      (h) => `<div class="trend-col">
        <div class="trend-bars">
          <span class="trend-bar in" style="height:${Math.round((h.income / max) * 100)}%" title="Pemasukan ${h.month}"></span>
          <span class="trend-bar out" style="height:${Math.round((h.spent / max) * 100)}%" title="Pengeluaran ${h.month}"></span>
        </div>
        <span class="trend-month">${h.month.split(' ')[0]}</span>
        <span class="trend-fig">${rpShort(h.spent)}</span>
      </div>`,
    )
    .join('');
  return `<div class="trend">${cols}</div>
    <p class="legend"><span class="sw in"></span> Pemasukan &nbsp; <span class="sw out"></span> Pengeluaran</p>`;
}

// Donut-style split ring (50/30/20) via a conic-gradient disc.
export function splitRing(split) {
  const n = split.needsPct, w = split.wantsPct, s = split.savingsPct;
  return `<div class="ring" style="background:conic-gradient(#2e7d5b 0 ${n}%, #c98a2b ${n}% ${n + w}%, #3b6ea5 ${n + w}% 100%)">
    <div class="ring-hole"><strong>${s}%</strong><span>ditabung</span></div></div>`;
}
