// Router and wiring: hash routes, form handling, live re-render.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { state, save, addTransaction, removeTransaction, setBudget, setIncome, addToGoal, toggleBillPaid, resetAll } from './store.js';
import { dashboard, planner, tracker, goalsPage, billsPage, notFound } from './views.js';

const app = document.getElementById('app');

function route() {
  const hash = location.hash || '#/';
  const [path, query] = hash.slice(1).split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '/', filter: params.get('kat') || 'semua' };
}

function render() {
  window.__shotReady = false;
  const { path, filter } = route();
  let html;
  if (path === '/') { document.title = 'Cermat — Anggaran Rumah Tangga'; html = dashboard(state); }
  else if (path === '/anggaran') { document.title = 'Perencana Anggaran | Cermat'; html = planner(state); }
  else if (path === '/pengeluaran') { document.title = 'Pelacak Pengeluaran | Cermat'; html = tracker(state, filter); }
  else if (path === '/tabungan') { document.title = 'Tabungan & Tujuan | Cermat'; html = goalsPage(state); }
  else if (path === '/tagihan') { document.title = 'Tagihan & Jatuh Tempo | Cermat'; html = billsPage(state); }
  else { document.title = 'Tidak ditemukan | Cermat'; html = notFound(); }
  app.innerHTML = html;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'add-tx') {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')));
    const note = String(data.get('note') || '').trim();
    const category = String(data.get('category'));
    const date = String(data.get('date')) || '2026-11-26';
    if (amount > 0 && note && category) {
      addTransaction(category, note, amount, date);
      render();
      const msg = document.querySelector('.form-row');
      if (msg) msg.insertAdjacentHTML('afterend', '<p class="ok-msg">✓ Tercatat: ' + note + ' — Rp ' + amount.toLocaleString('id-ID') + '.</p>');
    }
    return;
  }
  const goalId = form.getAttribute('data-goal');
  if (goalId) {
    const amount = Math.round(Number(new FormData(form).get('amount')));
    if (amount > 0) {
      addToGoal(goalId, amount);
      render();
    }
  }
});

app.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');
  if (action === 'del-tx') {
    if (removeTransaction(btn.getAttribute('data-id'))) render();
  } else if (action === 'pay-bill') {
    if (toggleBillPaid(btn.getAttribute('data-id'))) render();
  } else if (action === 'reset-budget') {
    resetAll();
    render();
  }
});

app.addEventListener('input', (e) => {
  const el = e.target;
  if (el.hasAttribute('data-budget')) {
    setBudget(el.getAttribute('data-budget'), Number(el.value));
    render();
    const again = document.querySelector(`[data-budget="${el.getAttribute('data-budget')}"]`);
    if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
  } else if (el.hasAttribute('data-income')) {
    setIncome(Number(el.getAttribute('data-income')), Number(el.value));
    render();
    const again = document.querySelector(`[data-income="${el.getAttribute('data-income')}"]`);
    if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
  }
});

window.addEventListener('hashchange', render);
render();
