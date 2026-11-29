// Hearth — seed data for November 2026 + state helpers.
// Every figure the site shows is computed from these transactions, so the
// dashboard, budgets, bills and reports can never disagree with each other.
// Amounts are USD. Dates are ISO (November 2026).

export const MONTH = 'November 2026';
export const HOUSEHOLD = 'The Alvarez Household';

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6b4f' },
  { id: 'groceries', label: 'Groceries', color: '#7a9e3f' },
  { id: 'dining', label: 'Dining Out', color: '#d97706' },
  { id: 'transport', label: 'Transport', color: '#2563eb' },
  { id: 'utilities', label: 'Utilities', color: '#0891b2' },
  { id: 'health', label: 'Health', color: '#db2777' },
  { id: 'entertainment', label: 'Entertainment', color: '#7c3aed' },
  { id: 'clothing', label: 'Clothing', color: '#92400e' },
  { id: 'household', label: 'Household', color: '#475569' },
  { id: 'personal', label: 'Personal', color: '#be185d' },
];

export const BUDGETS = {
  housing: 1700, groceries: 620, dining: 220, transport: 720, utilities: 280,
  health: 180, entertainment: 150, clothing: 120, household: 140, personal: 100,
};

// October 2026, for the Reports comparison (closed month, fixed figures).
export const LAST_MONTH = {
  income: 5980, spent: 3712,
  byCategory: {
    housing: 1512, groceries: 566, dining: 214, transport: 402, utilities: 258,
    health: 98, entertainment: 142, clothing: 64, household: 96, personal: 118,
  },
};

