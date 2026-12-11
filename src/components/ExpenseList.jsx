
function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div className="expense-list">
      <h2>Transaction History</h2>

      {expenses.length > 0 ? (
        <div className="table-container">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.date}</td>
                  <td>{expense.title}</td>
                  <td>{expense.category}</td>
                  <td>
                    <span className={expense.type === "Income" ? "income" : "expense"}>
                      {expense.type}
                    </span>
                  </td>
                  <td>₹{expense.amount}</td>
                  <td>
                    <button onClick={() => deleteExpense(expense.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No transactions found.</p>
      )}
    </div>
  );
}

export default ExpenseList;
