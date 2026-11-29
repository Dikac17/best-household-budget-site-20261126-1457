// Hearth — router + wiring. Hash routes reach every view; every control on
// every view does what it says, and every change is saved to localStorage
// and re-rendered from the same state the numbers come from.
import { state, saveState, resetState, CATEGORIES, categoryLabel } from './data.js';
import {
  renderDashboard, renderTransactions, renderBudgets, renderBills,
  renderGoals, renderReports,
} from './views.js';

const VIEW = document.getElementById('view');
const ROUTES = {
  '': renderDashboard,
  dashboard: renderDashboard,
  transactions: renderTransactions,
  budgets: renderBudgets,
  bills: renderBills,
  goals: renderGoals,
  reports: renderReports,
};

let txFilter = { q: '', cat: 'all', kind: 'all' };

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [name] = hash.split('?');
  const render = ROUTES[name] ?? renderDashboard;
  VIEW.innerHTML = name === 'transactions' ? render(txFilter) : render();
  document.querySelectorAll('.nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#/${name === '' ? 'dashboard' : name}`);
  });
  wireView(name);
  window.scrollTo(0, 0);
}

function wireView(name) {
  if (name === 'transactions' || name === '') {
    const form = document.getElementById('add-tx');
    if (form) form.addEventListener('submit', onAddTx);
    const search = document.getElementById('tx-search');
    if (search) search.addEventListener('input', () => { txFilter.q = search.value; refreshTxList(); });
    const cat = document.getElementById('tx-cat');
    if (cat) cat.addEventListener('change', () => { txFilter.cat = cat.value; route(); });
    const kind = document.getElementById('tx-kind');
    if (kind) kind.addEventListener('change', () => { txFilter.kind = kind.value; route(); });
  }
  if (name === 'budgets') {
    document.querySelectorAll('.budget-edit').forEach((f) => f.addEventListener('submit', onEditBudget));
  }
  if (name === 'goals') {
    const form = document.getElementById('add-goal');
    if (form) form.addEventListener('submit', onAddGoal);
  }
}

function refreshTxList() {
  // Re-render only the table + counts, keeping the search box focused.
  const pos = document.getElementById('tx-search')?.selectionStart ?? 0;
  route();
  const search = document.getElementById('tx-search');
  if (search) { search.focus(); search.setSelectionRange(pos, pos); }
}

function onAddTx(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const amount = Number(fd.get('amount'));
  const desc = String(fd.get('desc')).trim();
  const date = String(fd.get('date'));
  const cat = String(fd.get('cat'));
  const kind = String(fd.get('kind'));
  const msg = document.getElementById('add-tx-msg');
  if (!desc || !date || !(amount > 0) || !CATEGORIES.some((c) => c.id === cat)) {
    if (msg) msg.textContent = 'Please fill in every field with a valid amount.';
    return;
  }
  state.transactions.push({
    id: 'u' + Date.now().toString(36),
    date, desc, cat, amount: Math.round(amount * 100) / 100, kind,
  });
  saveState();
  if (msg) msg.textContent = `Added “${desc}” — ${kind === 'income' ? '+' : '−'}$${amount.toFixed(2)}. Totals updated everywhere.`;
  e.target.reset();
  e.target.querySelector('[name="date"]').value = '2026-11-29';
  route();
}

function onEditBudget(e) {
  e.preventDefault();
  const cat = e.target.dataset.cat;
  const limit = Number(new FormData(e.target).get('limit'));
  if (!(limit >= 0)) return;
  state.budgets[cat] = limit;
  saveState();
  route();
}

function onAddGoal(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const name = String(fd.get('name')).trim();
  const target = Number(fd.get('target'));
  const saved = Number(fd.get('saved'));
  const note = String(fd.get('note')).trim() || 'A new thing to save for';
  const msg = document.getElementById('add-goal-msg');
  if (!name || !(target > 0) || !(saved >= 0)) {
    if (msg) msg.textContent = 'Please give the goal a name and a target above $0.';
    return;
  }
  state.goals.push({ id: 'g' + Date.now().toString(36), name, target, saved, note });
  saveState();
  if (msg) msg.textContent = `Goal “${name}” added.`;
  route();
}

// Delegated clicks: delete transaction, pay/unpay bill, add money to a goal.
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === 'delete-tx') {
    const i = state.transactions.findIndex((t) => t.id === id);
    if (i >= 0) {
      state.transactions.splice(i, 1);
      saveState();
      route();
    }
  } else if (action === 'pay-bill' || action === 'unpay-bill') {
    const bill = state.bills.find((b) => b.id === id);
    if (bill) {
      bill.paid = action === 'pay-bill';
      saveState();
      route();
    }
  } else if (action === 'add-goal') {
    const goal = state.goals.find((g) => g.id === id);
    if (goal) {
      goal.saved += Number(btn.dataset.amount);
      saveState();
      route();
    }
  } else if (action === 'reset-demo') {
    if (window.confirm('Reset all data back to the November 2026 demo figures?')) {
      resetState();
      txFilter = { q: '', cat: 'all', kind: 'all' };
      route();
    }
  }
});

window.addEventListener('hashchange', route);
route();
