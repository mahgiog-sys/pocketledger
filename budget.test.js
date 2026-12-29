import test from "node:test";
import assert from "node:assert/strict";
import { normaliseExpense, monthlyExpenses, totalSpent } from "../src/budget.js";

test("normalises valid expense data", () => {
  const result = normaliseExpense({ id: "a", description: " Lunch ", amount: "12.345", date: "2026-12-01", category: "Food" });
  assert.deepEqual(result, { id: "a", description: "Lunch", amount: 12.35, date: "2026-12-01", category: "Food" });
});

test("rejects blank descriptions and non-positive amounts", () => {
  assert.throws(() => normaliseExpense({ description: " ", amount: 4, date: "2026-12-01" }));
  assert.throws(() => normaliseExpense({ description: "Bus", amount: 0, date: "2026-12-01" }));
});

test("filters expenses by month", () => {
  const items = [{ date: "2026-12-02" }, { date: "2026-11-30" }];
  assert.equal(monthlyExpenses(items, "2026-12").length, 1);
});

test("totals amounts to two decimal places", () => {
  assert.equal(totalSpent([{ amount: 0.1 }, { amount: 0.2 }]), 0.3);
});
