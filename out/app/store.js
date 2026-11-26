// State: the live household books. Seeds from data.js, keeps user edits in
// localStorage, and always recomputes totals from the transaction list —
// no total is ever stored separately, so the pages can never disagree.

import { CATEGORIES, TRANSACTIONS, GOALS, BILLS, INCOME, HOUSEHOLD } from './data.js';

const KEY = 'cermat-nov2026-v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.bills)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function freshState() {
  return {
    income: INCOME.map((i) => ({ ...i })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    goals: GOALS.map((g) => ({ ...g })),
    bills: BILLS.map((b) => ({ ...b })),
  };
}

export const state = load() || freshState();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode: the site still works for the session, it just forgets.
  }
}

export function resetAll() {
  const fresh = freshState();
  Object.assign(state, fresh);
  save();
}

export function addTransaction(category, note, amount, date) {
  const id = 'u' + Date.now().toString(36);
  state.transactions.push({ id, date, category, note, amount });
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : 1));
  save();
  return id;
}

export function removeTransaction(id) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i >= 0) {
    state.transactions.splice(i, 1);
    save();
    return true;
  }
  return false;
}

export function setBudget(categoryId, amount) {
  if (state.budgets[categoryId] === undefined) return false;
  state.budgets[categoryId] = Math.max(0, Math.round(amount) || 0);
  save();
  return true;
}

export function setIncome(index, amount) {
  if (!state.income[index]) return false;
  state.income[index].amount = Math.max(0, Math.round(amount) || 0);
  save();
  return true;
}

export function addToGoal(goalId, amount) {
  const g = state.goals.find((x) => x.id === goalId);
  if (!g) return false;
  g.saved = Math.min(g.target, g.saved + Math.max(0, Math.round(amount) || 0));
  save();
  return true;
}

export function toggleBillPaid(billId) {
  const b = state.bills.find((x) => x.id === billId);
  if (!b) return false;
  b.paid = !b.paid;
  save();
  return true;
}

export function categories() {
  return CATEGORIES.map((c) => ({ ...c, budget: state.budgets[c.id] }));
}

export function household() {
  return HOUSEHOLD;
}
