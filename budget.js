export function normaliseExpense(input) {
  const description = String(input.description ?? "").trim();
  const amount = Number(input.amount);
  const date = String(input.date ?? "");
  const category = String(input.category ?? "Other");
  if (!description) throw new Error("Enter a description.");
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("Amount must be greater than zero.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00`))) {
    throw new Error("Enter a valid date.");
  }
  return { id: input.id ?? createId(), description, amount: Math.round(amount * 100) / 100, date, category };
}

export function monthlyExpenses(expenses, month) {
  return expenses.filter(item => item.date.slice(0, 7) === month);
}

export function totalSpent(expenses) {
  return Math.round(expenses.reduce((sum, item) => sum + Number(item.amount), 0) * 100) / 100;
}

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `expense-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
