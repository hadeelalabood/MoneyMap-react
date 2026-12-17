import { useRef, useState } from "react";

export default function ExpenseForm({ onAddTrans }) {
  const [currency, setCurrency] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(getTodayDate);
  const [message, setMessage] = useState("");
  const [messageClass, setMessageClass] = useState("");

  // const currencyEl = useRef(null);
  // const formEl = useRef(null);

  function getTodayDate() {
    const today = new Date();

    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`;
  }
  function handleFormSubmit(e) {
    e.preventDefault();
    setMessage("");
    setMessageClass("");
    if (currency && currency !== "0" && description && category && date) {
      onAddTrans({
        // id: Date.now().toString(36) + Math.random().toString(36).substr(2), //does it work?
        id: crypto.randomUUID(),
        amount: currency,
        description: description,
        category: category,
        date: date,
      });
      // console.log(Transactions); //
      //reset form//
      handleResetForm();
      //confirmation message//
      setMessage("Transaction added succefully.");
      setMessageClass("success-message");

      // createTransactionsTable();
      // calculateTotalExpense();
      // totalTransactions();
      // changeCategoryPrizes();
      // successMessage.textContent = "Transaction added succefully.";
    } else {
      if (currency === "0" || !currency) {
        setMessage("Please enter Amount above 0.");
        setMessageClass("message");
        return;
      }
      if (!description) {
        setMessage("Please add description.");
        setMessageClass("message");
        return;
      }
      if (!category) {
        setMessage("Please select category.");
        setMessageClass("message");
        return;
      }
      if (!date) {
        setMessage("Please select date.");
        setMessageClass("message");
        return;
      }
    }
  }
  function handleResetForm() {
    setCurrency("");
    setCategory(""); //does it chose first option unselected one?
    setDate(() => getTodayDate());
    setDescription("");
  }
  function handleOnFocus() {
    if (messageClass === "success-message") {
      setMessage("");
      setMessageClass("");
    }
  }
  return (
    <div className="expense-form">
      <form
        action="#"
        className="form"
        id="form"
        onSubmit={handleFormSubmit}
        onFocus={handleOnFocus}
      >
        <h2>Add an expense</h2>
        <span className="subheading">A few details are all you need.</span>
        <div>
          <label htmlFor="amount">amount</label>
          <div className="currency-input">
            <span>$</span>
            <input
              type="number"
              name="amount"
              id="amount"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              // ref={currencyEl}
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="description">DESCRIPTION</label>
          <input
            type="text"
            name="description"
            id="description"
            placeholder="e.g. Lunch with friends"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div className="form-part">
          <div className="strech">
            <label htmlFor="category">CATEGORY</label>
            <select
              name="category"
              id="category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="" disabled hidden>
                Choose a category
              </option>
              <option value="Food" key="Food">
                Food
              </option>
              <option value="Transport" key="Transport">
                Transport
              </option>
              <option value="Shopping" key="Shopping">
                Shopping
              </option>
              <option value="Bills" key="Bills">
                Bills
              </option>
              <option value="Entertainment" key="Entertainment">
                Entertainment
              </option>
              <option value="Other" key="Other">
                Other
              </option>
            </select>
          </div>
          <div className="strech">
            <label htmlFor="date">date</label>
            <input
              type="date"
              name="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
        </div>
        <Message message={message} className={messageClass} />
        <div>
          <button className="submit-btn btn" type="submit">
            + Save expennse
          </button>
          <button
            className="cancel-btn btn"
            type="button"
            onClick={handleResetForm}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function Message({ message, className }) {
  return (
    <div>
      <p className={className}>{message}</p>
      {/* <p className="success-message"></p> */}
    </div>
  );
}
