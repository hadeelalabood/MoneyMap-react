import Dashboard from "./canvas-tabs/Dashboard";
import ExpenseForm from "./canvas-tabs/ExpenseForm";
import TransactionsList from "./canvas-tabs/TransactionsList";
import Insights from "./canvas-tabs/Insights";
import { useState } from "react";

const Transactions = [
  {
    id: 1,
    category: "Food",
    amount: 245.5,
    date: "2026-12-15",
    description: "Weekly groceries",
  },
  {
    id: 2,
    category: "Other",
    amount: 8500,
    date: "2026-12-16",
    description: "November salary",
  },
  {
    id: 3,
    category: "Entertainment",
    amount: 54.99,
    date: "2026-12-03",

    description: "Monthly subscription",
  },
  {
    id: 4,
    category: "Food",
    amount: 22,
    date: "2026-12-04",
    description: "Coffee with friends",
  },
  {
    id: 5,
    category: "Shopping",
    amount: 1200,
    date: "2026-12-05",
    description: "Website development",
  },
  {
    id: 6,
    category: "Transport",
    amount: 38.75,
    date: "2026-12-07",
    description: "Ride to work",
  },
  {
    id: 7,
    category: "Bills",
    amount: 320,
    date: "2026-12-09",
    description: "Monthly electricity bill",
  },
  {
    id: 8,
    category: "Transport",
    amount: 180.65,
    date: "2026-11-10",
    description: "Monthly gym membership",
  },
  {
    id: 9,
    category: "Shopping",
    amount: 450.7,
    date: "2026-11-12",
    description: "Clothes and accessories",
  },
  {
    id: 10,
    category: "Food",
    amount: 135,
    date: "2026-12-14",
    description: "Dinner with family",
  },
];
export default function Canvas({ activeCanvas }) {
  const [transactions, setTransactions] = useState(Transactions);
  function handleAddTransaction(trans) {
    setTransactions([...transactions, trans]);
  }
  function handleDeleteTransaction(id) {
    setTransactions(transactions.filter((t) => t.id !== id));
  }
  return (
    <div className="canvas">
      {activeCanvas === "Overview" && <Dashboard transactions={transactions} />}
      {activeCanvas === "Add expense" && (
        <ExpenseForm onAddTrans={handleAddTransaction} />
      )}
      {activeCanvas === "Transactions" && (
        <TransactionsList
          transactions={transactions}
          onDeleteTrans={handleDeleteTransaction}
        />
      )}
      {activeCanvas === "Insights" && <Insights />}
    </div>
  );
}
