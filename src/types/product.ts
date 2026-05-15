export interface Product {
  id: number;
  nombre: string;
  precio: number;
  categoriaId: number;
}

export interface CartItem {
  productId: number;
  cantidad: number;
}
export interface Product {
  id: number;
  nombre: string;
  precio: number;
  categoriaId: number;
  imagen?: string; // nueva propiedad opcional
}
