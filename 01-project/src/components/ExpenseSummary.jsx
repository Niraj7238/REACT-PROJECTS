function ExpenseSummary({ expenses }) {
  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const totalTransactions = expenses.length;

  const averageExpense =
    totalTransactions > 0
      ? totalExpense / totalTransactions
      : 0;

  return (
    <div className="summary">
      <div className="summary-card">
        <span>💰</span>

        <div>
          <p>Total Expense</p>
          <h2>₹{totalExpense.toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <div className="summary-card">
        <span>📊</span>

        <div>
          <p>Transactions</p>
          <h2>{totalTransactions}</h2>
        </div>
      </div>

      <div className="summary-card">
        <span>📈</span>

        <div>
          <p>Average Expense</p>
          <h2>
            ₹{Math.round(averageExpense).toLocaleString("en-IN")}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default ExpenseSummary;