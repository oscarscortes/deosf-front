import {SucursalModel} from '../sucursal/sucursal.model';
import {ProductoModel} from '../producto/producto.model';

export class InventarioModel {
  constructor(
    public id?: number,
    public stock?: number,
    public estatus?: number,
    public precio?: number,
    public precioVenta?: number,
    public sucursal?: SucursalModel,
    public producto?: ProductoModel
  ) {
  }
}
