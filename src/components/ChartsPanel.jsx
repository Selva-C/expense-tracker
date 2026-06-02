import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, Area, AreaChart,
} from "recharts";
import { getCategoryTotals, formatCurrency, CATEGORIES, CATEGORY_MAP } from "../utils/constants";

const RADIAN = Math.PI / 180;

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function ChartsPanel({ expenses, filteredExpenses }) {
  const categoryTotals = getCategoryTotals(filteredExpenses);
  const barData = CATEGORIES.map((cat) => ({
    name: cat.name,
    amount: filteredExpenses.filter((e) => e.category === cat.name).reduce((s, e) => s + e.amount, 0),
    color: cat.color,
  })).filter((d) => d.amount > 0);

  const trendData = buildTrendData(expenses);

  const totalFiltered = filteredExpenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="charts-panel">
      <div className="charts-grid">
        {/* Pie Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Category Distribution</h3>
          <p className="chart-subtitle">Total: {formatCurrency(totalFiltered)}</p>
          {categoryTotals.length === 0 ? (
            <div className="chart-empty">No data to display</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={categoryTotals}
                    dataKey="total"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={50}
                    labelLine={false}
                    label={renderCustomLabel}
                  >
                    {categoryTotals.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [formatCurrency(value), "Amount"]}
                    contentStyle={{ borderRadius: 8, border: "1px solid #eee" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                {categoryTotals.map((cat) => (
                  <div key={cat.name} className="legend-item">
                    <span className="legend-dot" style={{ background: cat.color }} />
                    <span className="legend-name">{cat.icon} {cat.name}</span>
                    <span className="legend-val">{formatCurrency(cat.total)}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Bar Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Spending by Category</h3>
          <p className="chart-subtitle">Comparative view</p>
          {barData.length === 0 ? (
            <div className="chart-empty">No data to display</div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" />
                <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => [formatCurrency(v), "Spent"]} contentStyle={{ borderRadius: 8 }} />
                <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                  {barData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Trend Chart */}
      <div className="chart-card chart-card--wide">
        <h3 className="chart-title">30-Day Spending Trend</h3>
        <p className="chart-subtitle">Daily expense total over the last 30 days</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={trendData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#378add" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#378add" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="label" tick={{ fontSize: 10 }} interval={4} />
            <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => [formatCurrency(v), "Spent"]} contentStyle={{ borderRadius: 8 }} />
            <Area type="monotone" dataKey="total" stroke="#378add" strokeWidth={2} fill="url(#trendGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function buildTrendData(expenses) {
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const total = expenses
      .filter((e) => e.date === dateStr)
      .reduce((s, e) => s + e.amount, 0);
    data.push({
      date: dateStr,
      label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      total,
    });
  }
  return data;
}
