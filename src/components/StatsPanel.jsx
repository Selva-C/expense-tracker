import { formatCurrency, getCategoryTotals } from "../utils/constants";

export default function StatsPanel({ expenses }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const thisMonth = expenses.filter((e) => {
    const d = new Date(e.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const monthTotal = thisMonth.reduce((s, e) => s + e.amount, 0);
  const avgPerDay = thisMonth.length > 0 ? monthTotal / new Date().getDate() : 0;
  const categoryTotals = getCategoryTotals(expenses);

  return (
    <div className="card stats-card">
      <h2 className="card-title">Overview</h2>
      <div className="stat-grid">
        <div className="stat-item">
          <span className="stat-label">Total Spent</span>
          <span className="stat-value stat-value--primary">{formatCurrency(total)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">This Month</span>
          <span className="stat-value">{formatCurrency(monthTotal)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Daily Avg</span>
          <span className="stat-value">{formatCurrency(Math.round(avgPerDay))}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Entries</span>
          <span className="stat-value">{expenses.length}</span>
        </div>
      </div>

      <div className="cat-breakdown">
        <h3 className="breakdown-title">By Category</h3>
        {categoryTotals.map((cat) => {
          const pct = total > 0 ? (cat.total / total) * 100 : 0;
          return (
            <div key={cat.name} className="cat-bar-row">
              <div className="cat-bar-label">
                <span>{cat.icon} {cat.name}</span>
                <span className="cat-bar-amount">{formatCurrency(cat.total)}</span>
              </div>
              <div className="cat-bar-track">
                <div
                  className="cat-bar-fill"
                  style={{ width: `${pct}%`, background: cat.color }}
                />
              </div>
              <span className="cat-bar-pct">{pct.toFixed(1)}%</span>
            </div>
          );
        })}
        {categoryTotals.length === 0 && (
          <p className="empty-text">No expenses yet</p>
        )}
      </div>
    </div>
  );
}
