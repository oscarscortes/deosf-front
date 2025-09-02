import {Component, Input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {InventarioModel} from '../../../entities/inventario/inventario.model';

@Component({
  selector: 'app-product-card',
  templateUrl: 'product.component.html',
  imports: [
    RouterLink
  ],
  styleUrl: 'product.component.scss',
  standalone: true
})
export class ProductComponent {

  _entity?: InventarioModel;

  @Input('entity')
  set entity(entity: InventarioModel) {
    this._entity = entity;
  }

  get entity(): InventarioModel | undefined {
    return this._entity;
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