export const SEED_TRANSACTIONS = [
  // income
  { id: 't01', date: '2026-11-01', desc: 'Maya — salary', cat: 'income', amount: 3400, kind: 'income' },
  { id: 't02', date: '2026-11-15', desc: 'Tom — salary', cat: 'income', amount: 2150, kind: 'income' },
  { id: 't03', date: '2026-11-20', desc: 'Freelance design — Lopez Studio', cat: 'income', amount: 650, kind: 'income' },
  { id: 't04', date: '2026-11-28', desc: 'Savings account interest', cat: 'income', amount: 42, kind: 'income' },
  // housing
  { id: 't05', date: '2026-11-01', desc: 'Rent — Maple Court Apt 4B', cat: 'housing', amount: 1450, kind: 'expense' },
  { id: 't06', date: '2026-11-03', desc: "Renter's insurance", cat: 'housing', amount: 38, kind: 'expense' },
  { id: 't07', date: '2026-11-18', desc: 'Hardware store — bulbs & fixings', cat: 'housing', amount: 50, kind: 'expense' },
  // groceries
  { id: 't08', date: '2026-11-02', desc: 'Whole Foods Market', cat: 'groceries', amount: 86.40, kind: 'expense' },
  { id: 't09', date: '2026-11-06', desc: "Trader Joe's", cat: 'groceries', amount: 64.20, kind: 'expense' },
  { id: 't10', date: '2026-11-09', desc: 'Farmers market — Saturday stall', cat: 'groceries', amount: 38.50, kind: 'expense' },
  { id: 't11', date: '2026-11-13', desc: 'Whole Foods Market', cat: 'groceries', amount: 92.15, kind: 'expense' },
  { id: 't12', date: '2026-11-16', desc: 'Costco — bulk shop', cat: 'groceries', amount: 148.90, kind: 'expense' },
  { id: 't13', date: '2026-11-21', desc: "Trader Joe's", cat: 'groceries', amount: 71.30, kind: 'expense' },
  { id: 't14', date: '2026-11-25', desc: 'Whole Foods Market', cat: 'groceries', amount: 58.75, kind: 'expense' },
  { id: 't15', date: '2026-11-28', desc: 'Costco — top-up shop', cat: 'groceries', amount: 24.10, kind: 'expense' },
  // dining out
  { id: 't16', date: '2026-11-04', desc: 'Pizza night — Luigis', cat: 'dining', amount: 32.50, kind: 'expense' },
  { id: 't17', date: '2026-11-08', desc: 'Sushi — Kaito', cat: 'dining', amount: 48.00, kind: 'expense' },
  { id: 't18', date: '2026-11-14', desc: 'Thai takeout — Basil Leaf', cat: 'dining', amount: 27.80, kind: 'expense' },
  { id: 't19', date: '2026-11-19', desc: 'Coffee — Corner Cafe', cat: 'dining', amount: 12.40, kind: 'expense' },
  { id: 't20', date: '2026-11-22', desc: 'Burgers — Stack & Bun', cat: 'dining', amount: 24.60, kind: 'expense' },
  { id: 't21', date: '2026-11-27', desc: 'Thanksgiving potluck supplies', cat: 'dining', amount: 51.20, kind: 'expense' },
  // transport
  { id: 't22', date: '2026-11-05', desc: 'Gas — Shell', cat: 'transport', amount: 42.00, kind: 'expense' },
  { id: 't23', date: '2026-11-07', desc: 'Metro monthly pass', cat: 'transport', amount: 98.00, kind: 'expense' },
  { id: 't24', date: '2026-11-12', desc: 'Gas — Chevron', cat: 'transport', amount: 38.50, kind: 'expense' },
  { id: 't25', date: '2026-11-17', desc: 'Car repair — brake pads, AutoFix', cat: 'transport', amount: 420.00, kind: 'expense' },
  { id: 't26', date: '2026-11-17', desc: 'Parking — downtown garage', cat: 'transport', amount: 15.00, kind: 'expense' },
  { id: 't27', date: '2026-11-21', desc: 'Gas — Shell', cat: 'transport', amount: 41.25, kind: 'expense' },
  { id: 't28', date: '2026-11-26', desc: 'Rideshare — airport run', cat: 'transport', amount: 22.40, kind: 'expense' },
  { id: 't29', date: '2026-11-29', desc: 'Bus fare', cat: 'transport', amount: 12.75, kind: 'expense' },
  // utilities
  { id: 't30', date: '2026-11-03', desc: 'Internet — FiberLink', cat: 'utilities', amount: 65.00, kind: 'expense' },
  { id: 't31', date: '2026-11-05', desc: 'Electric — City Power', cat: 'utilities', amount: 78.40, kind: 'expense' },
  { id: 't32', date: '2026-11-10', desc: 'Water — Municipal Water', cat: 'utilities', amount: 42.15, kind: 'expense' },
  { id: 't33', date: '2026-11-15', desc: 'Mobile — two lines', cat: 'utilities', amount: 84.00, kind: 'expense' },
  // health
  { id: 't34', date: '2026-11-06', desc: 'Pharmacy — CVS', cat: 'health', amount: 24.60, kind: 'expense' },
  { id: 't35', date: '2026-11-11', desc: 'Dentist copay — Dr. Park', cat: 'health', amount: 45.00, kind: 'expense' },
  { id: 't36', date: '2026-11-20', desc: 'Gym — FitWorks', cat: 'health', amount: 35.00, kind: 'expense' },
  { id: 't37', date: '2026-11-23', desc: 'Pharmacy — Walgreens', cat: 'health', amount: 18.25, kind: 'expense' },
  // entertainment
  { id: 't38', date: '2026-11-07', desc: 'Movie tickets — Regal', cat: 'entertainment', amount: 28.00, kind: 'expense' },
  { id: 't39', date: '2026-11-13', desc: 'Streaming — StreamHub', cat: 'entertainment', amount: 15.49, kind: 'expense' },
  { id: 't40', date: '2026-11-21', desc: 'Concert — The Hollow Notes', cat: 'entertainment', amount: 64.00, kind: 'expense' },
  { id: 't41', date: '2026-11-25', desc: 'Board game — Settlers', cat: 'entertainment', amount: 22.50, kind: 'expense' },
  // clothing
  { id: 't42', date: '2026-11-10', desc: 'Winter jackets — two, Outlet Mall', cat: 'clothing', amount: 86.00, kind: 'expense' },
  // household
  { id: 't43', date: '2026-11-09', desc: 'Cleaning supplies', cat: 'household', amount: 34.20, kind: 'expense' },
  { id: 't44', date: '2026-11-16', desc: 'Towels & sheets', cat: 'household', amount: 58.40, kind: 'expense' },
  { id: 't45', date: '2026-11-23', desc: 'Plant & pots — Green Thumb', cat: 'household', amount: 19.50, kind: 'expense' },
  // personal
  { id: 't46', date: '2026-11-12', desc: 'Haircut — Studio Nine', cat: 'personal', amount: 28.00, kind: 'expense' },
  { id: 't47', date: '2026-11-19', desc: 'Books — The Book Nook', cat: 'personal', amount: 21.99, kind: 'expense' },
  { id: 't48', date: '2026-11-26', desc: 'Gifts — birthday, for Ana', cat: 'personal', amount: 45.00, kind: 'expense' },
];

