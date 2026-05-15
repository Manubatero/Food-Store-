import { PRODUCTS } from "../../../data/data";
import type { CartItem } from "../../../types/product";

function renderCart(): void {
  const container = document.getElementById("cart-list");
  const totalContainer = document.getElementById("cart-total");
  if (!container || !totalContainer) return;

  const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>El carrito está vacío.</p>";
    totalContainer.textContent = "";
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return;

    const subtotal = product.precio * item.cantidad;
    total += subtotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${product.imagen}" alt="${product.nombre}" class="product-img" />
      <h3>${product.nombre}</h3>
      <p>Precio: $${product.precio}</p>
      <p>Cantidad: ${item.cantidad}</p>
      <p>Subtotal: $${subtotal}</p>
    `;
    container.appendChild(row);
  });

  totalContainer.textContent = `Total: $${total}`;
}

// Render inicial
renderCart();

document.getElementById("clear-cart")?.addEventListener("click", () => {
  localStorage.removeItem("cart");
  document.getElementById("cart-list")!.innerHTML = "";
  document.getElementById("cart-total")!.textContent = "";
  alert("Carrito vaciado!");
});
