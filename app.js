import { normaliseExpense, monthlyExpenses, totalSpent } from "./budget.js";

const STORAGE_KEY = "pocketledger.expenses.v1";
const $ = selector => document.querySelector(selector);
const form = $("#expense-form");
const list = $("#expense-list");
const monthFilter = $("#month-filter");
const dateInput = $("#date");
const today = new Date();
const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
dateInput.value = localDate;
monthFilter.value = localDate.slice(0, 7);

let expenses = loadExpenses();

function loadExpenses() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function money(value) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(value);
}

function render() {
  const visible = monthlyExpenses(expenses, monthFilter.value).sort((a, b) => b.date.localeCompare(a.date));
  $("#total").textContent = money(totalSpent(visible));
  $("#count").textContent = String(visible.length);
  list.replaceChildren();
  $("#empty").hidden = visible.length > 0;

  for (const item of visible) {
    const li = document.createElement("li");
    li.className = "expense-item";
    const details = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.description;
    const meta = document.createElement("small");
    meta.textContent = `${item.category} · ${item.date}`;
    details.append(name, meta);
    const right = document.createElement("div");
    right.className = "item-right";
    const amount = document.createElement("strong");
    amount.textContent = `−${money(item.amount)}`;
    const remove = document.createElement("button");
    remove.className = "remove-button";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.description}`);
    remove.addEventListener("click", () => {
      expenses = expenses.filter(expense => expense.id !== item.id);
      save(); render();
    });
    right.append(amount, remove);
    li.append(details, right);
    list.append(li);
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  try {
    const expense = normaliseExpense({
      description: $("#description").value,
      amount: $("#amount").value,
      category: $("#category").value,
      date: dateInput.value
    });
    expenses.push(expense);
    save();
    form.reset();
    dateInput.value = localDate;
    $("#form-message").textContent = "Expense added.";
    render();
  } catch (error) {
    $("#form-message").textContent = error.message;
  }
});

monthFilter.addEventListener("change", render);
$("#clear-button").addEventListener("click", () => {
  if (!expenses.length) return;
  if (confirm("Delete every saved expense from this browser? This cannot be undone.")) {
    expenses = [];
    save(); render();
  }
});

render();
