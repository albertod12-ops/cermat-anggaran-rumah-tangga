// Budget math, pure functions so the numbers on every page agree.
// All figures come from data.js; nothing here invents a number.

import { CATEGORIES, TRANSACTIONS, INCOME, GOALS, BILLS } from './data.js';

export function totalIncome() {
  return INCOME.reduce((s, i) => s + i.amount, 0);
}

export function spentByCategory(transactions) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of transactions) {
    if (out[t.category] !== undefined) out[t.category] += t.amount;
  }
  return out;
}

export function totalSpent(transactions) {
  return transactions.reduce((s, t) => s + t.amount, 0);
}

export function totalBudget() {
  return CATEGORIES.reduce((s, c) => s + c.budget, 0);
}

// 50/30/20 split: needs / wants / savings, from the live budgets.
export function split503020() {
  const groups = { needs: 0, wants: 0, savings: 0 };
  for (const c of CATEGORIES) groups[c.group] += c.budget;
  const income = totalIncome();
  return {
    needs: groups.needs,
    wants: groups.wants,
    savings: groups.savings,
    needsPct: Math.round((groups.needs / income) * 100),
    wantsPct: Math.round((groups.wants / income) * 100),
    savingsPct: Math.round((groups.savings / income) * 100),
    target: { needs: 50, wants: 30, savings: 20 },
  };
}

// Months left to finish a goal at its monthly contribution (Infinity = stalled).
export function monthsToGoal(goal) {
  const left = goal.target - goal.saved;
  if (left <= 0) return 0;
  if (!goal.monthly || goal.monthly <= 0) return Infinity;
  return Math.ceil(left / goal.monthly);
}

export function goalProgress(goal) {
  return Math.min(100, Math.round((goal.saved / goal.target) * 100));
}

export function unpaidBills(bills) {
  return bills.filter((b) => !b.paid);
}

export function billsTotal(bills) {
  return bills.reduce((s, b) => s + (b.paid ? 0 : b.amount), 0);
}

// What the household may still spend per day until month end, per category.
export function dailyAllowance(category, spent, daysLeft) {
  if (daysLeft <= 0) return 0;
  return Math.max(0, Math.floor((category.budget - spent) / daysLeft));
}

// Self-check used by the test run: seed transactions must add up exactly.
export function seedCheck() {
  const spent = spentByCategory(TRANSACTIONS);
  const expected = {
    belanja: 2415000, makan: 1086500, transport: 742000, tagihan: 1450000,
    pendidikan: 1500000, kesehatan: 325000, hiburan: 285000,
    tabungan: 2500000, darurat: 750000, lain: 212000,
  };
  const bad = Object.keys(expected).filter((k) => spent[k] !== expected[k]);
  return { ok: bad.length === 0, bad, total: totalSpent(TRANSACTIONS), expectedTotal: 11265500 };
}

export { GOALS, BILLS };
