const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const resetBtn = document.getElementById("reset-btn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Add Transaction
transactionFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const description = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value);
  if (!description || isNaN(amount)) return alert("Enter valid input");

  transactions.push({ id: Date.now(), description, amount });
  localStorage.setItem("transactions", JSON.stringify(transactions));
  descriptionEl.value = "";
  amountEl.value = "";

  updateTransactionList();
  updateSummary();
});

// Update Transactions UI
function updateTransactionList() {
  transactionListEl.innerHTML = "";
  [...transactions].reverse().forEach((t) => {
    const li = document.createElement("li");
    li.classList.add("transaction", t.amount > 0 ? "income" : "expense");
    li.innerHTML = `
      <span>${t.description}</span>
      <span>
        ${formatCurrency(t.amount)}
        <button class="delete-btn" onclick="removeTransaction(${t.id})">x</button>
      </span>
    `;
    transactionListEl.appendChild(li);
  });
}

// Update Balance Summary
function updateSummary() {
  const balance = transactions.reduce((a,t) => a+t.amount,0);
  const income = transactions.filter(t=>t.amount>0).reduce((a,t)=>a+t.amount,0);
  const expenses = transactions.filter(t=>t.amount<0).reduce((a,t)=>a+t.amount,0);

  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(income);
  expenseAmountEl.textContent = formatCurrency(expenses);
}

// Format Currency
function formatCurrency(number) {
  return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(number);
}

// Remove Transaction
function removeTransaction(id) {
  transactions = transactions.filter(t=>t.id!==id);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateTransactionList();
  updateSummary();
}

// Reset All Transactions
resetBtn.addEventListener("click", () => {
  if(confirm("Are you sure you want to reset all transactions?")) {
    transactions = [];
    localStorage.removeItem("transactions");
    updateTransactionList();
    updateSummary();
  }
});

// Initial render
updateTransactionList();
updateSummary();