export const SEED_BILLS = [
  { id: 'b01', name: 'Rent — Maple Court Apt 4B', amount: 1450, due: '2026-11-01', paid: true, recurring: 'Monthly' },
  { id: 'b02', name: 'Internet — FiberLink', amount: 65, due: '2026-11-03', paid: true, recurring: 'Monthly' },
  { id: 'b03', name: 'Electric — City Power', amount: 78.40, due: '2026-11-05', paid: true, recurring: 'Monthly' },
  { id: 'b04', name: 'Metro monthly pass', amount: 98, due: '2026-11-07', paid: true, recurring: 'Monthly' },
  { id: 'b05', name: 'Water — Municipal Water', amount: 42.15, due: '2026-11-10', paid: true, recurring: 'Monthly' },
  { id: 'b06', name: 'Streaming — StreamHub', amount: 15.49, due: '2026-11-13', paid: true, recurring: 'Monthly' },
  { id: 'b07', name: 'Mobile — two lines', amount: 84, due: '2026-11-15', paid: true, recurring: 'Monthly' },
  { id: 'b08', name: 'Gym — FitWorks', amount: 35, due: '2026-11-20', paid: true, recurring: 'Monthly' },
  { id: 'b09', name: 'Credit card — balance payment', amount: 312, due: '2026-11-28', paid: false, recurring: 'Monthly' },
  { id: 'b10', name: 'Car insurance — SafeDrive', amount: 96, due: '2026-11-30', paid: false, recurring: 'Monthly' },
];

export const SEED_GOALS = [
  { id: 'g01', name: 'Emergency fund', target: 8000, saved: 5240, note: '3 months of essentials' },
  { id: 'g02', name: 'Japan trip — spring 2027', target: 2400, saved: 1150, note: 'Flights + 10 nights in Kyoto' },
  { id: 'g03', name: 'New car down payment', target: 6000, saved: 2050, note: 'Replace the 2014 sedan' },
];

// ---- state: load from localStorage when present, otherwise seed ----
const KEY = 'hearth-budget-v1';

function clone(x) { return JSON.parse(JSON.stringify(x)); }

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.transactions) && Array.isArray(s.bills) && Array.isArray(s.goals)) return s;
    }
  } catch { /* corrupted storage: fall through to seed */ }
  return {
    transactions: clone(SEED_TRANSACTIONS),
    bills: clone(SEED_BILLS),
    goals: clone(SEED_GOALS),
    budgets: { ...BUDGETS },
  };
}

export const state = loadState();

export function saveState() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full/blocked */ }
}

export function resetState() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  const fresh = {
    transactions: clone(SEED_TRANSACTIONS),
    bills: clone(SEED_BILLS),
    goals: clone(SEED_GOALS),
    budgets: { ...BUDGETS },
  };
  state.transactions = fresh.transactions;
  state.bills = fresh.bills;
  state.goals = fresh.goals;
  state.budgets = fresh.budgets;
  saveState();
}

// ---- derived figures (single source of truth for every view) ----
export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function totalIncome() {
  return state.transactions.filter((t) => t.kind === 'income').reduce((s, t) => s + t.amount, 0);
}

export function totalSpent() {
  return state.transactions.filter((t) => t.kind === 'expense').reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory() {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transactions) {
    if (t.kind === 'expense' && t.cat in out) out[t.cat] += t.amount;
  }
  return out;
}

export function totalBudget() {
  return Object.values(state.budgets).reduce((s, v) => s + v, 0);
}

export function categoryLabel(id) {
  if (id === 'income') return 'Income';
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

export function categoryColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#475569';
}

export function unpaidBills() {
  return state.bills.filter((b) => !b.paid);
}

export function nextBill() {
  const unpaid = unpaidBills().slice().sort((a, b) => a.due.localeCompare(b.due));
  return unpaid[0] ?? null;
}

export function fmtDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
