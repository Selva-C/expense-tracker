import { CATEGORY_MAP, formatCurrency, formatDate } from "../utils/constants";

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">💸</div>
        <p className="empty-heading">No expenses found</p>
        <p className="empty-sub">Try adjusting your filters or add a new expense</p>
      </div>
    );
  }

  const grouped = groupByDate(expenses);

  return (
    <div className="expense-list">
      {grouped.map(({ label, items }) => (
        <div key={label} className="expense-group">
          <div className="group-header">
            <span className="group-date">{label}</span>
            <span className="group-total">
              {formatCurrency(items.reduce((s, e) => s + e.amount, 0))}
            </span>
          </div>
          {items.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
          ))}
        </div>
      ))}
    </div>
  );
}

function ExpenseItem({ expense, onDelete }) {
  const cat = CATEGORY_MAP[expense.category] || { icon: "📦", color: "#888" };

  return (
    <div className="expense-item" style={{ "--cat-color": cat.color }}>
      <div className="expense-cat-dot" style={{ background: cat.color }}>
        <span className="expense-cat-icon">{cat.icon}</span>
      </div>
      <div className="expense-info">
        <span className="expense-note">{expense.note}</span>
        <div className="expense-meta">
          <span className="expense-cat-tag" style={{ color: cat.color, background: cat.color + "18" }}>
            {expense.category}
          </span>
          <span className="expense-date">{formatDate(expense.date)}</span>
        </div>
      </div>
      <div className="expense-right">
        <span className="expense-amount">{formatCurrency(expense.amount)}</span>
        <button
          className="btn-delete"
          onClick={() => onDelete(expense.id)}
          title="Delete expense"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

function groupByDate(expenses) {
  const map = new Map();
  expenses.forEach((e) => {
    const label = getDateLabel(e.date);
    if (!map.has(label)) map.set(label, []);
    map.get(label).push(e);
  });
  return Array.from(map.entries()).map(([label, items]) => ({ label, items }));
}

function getDateLabel(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.getTime() === today.getTime()) return "Today";
  if (date.getTime() === yesterday.getTime()) return "Yesterday";
  return date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
}
