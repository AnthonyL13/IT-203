const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
  bar.addEventListener("click", () => nav.classList.add("active"));
}
if (close) {
  close.addEventListener("click", () => nav.classList.remove("active"));
}

const CART_KEY = "trailhead_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = count;
  badge.hidden = count === 0;
}

function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, qty: 1 });
  saveCart(cart);
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart");
  if (btn) {
    e.preventDefault();
    addToCart(Number(btn.dataset.id));
  }
});

document.addEventListener("DOMContentLoaded", () => {
  renderProductGrid("product-list");
  renderProductGrid("shop-product-list");
  updateCartBadge();
  initProductDetail();
  renderCartPage();
});

function initProductDetail() {
  const detail = document.getElementById("product-detail");
  if (!detail) return;
  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id") || "1");
  if (!product) return;

  document.title = `${product.name} | Trailhead Outdoors`;
  detail.innerHTML = `
    <div class="single-pro-image">
      <img src="${product.image}" alt="${product.name}" id="MainImg" onerror="this.src='https://via.placeholder.com/600x600/2d6a4f/ffffff?text=${encodeURIComponent(product.category)}'" />
    </div>
    <div class="single-pro-details">
      <h6>${product.category}</h6>
      <h4>${product.name}</h4>
      <h2>$${product.price}</h2>
      <div class="star detail-stars">${renderStars(product.rating)}</div>
      <p>${product.description}</p>
      <div class="detail-actions">
        <input type="number" value="1" min="1" id="qty" aria-label="Quantity" />
        <button type="button" class="normal add-to-cart" data-id="${product.id}">Add to cart</button>
      </div>
    </div>`;
}

function renderCartPage() {
  const table = document.getElementById("cart-table-body");
  const totalEl = document.getElementById("cart-total");
  if (!table) return;

  const cart = getCart();
  if (cart.length === 0) {
    table.innerHTML =
      '<tr><td colspan="6" class="cart-empty">Your pack is empty — <a href="shop.html">browse gear</a>.</td></tr>';
    if (totalEl) totalEl.textContent = "$0";
    return;
  }

  let total = 0;
  table.innerHTML = cart
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return "";
      const line = product.price * item.qty;
      total += line;
      return `
        <tr>
          <td><img src="${product.image}" alt="" onerror="this.src='https://via.placeholder.com/64x64/2d6a4f/ffffff?text=IMG'" /></td>
          <td>${product.name}</td>
          <td>$${product.price}</td>
          <td>${item.qty}</td>
          <td>$${line}</td>
          <td><button type="button" class="remove-cart-item" data-id="${item.id}">Remove</button></td>
        </tr>`;
    })
    .join("");

  if (totalEl) totalEl.textContent = `$${total}`;

  table.querySelectorAll(".remove-cart-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      saveCart(getCart().filter((i) => i.id !== id));
      renderCartPage();
    });
  });
}
