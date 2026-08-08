import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  // Save expenses to Local Storage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add expense
  const addExpense = (expense) => {
    setExpenses((prevExpenses) => [
      ...prevExpenses,
      {
        ...expense,
        id: Date.now(),
      },
    ]);
  };

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id)
    );
  };

  return (
    <div className="app">
      <header>
        <h1>💰 Expense Tracker</h1>
        <p>Track your daily expenses easily</p>
      </header>

      <main>
        <ExpenseSummary expenses={expenses} />

        <ExpenseForm onAddExpense={addExpense} />

        <ExpenseList
          expenses={expenses}
          onDeleteExpense={deleteExpense}
        />
      </main>
    </div>
  );
}

export default App;