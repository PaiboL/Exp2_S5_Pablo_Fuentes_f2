import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CATEGORIAS } from '../../data/productos.data';
import { Producto } from '../../models/producto.model';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css'
})
export class CatalogoComponent {
  categorias = ['Todos', ...CATEGORIAS];
  busqueda = '';
  categoriaSeleccionada = 'Todos';
  soloDisponibles = false;
  mensaje = '';
  tipoMensaje: 'success' | 'warning' | 'danger' | '' = '';

  constructor(
    private productosService: ProductosService,
    private carrito: CarritoService,
    private auth: AuthService,
    private router: Router
  ) {}

  get productosFiltrados(): Producto[] {
    return this.productosService.buscar(this.busqueda, this.categoriaSeleccionada, this.soloDisponibles);
  }

  limpiarFiltros(): void {
    this.busqueda = '';
    this.categoriaSeleccionada = 'Todos';
    this.soloDisponibles = false;
  }

  agregar(producto: Producto): void {
    if (!this.auth.logueado) {
      this.router.navigate(['/login']);
      return;
    }
    const resultado = this.carrito.agregar(producto);
    this.mensaje = resultado.mensaje;
    this.tipoMensaje = resultado.ok ? 'success' : 'warning';
  }
}
