import {Component, OnInit} from '@angular/core';
import {InventarioService} from '../../inventario/inventario.service';
import {ActivatedRoute} from '@angular/router';
import {SucursalService} from '../../sucursal/sucursal.service';
import {InventarioModel} from '../../inventario/inventario.model';
import {ProductComponent} from '../../../utils/components/product/product.component';
import {ChunkPipe} from '../../../utils/pipes/chunck';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  imports: [
    ProductComponent,
    ChunkPipe
  ],
  styleUrls: ['./product-details.component.scss']
})
export class ProductDetailsComponent implements OnInit {

  producto?: InventarioModel;
  recomendedItems: InventarioModel[] = [];

  constructor(
    private route: ActivatedRoute,
    private inventarioService: InventarioService,
    private sucursalServicce: SucursalService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      if (productId) {
        this.sucursalServicce.sucursalSeleccionada$.subscribe(seleccion => {
          if (seleccion && seleccion.id) {
            this.inventarioService.findByProductoIdAndSucursalId(productId, seleccion.id).subscribe(producto => {
              this.producto = producto;
              this.findRecomendedItems(this.producto, seleccion.id!);
            });
          }
        });
      }
    });
  }

  findRecomendedItems(producto: InventarioModel, sucursalId: number): void {
    if (producto.producto) {
      this.inventarioService.findRecomendedItems(producto.producto.color!, producto.producto.modelo!, sucursalId).subscribe(producto => this.recomendedItems = producto);
    }
  }

  agregarProductoCarrito(producto: InventarioModel): void {
    console.log('Producto agregado al carrito:', producto);
    // Aquí puedes agregar la lógica para manejar el carrito de compras
  }

  agregarProductoFavoritos(producto: InventarioModel): void {
    console.log('Producto agregado a favoritos:', producto);
    // Aquí puedes agregar la lógica para manejar los productos favoritos
  }
}
