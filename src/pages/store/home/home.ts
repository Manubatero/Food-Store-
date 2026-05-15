import { PRODUCTS, getCategories } from "../../../data/data";
import type { Product } from "../../../types/product";
import type { ICategoria } from "../../../types/categoria";

// Renderizar productos con imagen
function renderProducts(products: Product[]): void {
  const container = document.getElementById("product-list");
  if (!container) return;

  container.innerHTML = "";

  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}" class="product-img" />
      <h3>${p.nombre}</h3>
      <p>Precio: $${p.precio}</p>
      <button data-id="${p.id}">Agregar al carrito</button>
    `;

    container.appendChild(card);
  });
}

// Renderizar categorías
function renderCategories(categories: ICategoria[]): void {
  const container = document.getElementById("categories");
  if (!container) return;

  container.innerHTML = "";
  categories.forEach((c) => {
    const btn = document.createElement("button");
    btn.textContent = c.nombre;
    btn.addEventListener("click", () => {
      const filtered = PRODUCTS.filter(p => p.categoriaId === c.id);
      renderProducts(filtered);
    });
    container.appendChild(btn);
  });
}

// Agregar al carrito
function addToCart(productId: number): void {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const itemIndex = cart.findIndex((i: any) => i.productId === productId);

  if (itemIndex >= 0) {
    cart[itemIndex].cantidad += 1;
  } else {
    cart.push({ productId, cantidad: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Producto agregado al carrito!");
}

// Delegación de eventos para botones
document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  if (target.tagName === "BUTTON" && target.dataset.id) {
    addToCart(Number(target.dataset.id));
  }
});

// Búsqueda por nombre
document.getElementById("search")?.addEventListener("input", (e) => {
  const value = (e.target as HTMLInputElement).value.toLowerCase();
  const filtered = PRODUCTS.filter(p => p.nombre.toLowerCase().includes(value));
  renderProducts(filtered);
});

// Render inicial
renderProducts(PRODUCTS);
renderCategories(getCategories());
