export const CATEGORIES = [
  { name: "Food", icon: "🍽️", color: "#ef9f27" },
  { name: "Travel", icon: "✈️", color: "#378add" },
  { name: "Bills", icon: "📄", color: "#e24b4a" },
  { name: "Shopping", icon: "🛍️", color: "#d4537e" },
  { name: "Health", icon: "💊", color: "#1d9e75" },
  { name: "Entertainment", icon: "🎬", color: "#7f77dd" },
  { name: "Others", icon: "📦", color: "#888780" },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.name, c])
);

export const CHART_COLORS = CATEGORIES.map((c) => c.color);

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getCategoryTotals(expenses) {
  return CATEGORIES.map((cat) => {
    const total = expenses
      .filter((e) => e.category === cat.name)
      .reduce((sum, e) => sum + e.amount, 0);
    return { ...cat, total };
  }).filter((c) => c.total > 0);
}
