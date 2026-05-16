import type { Product } from "../types/product";
import type { ICategoria } from "../types/categoria";

export const PRODUCTS: Product[] = [
  { id: 1, nombre: "Pizza", precio: 15000, categoriaId: 1, imagen: "/assets/1.jpg" },
  { id: 2, nombre: "Hamburguesa", precio: 9000, categoriaId: 1, imagen: "/assets/2.jpg" },
  { id: 3, nombre: "Empanadas", precio: 18000, categoriaId: 1, imagen: "/assets/3.jpg" },
  { id: 4, nombre: "Coca-Cola", precio: 7500, categoriaId: 2, imagen: "/assets/4.jpg" },
  { id: 5, nombre: "Agua Mineral", precio: 3000, categoriaId: 2, imagen: "/assets/5.jpg" },
  { id: 6, nombre: "Jugo de Naranja", precio: 1450, categoriaId: 2, imagen: "/assets/6.jpg" },
  { id: 7, nombre: "Papas Fritas", precio: 5700, categoriaId: 3, imagen: "/assets/7.jpg" },
  { id: 8, nombre: "Nachos con queso", precio: 6550, categoriaId: 3, imagen: "/assets/8.jpg" },
  { id: 9, nombre: "Alfajor", precio: 3250, categoriaId: 3, imagen: "/assets/9.jpg" },
  { id: 10, nombre: "Helado", precio: 4600, categoriaId: 3, imagen: "/assets/10.jpg" }
];



export const CATEGORIES: ICategoria[] = [
  { id: 1, nombre: "Comidas" },
  { id: 2, nombre: "Bebidas" },
  { id: 3, nombre: "Snacks" },
];

export function getCategories(): ICategoria[] {
  return CATEGORIES;
}
