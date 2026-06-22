import { Injectable } from '@angular/core';
import { PRODUCTOS_BASE } from '../data/productos.data';
import { CategoriaProducto, Producto } from '../models/producto.model';
import { guardarStorage, leerStorage } from './storage.util';

const CLAVE_PRODUCTOS = 'lc_angular_productos';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private productos: Producto[] = leerStorage<Producto[]>(CLAVE_PRODUCTOS, this.clonar(PRODUCTOS_BASE));

  obtenerProductos(): Producto[] {
    return [...this.productos];
  }

  obtenerPorId(id: number): Producto | undefined {
    return this.productos.find(producto => producto.id === id);
  }

  obtenerPorCategoria(categoria: CategoriaProducto): Producto[] {
    return this.productos.filter(producto => producto.categoria === categoria);
  }

  buscar(texto: string, categoria: string, soloDisponibles: boolean): Producto[] {
    const termino = texto.trim().toLowerCase();
    return this.productos.filter(producto => {
      const coincideTexto = !termino ||
        producto.nombre.toLowerCase().includes(termino) ||
        producto.descripcion.toLowerCase().includes(termino) ||
        producto.categoria.toLowerCase().includes(termino);
      const coincideCategoria = categoria === 'Todos' || producto.categoria === categoria;
      const coincideStock = !soloDisponibles || producto.stock > 0;
      return coincideTexto && coincideCategoria && coincideStock;
    });
  }

  guardarProducto(producto: Producto): void {
    const existe = this.productos.some(item => item.id === producto.id);
    this.productos = existe
      ? this.productos.map(item => item.id === producto.id ? producto : item)
      : [...this.productos, producto];
    this.persistir();
  }

  eliminarProducto(id: number): void {
    this.productos = this.productos.filter(producto => producto.id !== id);
    this.persistir();
  }

  restaurarProductos(): void {
    this.productos = this.clonar(PRODUCTOS_BASE);
    this.persistir();
  }

  private persistir(): void {
    guardarStorage(CLAVE_PRODUCTOS, this.productos);
  }

  private clonar<T>(valor: T): T {
    return JSON.parse(JSON.stringify(valor)) as T;
  }
}
