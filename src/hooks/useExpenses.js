import { useState, useEffect } from "react";

const STORAGE_KEY = "smart_expense_tracker_v1";

export function useExpenses() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : getSampleData();
    } catch {
      return getSampleData();
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return { expenses, addExpense, deleteExpense };
}

function getSampleData() {
  const today = new Date();
  const d = (offset) => {
    const date = new Date(today);
    date.setDate(date.getDate() - offset);
    return date.toISOString().split("T")[0];
  };

  return [
    { id: "1", amount: 450, category: "Food", date: d(0), note: "Grocery shopping at Big Bazaar", createdAt: new Date().toISOString() },
    { id: "2", amount: 1200, category: "Bills", date: d(1), note: "Electricity bill for June", createdAt: new Date().toISOString() },
    { id: "3", amount: 320, category: "Travel", date: d(2), note: "Cab to office and back", createdAt: new Date().toISOString() },
    { id: "4", amount: 89, category: "Food", date: d(2), note: "Lunch at Murugan Idli", createdAt: new Date().toISOString() },
    { id: "5", amount: 2500, category: "Shopping", date: d(4), note: "New running shoes", createdAt: new Date().toISOString() },
    { id: "6", amount: 599, category: "Entertainment", date: d(5), note: "Netflix + Hotstar subscription", createdAt: new Date().toISOString() },
    { id: "7", amount: 750, category: "Health", date: d(6), note: "Doctor consultation", createdAt: new Date().toISOString() },
    { id: "8", amount: 180, category: "Food", date: d(7), note: "Pizza for family", createdAt: new Date().toISOString() },
    { id: "9", amount: 3200, category: "Bills", date: d(8), note: "Broadband renewal", createdAt: new Date().toISOString() },
    { id: "10", amount: 450, category: "Travel", date: d(10), note: "Auto to airport", createdAt: new Date().toISOString() },
    { id: "11", amount: 1500, category: "Shopping", date: d(12), note: "Household items from Amazon", createdAt: new Date().toISOString() },
    { id: "12", amount: 200, category: "Others", date: d(14), note: "Charity donation", createdAt: new Date().toISOString() },
  ];
}
