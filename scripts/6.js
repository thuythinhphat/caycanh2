// JavaScript Document
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  const product = { name, price };
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  alert("Đã thêm vào giỏ hàng!");
}

function renderCart() {
  const cartElement = document.getElementById("cart");
  const totalElement = document.getElementById("total");

  cartElement.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartElement.innerHTML += `
      <li>
        ${item.name} - ${item.price.toLocaleString()} VNĐ
        <button onclick="removeItem(${index})">X</button>
      </li>
    `;
  });

  totalElement.innerText = total.toLocaleString();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Giỏ hàng trống!");
    return;
  }

  alert("Thanh toán thành công! 🎉");
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
}

renderCart();