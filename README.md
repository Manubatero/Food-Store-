# Food Store - Parcial 1

Proyecto **Food Store**, Primer Parcial de Programación 3.

## 🎥 Enlace al Video

[Presentación del Proyecto](https://youtu.be/TU_LINK_AQUI)

## 📝 Descripción

Aplicación web que permite a los usuarios navegar por un catálogo de productos, realizar búsquedas por nombre, aplicar filtros por categoría y gestionar un carrito de compras interactivo con persistencia de datos en `localStorage`.

## 🚀 Funcionalidades Implementadas

- **Catálogo Dinámico**: Renderizado de productos desde un archivo centralizado `data.ts`.
- **Búsqueda de Productos**: Campo de búsqueda que filtra dinámicamente por nombre.
- **Filtros por Categoría**: Botones que muestran únicamente los productos de la categoría seleccionada.
- **Carrito de Compras**:
  - Agregar productos (incrementa cantidad si ya existen).
  - Persistencia en `localStorage`.
  - Visualización en `cart.html` con nombre, precio, cantidad y subtotal.
  - Cálculo automático del total.
  - Opción de vaciar carrito.

## 🛠️ Tecnologías Utilizadas

- **HTML5 / CSS3** → estructura y estilos del proyecto.  
- **JavaScript / TypeScript** → lógica de búsqueda, filtrado y carrito.  
- **Vite** → configuración del build y registro de páginas en `vite.config.ts`.  
- **LocalStorage** → persistencia de datos del carrito.  

## 📂 Estructura del Proyecto

- `src/pages/store/home/` → contiene `home.html` y `home.ts` (catálogo, búsqueda y filtros).  
- `src/pages/store/cart/` → contiene `cart.html` y `cart.ts` (visualización del carrito y cálculo de total).  
- `src/data/data.ts` → archivo centralizado con los productos.  
- `vite.config.ts` → configuración para incluir las páginas en el build.  
- `.gitignore` → exclusión de carpetas innecesarias (`node_modules`, `dist`, etc.).  

## ▶️ Instrucciones de Ejecución

1. Instalar dependencias:  
   ```bash
   pnpm install
Ejecutar el servidor de desarrollo:
   pnpm dev
http://localhost:5173