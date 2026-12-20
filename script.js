const screen = document.getElementById("screen");
const form = document.getElementById("ussdForm");
const answer = document.getElementById("answer");
const back = document.getElementById("back");
const notice = document.getElementById("notice");

let step = "menu";
let history = [];
let data = {};
let transactions = [];

function show(html, nextStep) {
  history.push(step);
  screen.innerHTML = html;
  step = nextStep;
  answer.value = "";
  notice.textContent = "";
}

function home() {
  history = [];
  data = {};

  screen.innerHTML = `
    <h2>Ku soo dhowow</h2>
    <h3>ZAAD Services</h3>
    <p>Dooro adeegga aad rabto:</p>

    <div class="menu">
      <p>1. Eeg Haraaga</p>
      <p>2. Dir Lacag</p>
      <p>3. Ku Shubo</p>
      <p>4. Bixi Lacag</p>
      <p>5. Bixi Biil</p>
      <p>6. Taariikhda</p>
      <p>7. Codso Lacag</p>
      <p>8. Bedel PIN</p>
      <p>9. Caawimaad</p>
    </div>

    <p class="demo">DEMO ACCOUNT ONLY</p>
  `;

  step = "menu";
  answer.value = "";
  notice.textContent = "";
}

function showResult(title, description) {
  show(`
    <h2>${title}</h2>
    <p>${description}</p>
    <p class="demo">
      DEMO ONLY - Lacag dhab ah lama dirin.
    </p>
  `, "result");
}

function askPhone(title, nextStep) {
  data.title = title;

  show(`
    <h2>${title}</h2>
    <p>Geli lambarka telefoonka:</p>
  `, nextStep);
}

function askAmount() {
  show(`
    <h2>${data.title}</h2>
    <p>Geli lacagta USD:</p>
  `, "amount");
}

function confirmation() {
  show(`
    <h2>Xaqiiji ${data.title}</h2>

    <p>Number: ${data.phone}</p>
    <p>Lacag: $${Number(data.amount).toFixed(2)}</p>

    <p><b>Ma xaqiijinaysaa DEMO?</b></p>
    <p>1. Haa</p>
    <p>2. Maya</p>
  `, "confirm");
}

function finishTransaction() {
  transactions.unshift({
    title: data.title,
    phone: data.phone,
    amount: Number(data.amount)
  });

  showResult(
    "DEMO SUCCESS!",
    `${data.title} waa lagu guulaystay tijaabada. Lacag dhab ah lama dirin.`
  );
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const value = answer.value.trim();

  notice.textContent = "";

  if (!value) {
    notice.textContent = "Fadlan xog geli.";
    return;
  }

  if (step === "menu") {
    switch (value) {
      case "1":
        showResult(
          "Haraagaaga",
          "Haraagaaga DEMO waa $250.00 USD."
        );
        break;

      case "2":
        askPhone("Dir Lacag", "phone");
        break;

      case "3":
        askPhone("Ku Shubo", "phone");
        break;

      case "4":
        askPhone("Bixi Lacag", "phone");
        break;

      case "5":
        show(`
          <h2>Bixi Biil</h2>
          <p>Dooro nooca biilka:</p>
          <p>1. Koronto</p>
          <p>2. Biyo</p>
          <p>3. Internet</p>
        `, "billType");
        break;

      case "6":
        show(`
          <h2>Taariikhda</h2>
          <p>Taariikhda macaamillada DEMO:</p>
          <div id="transactionList"></div>
        `, "result");

        const list = document.getElementById("transactionList");

        if (transactions.length === 0) {
          list.textContent = "Weli macaamil DEMO ah ma jiro.";
        } else {
          transactions.forEach(item => {
            const p = document.createElement("p");
            p.textContent =
              `${item.title} - $${item.amount.toFixed(2)} - ${item.phone}`;
            list.appendChild(p);
          });
        }
        break;

      case "7":
        askPhone("Codso Lacag", "phone");
        break;

      case "8":
        show(`
          <h2>Bedel PIN</h2>
          <p>Geli PIN cusub oo DEMO ah:</p>
        `, "pin");
        break;

      case "9":
        showResult(
          "Caawimaad",
          "Ku soo dhowow adeegga caawimaadda ZAAD DEMO."
        );
        break;

      default:
        notice.textContent = "Dooro lambar u dhexeeya 1 ilaa 9.";
    }

    return;
  }

  if (step === "phone") {
    if (!/^\d{9}$/.test(value)) {
      notice.textContent = "Geli number sax ah oo 9 lambar ah.";
      return;
    }

    data.phone = value;
    askAmount();
    return;
  }

  if (step === "amount") {
    const amount = Number(value);

    if (!Number.isFinite(amount) || amount <= 0) {
      notice.textContent = "Geli lacag sax ah.";
      return;
    }

    data.amount = amount;
    confirmation();
    return;
  }

  if (step === "billType") {
    const bills = {
      "1": "Koronto",
      "2": "Biyo",
      "3": "Internet"
    };

    if (!bills[value]) {
      notice.textContent = "Dooro 1, 2 ama 3.";
      return;
    }

    data.title = "Bixi Biil - " + bills[value];
    data.phone = bills[value];
    askAmount();
    return;
  }

  if (step === "confirm") {
    if (value === "1") {
      finishTransaction();
    } else if (value === "2") {
      home();
    } else {
      notice.textContent = "Dooro 1 ama 2.";
    }

    return;
  }

  if (step === "pin") {
    if (!/^\d{4}$/.test(value)) {
      notice.textContent = "Geli PIN DEMO ah oo 4 lambar ah.";
      return;
    }

    showResult(
      "PIN DEMO",
      "PIN-ka tijaabada waa la aqbalay. PIN dhab ah lama beddelin."
    );
  }
});

back.addEventListener("click", function() {
  if (history.length > 0) {
    const previous = history.pop();

    step = previous;

    if (previous === "menu") {
      home();
    } else {
      home();
    }
  } else {
    home();
  }
});

home();
