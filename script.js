
const pages = document.querySelectorAll(".page");
const serviceButtons = document.querySelectorAll(".service");
const backButtons = document.querySelectorAll("[data-home]");
const message = document.getElementById("message");
const transactions = document.getElementById("transactions");

let history = [];

function showPage(pageId) {
  pages.forEach((page) => {
    page.hidden = page.id !== pageId;
  });

  message.textContent = "";
  window.scrollTo(0, 0);
}

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const pageId = button.dataset.page;

    if (document.getElementById(pageId)) {
      showPage(pageId);
    }
  });
});

backButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showPage("home");
  });
});

document.querySelectorAll(".service-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const title = form.dataset.title;
    const amount = formData.get("amount");
    const phone = formData.get("phone");
    const type = formData.get("type");

    const transaction = {
      title: title,
      amount: amount || "0",
      phone: phone || "",
      type: type || "",
      date: new Date().toLocaleString()
    };

    history.unshift(transaction);

    if (transactions) {
      transactions.innerHTML = history.map((item) => `
        <div class="balance-card">
          <b>${item.title}</b>
          <p>Lacag: $${item.amount}</p>
          <small>${item.date}</small>
          <p>Demo transaction</p>
        </div>
      `).join("");
    }

    message.textContent =
      "Waa lagu guuleystay tijaabada! Lacag dhab ah lama dirin.";

    form.reset();
  });
});

const pinButton = document.getElementById("pinDemo");

if (pinButton) {
  pinButton.addEventListener("click", () => {
    message.textContent =
      "Tani waa demo. PIN dhab ah lama beddelin.";
  });
}

showPage("home");
