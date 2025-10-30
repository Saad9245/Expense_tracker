import React, { useState } from "react";

const ExpenseForm = ({ onAdd }) => {
  const [form, setForm] = useState({ title: "", amount: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return alert("Please fill all fields");
    onAdd(form);
    setForm({ title: "", amount: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Expense title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default ExpenseForm;
