import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto.model';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './detalle-producto.component.html',
  styleUrl: './detalle-producto.component.css'
})
export class DetalleProductoComponent implements OnInit {
  producto?: Producto;
  relacionados: Producto[] = [];
  mensaje = '';

  constructor(
    private route: ActivatedRoute,
    private productosService: ProductosService,
    private carrito: CarritoService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.producto = this.productosService.obtenerPorId(id);
      this.relacionados = this.producto
        ? this.productosService.obtenerPorCategoria(this.producto.categoria).filter(item => item.id !== id).slice(0, 3)
        : [];
    });
  }

  agregar(): void {
    if (!this.producto) return;
    if (!this.auth.logueado) {
      this.router.navigate(['/login']);
      return;
    }
    const resultado = this.carrito.agregar(this.producto);
    this.mensaje = resultado.mensaje;
  }
}
