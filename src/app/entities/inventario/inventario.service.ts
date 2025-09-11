import {BaseService} from '../../utils/service/BaseService';
import {InventarioModel} from './inventario.model';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {SERVER_API_URL} from '../../app.constants';

@Injectable({
  providedIn: 'root'
})
export class InventarioService extends BaseService<InventarioModel> {
  protected override resourceUrl: string = SERVER_API_URL + '/open/inventario';

  constructor(protected override http: HttpClient) {
    super(http);
  }

  findBySucursalId(sucursalId: number): Observable<InventarioModel[]> {
    return this.http.get<InventarioModel[]>(`${this.resourceUrl}/sucursal/${sucursalId}`);
  }

  findBySucursalIdAndProveedorId(sucursalId: number, proveedorId: number): Observable<InventarioModel[]> {
    return this.http.get<InventarioModel[]>(`${this.resourceUrl}/sucursal-proveedor/${sucursalId}/${proveedorId}`);
  }

  findTopSellBySucursalId(sucursalId: number): Observable<InventarioModel[]> {
    return this.http.get<InventarioModel[]>(`${this.resourceUrl}/top-sell-sucursal/${sucursalId}`);
  }

  findByProductoIdAndSucursalId(productoId: number, sucursalId: number): Observable<InventarioModel> {
    return this.http.get<InventarioModel>(`${this.resourceUrl}/producto-sucursal/${productoId}/${sucursalId}`);
  }

  findRecomendedItems(color: string, modelo: string, sucursalId: number): Observable<InventarioModel[]> {
    return this.http.get<InventarioModel[]>(`${this.resourceUrl}/recomended-items/${color}/${modelo}/${sucursalId}`);
  }

  search(term: string, sucursalId: number): Observable<InventarioModel[]> {
    return this.http.get<InventarioModel[]>(`${this.resourceUrl}/search/${term}/${sucursalId}`);
  }

}
