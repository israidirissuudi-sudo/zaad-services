const screen = document.getElementById("service-screen");

const services = {
  send: {
    title: "Dir Lacag",
    fields: `
      <input type="tel" placeholder="Lambarka qofka" required>
      <input type="number" placeholder="Lacagta ($)" min="1" required>
      <input type="password" placeholder="PIN demo" required>
    `
  },
  balance: {
    title: "Haraaga",
    fields: `<p>Haraaga demo-gaaga waa <strong>$250.00</strong></p>`
  },
  airtime: {
    title: "Ku Shubo",
    fields: `
      <input type="tel" placeholder="Lambarka telefoonka" required>
      <input type="number" placeholder="Lacagta ($)" min="1" required>
    `
  },
  merchant: {
    title: "Bixi Lacag",
    fields: `
      <input type="text" placeholder="Lambarka ganacsadaha" required>
      <input type="number" placeholder="Lacagta ($)" min="1" required>
    `
  },
  bills: {
    title: "Bixi Biil",
    fields: `
      <select required>
        <option value="">Dooro biilka</option>
        <option>Koronto</option>
        <option>Biyo</option>
        <option>Internet</option>
      </select>
      <input type="text" placeholder="Lambarka biilka" required>
      <input type="number" placeholder="Lacagta ($)" min="1" required>
    `
  },
  history: {
    title: "Taariikhda",
    fields: `<p>Weli wax macaamil demo ah lama diiwaangelin.</p>`
  },
  request: {
    title: "Codso Lacag",
    fields: `
      <input type="tel" placeholder="Lambarka qofka" required>
      <input type="number" placeholder="Lacagta ($)" min="1" required>
    `
  },
  pin: {
    title: "Bedel PIN",
    fields: `
      <input type="password" placeholder="PIN hore (demo)" required>
      <input type="password" placeholder="PIN cusub (demo)" required>
    `
  },
  help: {
    title: "Caawimaad",
    fields: `<p>Caawimaad demo: La xiriir adeegga macaamiisha.</p>`
  }
};

document.querySelectorAll(".service").forEach((button) => {
  button.addEventListener("click", () => {
    const service = services[button.dataset.service];

    if (!service) return;

    screen.innerHTML = `
      <h2>${service.title}</h2>
      <form id="service-form">
        ${service.fields}
        <button type="submit">Continue</button>
      </form>
      <p id="message" aria-live="polite"></p>
    `;

    const form = document.getElementById("service-form");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const message = document.getElementById("message");
      message.textContent =
        "Tani waa tijaabo demo ah. Lacag dhab ah lama dirin, wax lacag ahna lagama jarin.";
    });
  });
});
