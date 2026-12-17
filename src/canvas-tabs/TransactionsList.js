import { useState } from "react";
export default function TransactionsList({ transactions, onDeleteTrans }) {
  const [tableFilter, setTableFilter] = useState("all");
  // const [activeTag, setActiveTag] = useState("all");
  const filteredTransactions =
    tableFilter === "all"
      ? transactions
      : transactions.filter((trans) => trans.category === tableFilter);

  const categories = [
    "all",
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
    "Other",
  ];
  function formatDate(dateStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      throw new Error("Invalid date format. Expected yyyy-mm-dd.");
    }
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      throw new Error("Invalid date value.");
    }
    // if (inputMidnight.getTime() === today.getTime()) {
    //   return "Today";
    // } else if (inputMidnight.getTime() === yesterday.getTime()) {
    //   return "Yesterday";
    // } else
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }
  return (
    <div className="transactions-list">
      <h2>Transactions</h2>
      <span className="subheading">
        Your recent spending, all in one place.
      </span>
      <div className="tags">
        {categories.map((category) => (
          <div
            key={category}
            className={tableFilter === category ? "tag tag-active" : "tag"}
            onClick={() => setTableFilter(category)}
          >
            {category === "all" ? "All expense" : category}
          </div>
        ))}

        {/* <!-- <div className="tag" id="add-new-tag">+ Add new</div> --> */}
      </div>
      <div className="tbl-container">
        {filteredTransactions.length !== 0 ? (
          <table className="table">
            <thead>
              <tr>
                {/* <th className="hidden"></th> */}
                <th>DESCRIPTION</th>
                <th>CATEGORY</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th></th>
              </tr>
            </thead>
            <tbody className="tbody">
              {filteredTransactions.map((trans) => (
                <tr key={trans.id}>
                  <td>{trans.description}</td>
                  <td>{trans.category}</td>
                  <td>{formatDate(trans.date)}</td>
                  <td style={{ fontWeight: 500, color: "black" }}>
                    -${Number(trans.amount).toFixed(2)}
                  </td>
                  <td>
                    <button
                      onClick={() => onDeleteTrans(trans.id)}
                      className="delete"
                    >
                      <ion-icon
                        class="delete-icon"
                        name="trash-outline"
                      ></ion-icon>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-list ">
            <div className="empty-list-message">
              <p>
                No Transactions{" "}
                {tableFilter !== "all" ? `with ${tableFilter}` : ""} yet.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
