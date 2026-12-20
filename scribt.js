let balance = Number(localStorage.getItem("zaadBalance")) || 1000;

let transactions = JSON.parse(
  localStorage.getItem("zaadTransactions") || "[]"
);

function updateBalance() {
  document.getElementById("balance").textContent =
    "$" + balance.toFixed(2);

  localStorage.setItem("zaadBalance", balance);
}

function checkBalance() {
  alert("Your balance is $" + balance.toFixed(2));
}

function showSendMoney() {
  document.getElementById("send-section").scrollIntoView({
    behavior: "smooth"
  });
}

function sendMoney() {
  const phone = document.getElementById("phone").value;
  const amount = Number(document.getElementById("amount").value);

  if (!phone || !amount || amount <= 0) {
    alert("Please enter a valid phone number and amount.");
    return;
  }

  if (amount > balance) {
    alert("Insufficient balance!");
    return;
  }

  balance -= amount;

  transactions.push({
    type: "Send Money",
    phone: phone,
    amount: amount,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("zaadTransactions", JSON.stringify(transactions));

  updateBalance();

  document.getElementById("phone").value = "";
  document.getElementById("amount").value = "";

  alert("Demo transaction successful!");
}

function buyAirtime() {
  alert("Airtime service is coming soon!");
}

function payBill() {
  alert("Bill payment service is coming soon!");
}

function showHistory() {
  const history = document.getElementById("history");

  history.innerHTML = "";

  if (transactions.length === 0) {
    history.innerHTML = "<li>No transactions yet.</li>";
  } else {
    transactions.forEach(function(transaction) {
      const item = document.createElement("li");

      item.textContent =
        transaction.type + " - $" +
        transaction.amount.toFixed(2) +
        " - " + transaction.date;

      history.appendChild(item);
    });
  }

  document.getElementById("history-section").scrollIntoView({
    behavior: "smooth"
  });
}

updateBalance();