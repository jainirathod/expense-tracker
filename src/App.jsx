import React, { useState } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    const updated = expenses.filter((item) => item.id !== id);
    setExpenses(updated);
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div>
      <h1>Expense Tracker</h1>

      {/* Input Section */}
      <div>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addExpense}>Add Expense</button>
      </div>

      {/* Expense List */}
      <ul>
        {expenses.map((item) => (
          <li key={item.id}>
            {item.title} - ₹{item.amount}
            <button onClick={() => deleteExpense(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Total */}
      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default App;
