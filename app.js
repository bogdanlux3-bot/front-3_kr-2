const products = [
  { id: 1, name: "Iphone", price: 1000, description: "phone", rating: 5 },
  { id: 2, name: "Samsung", price: 800, description: "phone", rating: 4 },
  { id: 3, name: "Xiaomi", price: 500, description: "phone", rating: 4 },
  { id: 4, name: "Macbook", price: 1500, description: "laptop", rating: 5 },
  { id: 5, name: "HP", price: 900, description: "laptop", rating: 4 },
  { id: 6, name: "Asus", price: 1100, description: "laptop", rating: 4 },
  { id: 7, name: "AirPods", price: 200, description: "audio", rating: 5 },
  { id: 8, name: "JBL", price: 150, description: "speaker", rating: 4 },
  { id: 9, name: "Mouse", price: 50, description: "device", rating: 4 },
  { id: 10, name: "Keyboard", price: 80, description: "device", rating: 5 },
];

const productsDiv = document.querySelector("#products");
const cartDiv = document.querySelector("#cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// товары
const renderProducts = () => {
  productsDiv.innerHTML = "";

  products.forEach((p) => {
    let inCart = false;

    cart.forEach((c) => {
      if (c.id === p.id) inCart = true;
    });

    productsDiv.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p>Цена: ${p.price}$</p>
        <p>Рейтинг: ${p.rating}</p>

        <button onclick="toggle(${p.id})">
          ${inCart ? "Убрать" : "В корзину"}
        </button>
      </div>
    `;
  });
};

// добавить / убрать
const toggle = (id) => {
  let index = -1;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      index = i;
    }
  }

  if (index === -1) {
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        cart.push(products[i]);
      }
    }
  } else {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  renderProducts();
  renderCart();
};

window.toggle = toggle;

// корзина
const renderCart = () => {
  cartDiv.innerHTML = "";

  let sum = 0;

  for (let i = 0; i < cart.length; i++) {
    sum += cart[i].price;

    cartDiv.innerHTML += `
      <div class="card">
        <h3>${cart[i].name}</h3>
        <p>${cart[i].price}$</p>
      </div>
    `;
  }

  const count = document.querySelector("#count");
  const total = document.querySelector("#total");

  count.innerText = "Количество: " + cart.length;
  total.innerText = "Сумма: " + sum + "$";
};

// кнопка купить
document.querySelector("#buy").onclick = () => {
  alert("Успешно куплено");
  cart = [];
  localStorage.removeItem("cart");
  renderProducts();
  renderCart();
};

renderProducts();
renderCart();
