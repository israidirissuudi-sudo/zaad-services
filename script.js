
document.querySelectorAll(".service").forEach((service) => {
  service.addEventListener("click", () => {
    alert(service.innerText.trim() + " service selected!");
  });
});

document.querySelectorAll("nav span").forEach((item) => {
  item.addEventListener("click", () => {
    alert(item.innerText.trim() + " selected!");
  });
});
