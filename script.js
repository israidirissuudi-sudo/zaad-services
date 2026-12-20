
const pages = document.querySelectorAll(".page");
const message = document.getElementById("message");
const transactions = document.getElementById("transactions");

let transactionList = [];

function showPage(pageId) {
  pages.forEach(page => {
    page.classList.remove("active");
    page.hidden = true;
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.hidden = false;
    selectedPage.classList.add("active");
  }

  if (message) {
    message.textContent = "";
  }
}

// Navigation buttons
document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

// Home buttons
document.querySelectorAll("[data-home]").forEach(button => {
  button.addEventListener("click", () => {
    showPage("home");
  });
});

// Display transaction history
function updateTransactions() {
  if (!transactions) return;

  transactions.replaceChildren();

  if (transactionList.length === 0) {
    transactions.textContent = "Weli macaamil ma jiro.";
    return;
  }

  transactionList.forEach(transaction => {
    const item = document.createElement("li");

    item.textContent =
      `${transaction.title} - $${transaction.amount.toFixed(2)} - ${transaction.phone}`;

    transactions.appendChild(item);
  });
}

// Service forms
document.querySelectorAll(".service-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(form);

    const phone = String(formData.get("phone") || "").trim();
    const amount = Number(formData.get("amount"));
    const note = String(formData.get("note") || "").trim();
    const type = String(formData.get("type") || "ZAAD Service");
    const title = form.dataset.title || type;

    if (phone && !/^\d{9}$/.test(phone)) {
      message.textContent = "Fadlan geli number sax ah oo 9 lambar ah.";
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      message.textContent = "Fadlan geli lacag sax ah.";
      return;
    }

    const confirmation =
      `Ma hubtaa inaad DEMO ahaan u samaynayso ${title}?\n` +
      `Number: ${phone || "N/A"}\n` +
      `Lacag: $${amount.toFixed(2)}\n` +
      `Faahfaahin: ${note || "Ma jirto"}`;

    if (!confirm(confirmation)) return;

    transactionList.unshift({
      title,
      phone: phone || "N/A",
      amount
    });

    updateTransactions();

    message.textContent =
      `DEMO SUCCESS! ${title} waxaa loo sameeyay tijaabo ahaan. Lacag dhab ah lama dirin.`;

    form.reset();
  });
});

// PIN demo
const pinDemo = document.getElementById("pinDemo");

if (pinDemo) {
  pinDemo.addEventListener("submit", event => {
    event.preventDefault();

    if (message) {
      message.textContent =
        "PIN DEMO: Tijaabada waa la aqbalay. PIN dhab ah lama beddelin.";
    }

    pinDemo.reset();
  });
}

// Start app
showPage("home");
updateTransactions();
