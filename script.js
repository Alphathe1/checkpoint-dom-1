const plusBtns = document.querySelectorAll(".fa-plus-circle"),
  minusBtns = document.querySelectorAll(".fa-minus-circle"),
  deleteBtns = document.querySelectorAll(".fa-trash-alt"),
  heartBtns = document.querySelectorAll(".fa-heart"),
  total = document.querySelector(".total");
function updateTotal() {
  let s = 0;
  document.querySelectorAll(".card").forEach((c) => {
    s +=
      parseInt(c.querySelector(".unit-price").textContent) *
      parseInt(c.querySelector(".quantity").textContent);
  });
  total.textContent = s + " $";
}
plusBtns.forEach(
  (b) =>
    (b.onclick = () => {
      let q = b.nextElementSibling;
      q.textContent = +q.textContent + 1;
      updateTotal();
    }),
);
minusBtns.forEach(
  (b) =>
    (b.onclick = () => {
      let q = b.previousElementSibling;
      if (+q.textContent) {
        q.textContent = +q.textContent - 1;
        updateTotal();
      }
    }),
);
deleteBtns.forEach(
  (b) =>
    (b.onclick = () => {
      b.closest(".card-body").remove();
      updateTotal();
    }),
);
heartBtns.forEach((b) => (b.onclick = () => b.classList.toggle("liked")));
