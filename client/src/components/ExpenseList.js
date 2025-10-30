import React from "react";

const ExpenseList = ({ expenses, onDelete }) => {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="expense-list">
      <h3>Total: Rs. {total}</h3>
      {expenses.length === 0 ? (
        <p>No expenses added yet</p>
      ) : (
        expenses.map((exp) => (
          <div key={exp._id} className="expense-item">
            <span>
              {exp.title} — Rs.{exp.amount}
            </span>
            <button onClick={() => onDelete(exp._id)}>❌</button>
          </div>
        ))
      )}
    </div>
  );
};

export default ExpenseList;
