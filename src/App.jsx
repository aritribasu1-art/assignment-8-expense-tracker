
import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      title: "Salary",
      amount: 5000,
      category: "Other",
      type: "Income",
      date: "2026-11-01",
    },
    {
      id: 2,
      title: "Groceries",
      amount: 800,
      category: "Food",
      type: "Expense",
      date: "2026-11-02",
    },
  ]);

  const [selectedMonth, setSelectedMonth] = useState("2026-11");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const monthlyExpenses = expenses.filter(
    (item) => item.date && item.date.startsWith(selectedMonth)
  );

  const totalIncome = monthlyExpenses
    .filter((item) => item.type === "Income")
    .reduce((total, item) => total + item.amount, 0);

  const totalExpense = monthlyExpenses
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = totalIncome - totalExpense;

  const categories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Health",
    "Education",
    "Other",
  ];

  const categoryBreakdown = categories
    .map((category) => {
      const amount = monthlyExpenses
        .filter(
          (item) =>
            item.type === "Expense" && item.category === category
        )
        .reduce((total, item) => total + item.amount, 0);

      return {
        category,
        amount,
        percentage:
          totalExpense > 0 ? (amount / totalExpense) * 100 : 0,
      };
    })
    .filter((item) => item.amount > 0);

  const filteredExpenses = monthlyExpenses.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <p>Track your income and expenses easily.</p>

      <h2>Monthly Summary</h2>

      <input
        type="month"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
      />

      <div className="dashboard-cards">
        <div className="dashboard-card balance-card">
          <p>Total Balance</p>
          <h2>₹{balance}</h2>
        </div>

        <div className="dashboard-card income-card">
          <p>Total Income</p>
          <h2>₹{totalIncome}</h2>
        </div>

        <div className="dashboard-card expense-card-summary">
          <p>Total Expenses</p>
          <h2>₹{totalExpense}</h2>
        </div>
      </div>

      <h2>Category-wise Expense Breakdown</h2>

      <div className="category-breakdown">
        {categoryBreakdown.length > 0 ? (
          categoryBreakdown.map((item) => (
            <div className="category-item" key={item.category}>
              <div className="category-info">
                <span>{item.category}</span>
                <strong>₹{item.amount}</strong>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>

              <small>{item.percentage.toFixed(1)}% of expenses</small>
            </div>
          ))
        ) : (
          <p>No expenses recorded for this month yet.</p>
        )}
      </div>

      <h2>Add Transaction</h2>

      <ExpenseForm addExpense={addExpense} />

      <h2>Search and Filter</h2>

      <input
        type="text"
        placeholder="Search transactions..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Health">Health</option>
        <option value="Education">Education</option>
        <option value="Other">Other</option>
      </select>

      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
      />
    </div>
  );
}

export default App;
