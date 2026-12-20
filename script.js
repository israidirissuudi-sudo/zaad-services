function hideAll() {
  document.querySelectorAll(".screen section").forEach(section => {
    section.hidden = true;
  });
}

function home() {
  hideAll();
  document.getElementById("menu").hidden = false;
}

function showSend() {
  hideAll();
  document.getElementById("send").hidden = false;
}

function showBalance() {
  hideAll();
  document.getElementById("balance").hidden = false;
}

function showHelp() {
  hideAll();
  document.getElementById("help").hidden = false;
}

function confirmSend() {
  const phone = document.getElementById("phoneNumber").value.trim();
  const amount = Number(document.getElementById("amount").value);

  if (!/^[0-9]{9}$/.test(phone)) {
    alert("Fadlan geli lambar telefoon oo sax ah (9 lambar).");
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Fadlan geli lacag sax ah.");
    return;
  }

  document.getElementById("details").innerHTML =
    "Lambarka: " + phone + "<br>Lacagta: $" + amount.toFixed(2);

  hideAll();
  document.getElementById("confirm").hidden = false;
}

function success() {
  hideAll();
  document.getElementById("success").hidden = false;
}

home();
