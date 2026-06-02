import { useState, useEffect } from "react";
import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import FilterBar from "./components/FilterBar";
import ExpenseList from "./components/ExpenseList";
import StatsPanel from "./components/StatsPanel";
import ChartsPanel from "./components/ChartsPanel";
import { useExpenses } from "./hooks/useExpenses";

export default function App() {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  const [filters, setFilters] = useState({
    category: "All",
    dateFrom: "",
    dateTo: "",
    amountMin: "",
    amountMax: "",
    search: "",
    sortBy: "date-desc",
  });
  const [activeTab, setActiveTab] = useState("list");

  const filteredExpenses = expenses
    .filter((e) => {
      if (filters.category !== "All" && e.category !== filters.category) return false;
      if (filters.dateFrom && e.date < filters.dateFrom) return false;
      if (filters.dateTo && e.date > filters.dateTo) return false;
      if (filters.amountMin && e.amount < parseFloat(filters.amountMin)) return false;
      if (filters.amountMax && e.amount > parseFloat(filters.amountMax)) return false;
      if (filters.search && !e.note.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === "date-desc") return new Date(b.date) - new Date(a.date);
      if (filters.sortBy === "date-asc") return new Date(a.date) - new Date(b.date);
      if (filters.sortBy === "amount-desc") return b.amount - a.amount;
      if (filters.sortBy === "amount-asc") return a.amount - b.amount;
      return 0;
    });

  return (
    <div className="app-shell">
      <Header totalExpenses={expenses.length} />
      <main className="main-layout">
        <aside className="sidebar">
          <ExpenseForm onAdd={addExpense} />
          <StatsPanel expenses={expenses} />
        </aside>
        <section className="content-area">
          <div className="tab-bar">
            <button
              className={`tab-btn ${activeTab === "list" ? "active" : ""}`}
              onClick={() => setActiveTab("list")}
            >
              <span className="tab-icon">📋</span> Expenses
            </button>
            <button
              className={`tab-btn ${activeTab === "charts" ? "active" : ""}`}
              onClick={() => setActiveTab("charts")}
            >
              <span className="tab-icon">📊</span> Analytics
            </button>
          </div>
          <FilterBar filters={filters} setFilters={setFilters} />
          {activeTab === "list" ? (
            <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
          ) : (
            <ChartsPanel expenses={expenses} filteredExpenses={filteredExpenses} />
          )}
        </section>
      </main>
    </div>
  );
}
