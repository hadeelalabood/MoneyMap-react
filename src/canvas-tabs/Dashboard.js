import { useEffect, useState, useRef } from "react";
import Chart from "chart.js/auto";
export default function Dashboard({ transactions }) {
  const [totalExpense, setTotalExpense] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const arr = [
    { category: "Food", total: totalExpensePerCtegory("Food") },
    { category: "Transport", total: totalExpensePerCtegory("Transport") },
    { category: "Shopping", total: totalExpensePerCtegory("Shopping") },
    { category: "Bills", total: totalExpensePerCtegory("Bills") },
    {
      category: "Entertainment",
      total: totalExpensePerCtegory("Entertainment"),
    },
    { category: "Other", total: totalExpensePerCtegory("Other") },
  ];
  const weeklyExpenses = [1, 2, 3, 4, 5].map((week) => ({
    week: `Week ${week}`,
    expense: getWeeklyExpense(transactions, week),
  }));
  const topCategory = arr.reduce((max, current) =>
    current.total > max.total ? current : max,
  );
  function totalExpensePerCtegory(type) {
    // let sum = 0;
    // let newTrans =
    const today = new Date();
    return transactions
      .filter(
        (obj) =>
          // const date = new Date(obj.date);
          obj.category === type &&
          new Date(obj.date).getMonth() === today.getMonth() &&
          new Date(obj.date).getFullYear() === today.getFullYear(),
      )
      .reduce((acc, trans) => acc + Number(trans["amount"]), 0);

    // newTrans.forEach((obj) => {
    //   sum += Number(obj["amount"]);
    // });
    // return sum;
  }
  function getWeeklyExpense(transactions, weekNumber) {
    return transactions
      .filter((trans) => {
        const date = new Date(`${trans.date}T00:00:00`);

        const week = Math.ceil(date.getDate() / 7);
        return (
          week === weekNumber &&
          date.getMonth() === new Date().getMonth() &&
          date.getFullYear() === new Date().getFullYear()
        );
      })
      .reduce((sum, trans) => sum + Number(trans.amount), 0);
  }
  useEffect(
    function () {
      const today = new Date();
      transactions.forEach((trans) =>
        setTotalExpense((total) => {
          const date = new Date(trans.date);
          // console.log(weeklyExpenses);
          if (
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
          )
            return total + Number(trans.amount);
          return total;
        }),
      );
      setTotalTransactions(transactions.length);
    },
    [transactions],
  );
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current;

    const myChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: [
          weeklyExpenses[0].week,
          weeklyExpenses[1].week,
          weeklyExpenses[2].week,
          weeklyExpenses[3].week,
          weeklyExpenses[4].week,
        ],
        datasets: [
          {
            label: "Spendings in current month",
            data: [
              weeklyExpenses[0].expense,
              weeklyExpenses[1].expense,
              weeklyExpenses[2].expense,
              weeklyExpenses[3].expense,
              weeklyExpenses[4].expense,
            ],
            borderWidth: 0,
            backgroundColor: "#8eb69b",
          },
        ],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    // Cleanup
    return () => {
      myChart.destroy();
    };
  }, []);

  return (
    <div className="dashboard">
      <h2>Good morning, Alex</h2>
      <span className="subheading">Here’s your spending at a glance.</span>
      <div className="dashboard-grid">
        <div>
          <span className="dashboard-subtitle">Total this month</span>
          <span className="big-info" id="total-expense">
            ${totalExpense}
          </span>

          <span className="info">↓ 8% vs. last month</span>
        </div>
        <div>
          <span className="dashboard-subtitle">Transactions</span>
          <span className="big-info" id="total-transactions">
            {totalTransactions}
          </span>

          <span className="info">Across 5 categories</span>
        </div>
        <div>
          <span className="dashboard-subtitle">Top category</span>
          <span className="big-info" id="top-category">
            {topCategory.total > 0 ? topCategory.category : "No Category yet."}
          </span>

          <span className="info" id="top-cat-details">
            {topCategory.total > 0 ? `$${topCategory.total} this month` : ""}
          </span>
        </div>
        <div className="dashboard-chart">
          <span className="title">Spending over time</span>
          <div>
            <canvas id="myChart" className="chart" ref={chartRef}></canvas>
          </div>
        </div>
        <div>
          <span className="title">By category</span>

          <ul className="total-categories-list">
            <li>
              <div>
                <span className="dot"></span>
                <span className="li-category"> Food </span>
              </div>
              <div className="cat-tot-box">
                <span className="tot-cat-exp">${arr[0].total}</span>
              </div>
            </li>
            <li>
              <div>
                <span className="dot"></span>

                <span className="li-category"> Transport</span>
              </div>

              <div className="cat-tot-box">
                <span className="tot-cat-exp">${arr[1].total}</span>
              </div>
            </li>
            <li>
              <div>
                <span className="dot"></span>
                <span className="li-category"> Shopping</span>
              </div>
              <div className="cat-tot-box">
                <span className="tot-cat-exp">${arr[2].total}</span>
              </div>
            </li>
            <li>
              <div>
                <span className="dot"></span>
                <span className="li-category"> Bills</span>
              </div>
              <div>
                <span className="tot-cat-exp"></span>
              </div>

              <div className="cat-tot-box">
                <span className="tot-cat-exp">${arr[3].total}</span>
              </div>
            </li>
            <li>
              <div>
                <span className="dot"></span>
                <span className="li-category"> Entertainment</span>
              </div>
              <div className="cat-tot-box">
                <span className="tot-cat-exp">${arr[4].total}</span>
              </div>
            </li>
            <li>
              <div>
                <span className="dot"></span>
                <span className="li-category"> Other</span>
              </div>
              <div className="cat-tot-box">
                <span className="tot-cat-exp">${arr[5].total}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
