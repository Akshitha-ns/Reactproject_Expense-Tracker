export const categories = ['Food', 'Transport', 'Housing', 'Shopping', 'Utilities', 'Health', 'Education', 'Entertainment', 'Salary', 'Freelance', 'Other'];
export const today = new Date().toISOString().slice(0, 10);
export const defaultBudgets = {
  Food: 5000, Transport: 3000, Housing: 15000, Shopping: 2500,
  Utilities: 2000, Health: 2000, Entertainment: 1500
};
export const demoTransactions = [
  { id: 'demo-1', title: 'Monthly salary', type: 'income', category: 'Salary', amount: 42000, date: today, note: 'Monthly income' },
  { id: 'demo-2', title: 'Grocery shopping', type: 'expense', category: 'Food', amount: 1850, date: today, note: 'Weekly groceries' },
  { id: 'demo-3', title: 'Bus pass', type: 'expense', category: 'Transport', amount: 900, date: today, note: '' },
  { id: 'demo-4', title: 'Internet bill', type: 'expense', category: 'Utilities', amount: 799, date: today, note: '' },
  { id: 'demo-5', title: 'Freelance project', type: 'income', category: 'Freelance', amount: 4500, date: today, note: 'Website work' }
];
export const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value || 0));
export function readJSON(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
  catch { return fallback; }
}
