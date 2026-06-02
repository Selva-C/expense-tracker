import { useState } from "react";
import { CATEGORIES } from "../utils/constants";

const defaultForm = {
  amount: "",
  category: "Food",
  date: new Date().toISOString().split("T")[0],
  note: "",
};

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.amount || isNaN(form.amount) || parseFloat(form.amount) <= 0)
      e.amount = "Enter a valid amount";
    if (!form.date) e.date = "Pick a date";
    if (!form.note.trim()) e.note = "Add a short note";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAdd({ ...form, amount: parseFloat(form.amount) });
    setForm(defaultForm);
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  const set = (key) => (ev) => {
    setForm((f) => ({ ...f, [key]: ev.target.value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  return (
    <div className="card form-card">
      <h2 className="card-title">
        <span>Add Expense</span>
        {submitted && <span className="success-badge">✓ Saved!</span>}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label">Amount (₹)</label>
          <div className="input-prefix-wrap">
            <span className="input-prefix">₹</span>
            <input
              type="number"
              className={`form-input prefix-input ${errors.amount ? "input-error" : ""}`}
              placeholder="0.00"
              value={form.amount}
              onChange={set("amount")}
              min="0"
              step="0.01"
            />
          </div>
          {errors.amount && <span className="error-msg">{errors.amount}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <div className="category-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                className={`cat-chip ${form.category === cat.name ? "cat-chip-active" : ""}`}
                style={
                  form.category === cat.name
                    ? { background: cat.color + "20", borderColor: cat.color, color: cat.color }
                    : {}
                }
                onClick={() => setForm((f) => ({ ...f, category: cat.name }))}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Date</label>
          <input
            type="date"
            className={`form-input ${errors.date ? "input-error" : ""}`}
            value={form.date}
            onChange={set("date")}
            max={new Date().toISOString().split("T")[0]}
          />
          {errors.date && <span className="error-msg">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Note</label>
          <input
            type="text"
            className={`form-input ${errors.note ? "input-error" : ""}`}
            placeholder="What was this for?"
            value={form.note}
            onChange={set("note")}
            maxLength={80}
          />
          {errors.note && <span className="error-msg">{errors.note}</span>}
        </div>

        <button type="submit" className="btn-primary">
          + Add Expense
        </button>
      </form>
    </div>
  );
}
