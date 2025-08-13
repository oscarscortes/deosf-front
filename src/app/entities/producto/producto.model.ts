import {ProveedorModel} from '../proveedor/proveedor.model';

export class ProductoModel {
  constructor(
    public codigo?: number,
    public talla?: string,
    public color?: string,
    public modelo?: string,
    public nombre?: string,
    public url?: string,
    public proveedor?: ProveedorModel
  ) {
  }
}
