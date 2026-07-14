const total = document.querySelector(".total");
const productsList = document.querySelector(".list-products");
const summary = document.createElement("p");
const storageKey = "shopping-cart-state";

summary.className = "cart-summary";
total.parentElement.insertAdjacentElement("afterend", summary);

const cards = [...document.querySelectorAll(".list-products .card")];

function getCardKey(card) {
  return card.querySelector(".card-title").textContent.trim().toLowerCase();
}

function getUnitPrice(card) {
  return Number(
    card.querySelector(".unit-price").textContent.replace(/[^\d.]/g, ""),
  );
}

function getStateFromDom() {
  return cards.reduce((state, card) => {
    const key = getCardKey(card);

    state[key] = {
      quantity: Number(card.querySelector(".quantity").textContent),
      liked: card.querySelector(".fa-heart").classList.contains("liked"),
      price: getUnitPrice(card),
    };

    return state;
  }, {});
}

function loadState() {
  try {
    return {
      ...getStateFromDom(),
      ...JSON.parse(localStorage.getItem(storageKey) || "{}"),
    };
  } catch {
    return getStateFromDom();
  }
}

let cartState = loadState();

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(cartState));
}

function applyState() {
  cards.forEach((card) => {
    const key = getCardKey(card);
    const currentState = cartState[key] || getStateFromDom()[key];
    const quantity = Number(currentState.quantity) || 0;

    card.querySelector(".quantity").textContent = quantity;
    card
      .querySelector(".fa-heart")
      .classList.toggle("liked", Boolean(currentState.liked));
  });
}

function updateSummary() {
  const totals = cards.reduce(
    (accumulator, card) => {
      const key = getCardKey(card);
      const quantity = Number(cartState[key]?.quantity) || 0;

      accumulator.items += quantity;
      accumulator.total += getUnitPrice(card) * quantity;

      return accumulator;
    },
    { items: 0, total: 0 },
  );

  total.textContent = `${totals.total} $`;
  summary.textContent = `${totals.items} item${totals.items === 1 ? "" : "s"} in cart`;
}

function updateCardQuantity(card, delta) {
  const key = getCardKey(card);
  const nextQuantity = Math.max(
    0,
    (Number(cartState[key]?.quantity) || 0) + delta,
  );

  cartState[key] = {
    ...cartState[key],
    quantity: nextQuantity,
    liked: Boolean(cartState[key]?.liked),
    price: getUnitPrice(card),
  };

  card.querySelector(".quantity").textContent = nextQuantity;
  saveState();
  updateSummary();
}

productsList.addEventListener("click", (event) => {
  const target = event.target;
  const card = target.closest(".card");

  if (!card) {
    return;
  }

  const key = getCardKey(card);

  if (target.classList.contains("fa-plus-circle")) {
    updateCardQuantity(card, 1);
    return;
  }

  if (target.classList.contains("fa-minus-circle")) {
    updateCardQuantity(card, -1);
    return;
  }

  if (target.classList.contains("fa-trash-alt")) {
    cartState[key] = {
      ...cartState[key],
      quantity: 0,
      liked: Boolean(cartState[key]?.liked),
      price: getUnitPrice(card),
    };

    card.querySelector(".quantity").textContent = 0;
    saveState();
    updateSummary();
    return;
  }

  if (target.classList.contains("fa-heart")) {
    const liked = !target.classList.contains("liked");

    target.classList.toggle("liked", liked);
    cartState[key] = {
      ...cartState[key],
      liked,
      quantity:
        Number(cartState[key]?.quantity) ||
        Number(card.querySelector(".quantity").textContent) ||
        0,
      price: getUnitPrice(card),
    };

    saveState();
  }
});

applyState();
updateSummary();
