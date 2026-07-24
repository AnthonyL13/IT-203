const PRODUCTS = [
  {
    id: 1,
    category: "Footwear",
    name: "Alpine Trail Hiking Boots",
    price: 189,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600&q=80",
    description:
      "Waterproof full-grain leather with Vibram outsole. Built for long days on rocky trails and wet ridgelines.",
  },
  {
    id: 2,
    category: "Shelter",
    name: "Summit 2-Person Tent",
    price: 249,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f5f8d?w=600&q=80",
    description:
      "Three-season dome tent with taped seams, dual vestibules, and fast pitch for alpine campsites.",
  },
  {
    id: 3,
    category: "Packs",
    name: "RidgeLine 40L Backpack",
    price: 129,
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    description:
      "Ventilated back panel, hip belt pockets, and hydration sleeve for day hikes or overnight treks.",
  },
  {
    id: 4,
    category: "Apparel",
    name: "Polar Fleece Trail Jacket",
    price: 89,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    description:
      "Recycled fleece with wind-resistant overlay. Light enough to layer, warm enough for camp evenings.",
  },
  {
    id: 5,
    category: "Camp Kitchen",
    name: "Titanium Ultralight Stove",
    price: 59,
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1534313314375-a2c44e5b1e3d?w=600&q=80",
    description:
      "Compact canister stove with piezo ignition. Boils water in under three minutes at elevation.",
  },
  {
    id: 6,
    category: "Trekking",
    name: "Carbon Trekking Poles (Pair)",
    price: 79,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1551632811-abec743b2b97?w=600&q=80",
    description:
      "Adjustable carbon shafts with cork grips and interchangeable baskets for mud, snow, or dirt.",
  },
  {
    id: 7,
    category: "Sleep Systems",
    name: "Down 20°F Sleeping Bag",
    price: 149,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1478131341891-55c6d7c2f235?w=600&q=80",
    description:
      "650-fill responsibly sourced down in a mummy cut. Compresses small for backpacking without sacrificing warmth.",
  },
];

function renderStars(rating) {
  return Array.from({ length: 5 }, (_, i) =>
    `<i class="fa fa-star${i < rating ? "" : "-o"}" aria-hidden="true"></i>`
  ).join("");
}

function productCard(product) {
  return `
    <article class="pro" data-id="${product.id}">
      <a href="sproduct.html?id=${product.id}" class="pro-image-link">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x400/2d6a4f/ffffff?text=${encodeURIComponent(product.category)}'" />
      </a>
      <div class="des">
        <span>${product.category}</span>
        <h5><a href="sproduct.html?id=${product.id}">${product.name}</a></h5>
        <div class="star">${renderStars(product.rating)}</div>
        <h4>$${product.price}</h4>
      </div>
      <button type="button" class="cart add-to-cart" data-id="${product.id}" aria-label="Add ${product.name} to cart">
        <i class="fa fa-shopping-cart" aria-hidden="true"></i>
      </button>
    </article>`;
}

function renderProductGrid(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  let list = PRODUCTS;
  if (containerId === "product-list" && document.getElementById("product-detail")) {
    const currentId = Number(new URLSearchParams(window.location.search).get("id"));
    list = PRODUCTS.filter((p) => p.id !== currentId);
  }
  el.innerHTML = list.map(productCard).join("");
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}
