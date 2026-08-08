function ExpenseItem({ expense, onDeleteExpense }) {
  return (
    <div className="expense-item">
      <div className="expense-info">
        <h3>{expense.title}</h3>

        <p>
          {expense.category} • {expense.date}
        </p>
      </div>

      <div className="expense-right">
        <span className="expense-amount">
          ₹{expense.amount.toLocaleString("en-IN")}
        </span>

        <button
          className="delete-btn"
          onClick={() => onDeleteExpense(expense.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;