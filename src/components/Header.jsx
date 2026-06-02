export default function Header({ totalExpenses }) {
  const now = new Date();
  const greeting =
    now.getHours() < 12 ? "Good morning" : now.getHours() < 17 ? "Good afternoon" : "Good evening";

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo-mark">₹</div>
        <div>
          <h1 className="app-title">ExpenseIQ</h1>
          <p className="app-subtitle">Smart Expense Tracker</p>
        </div>
      </div>
      <div className="header-right">
        <span className="header-greeting">{greeting} 👋</span>
        <span className="header-badge">{totalExpenses} entries</span>
      </div>
    </header>
  );
}
