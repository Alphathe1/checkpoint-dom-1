const plus = document.querySelectorAll(".fa-plus-circle");
const minus = document.querySelectorAll(".fa-minus-circle");
const quantity = document.querySelectorAll(".quantity");
const price = document.querySelectorAll(".unit-price");
const trash = document.querySelectorAll(".delete-btn");
const heart = document.querySelectorAll(".fa-heart");

const cards = document.querySelectorAll(".product");
const total = document.querySelector(".total");
function updateTotal() {
  let sum = 0;

  for (let i = 0; i < quantity.length; i++) {
    let unitPrice = parseInt(price[i].textContent);
    let qty = parseInt(quantity[i].textContent);

    sum += unitPrice * qty;
  }

  total.textContent = sum + " $";
}
updateTotal();
plus.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    quantity[i].textContent++;
    updateTotal();
  });
});

minus.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let qty = Number(quantity[index].textContent);

    if (qty > 0) {
      qty--;
      quantity[index].textContent = qty;
      updateTotal();

      if (qty == 0) {
        btn.closest(".card-body-m").remove();
      }

      updateTotal();
    }
  });
});

trash.forEach((btn) => {
  btn.addEventListener("click", function () {
    let card = this.closest(".card-body-m");
    let qtyEl = card.querySelector(".quantity");
    qtyEl.textContent = 0; // zero it out so updateTotal doesn't count it anymore
    card.remove();

    updateTotal();
  });
});

heart.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.style.color = btn.style.color === "red" ? "black" : "red";
  });
});
