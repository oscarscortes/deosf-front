import {Component, OnInit} from '@angular/core';
import {SucursalService} from '../../entities/sucursal/sucursal.service';
import {InventarioService} from '../../entities/inventario/inventario.service';
import {InventarioModel} from '../../entities/inventario/inventario.model';
import {ProveedorService} from '../../entities/proveedor/proveedor.service';
import {ProveedorModel} from '../../entities/proveedor/proveedor.model';
import {NgClass} from '@angular/common';
import {SucursalModel} from '../../entities/sucursal/sucursal.model';
import {RouterLink} from '@angular/router';
import {ProductComponent} from '../../utils/components/product/product.component';

@Component({
  selector: 'jhi-index',
  templateUrl: './index.component.html',
  imports: [
    NgClass,
    RouterLink,
    ProductComponent,
  ],
  styleUrls: ['index.component.scss']
})
export class IndexComponent implements OnInit {

  productos: InventarioModel[] = [];
  proveedores: ProveedorModel[] = [];
  proveedorSeleccionado: ProveedorModel | null = null;
  productosProveedor: InventarioModel[] = [];
  sucursalSeleccionada?: SucursalModel;

  loading = false;
  placeholders = Array.from({length: 6}, (_, i) => i + 1);

  constructor(
    private sucursalService: SucursalService,
    private inventarioService: InventarioService,
    private proveedorService: ProveedorService
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.sucursalService.sucursalSeleccionada$.subscribe(seleccion => {
      if (seleccion && seleccion.id) {
        this.sucursalSeleccionada = seleccion;
        this.inventarioService.findTopSellBySucursalId(seleccion.id).subscribe(inventario => {
          this.productos = inventario;
          this.loading = false;
        }, () => this.loading = false);
        this.filtrarProductosPorProveedor();
      }
    });
    this.proveedorService.query().subscribe(proveedores => {
      this.proveedores = proveedores;
    });
  }

  agregarProductoCarrito(producto: InventarioModel): void {
    console.log('Producto agregado al carrito:', producto);
    // Aquí puedes agregar la lógica para manejar el carrito de compras
  }

  agregarProductoFavoritos(producto: InventarioModel): void {
    console.log('Producto agregado a favoritos:', producto);
    // Aquí puedes agregar la lógica para manejar los productos favoritos
  }

  cambiarProveedorSeleccionado(proveedor: ProveedorModel): void {
    this.proveedorSeleccionado = proveedor;
    this.filtrarProductosPorProveedor();
  }

  filtrarProductosPorProveedor(): void {
    if (this.proveedorSeleccionado && this.sucursalSeleccionada) {
      this.inventarioService.findBySucursalIdAndProveedorId(this.sucursalSeleccionada.id!, this.proveedorSeleccionado.id!).subscribe(data => this.productosProveedor = data);
    } else {
      this.productosProveedor = [];
    }
  }
}
