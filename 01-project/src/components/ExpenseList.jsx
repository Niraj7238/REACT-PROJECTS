import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onDeleteExpense }) {
  return (
    <div className="list-container">
      <h2>Expense History</h2>

      {expenses.length === 0 ? (
        <div className="empty">
          <p>No expenses added yet.</p>
          <span>Add your first expense above 👆</span>
        </div>
      ) : (
        <div className="expense-list">
          {expenses
            .slice()
            .reverse()
            .map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onDeleteExpense={onDeleteExpense}
              />
            ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;