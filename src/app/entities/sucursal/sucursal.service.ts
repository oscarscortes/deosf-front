import {Injectable} from '@angular/core';
import {BaseService} from '../../utils/service/BaseService';
import {HttpClient} from '@angular/common/http';
import {SucursalModel} from './sucursal.model';
import {SERVER_API_URL} from '../../app.constants';
import {BehaviorSubject} from 'rxjs';

@Injectable({
  providedIn: "root"
})
export class SucursalService extends BaseService<SucursalModel> {

  protected override resourceUrl = SERVER_API_URL + '/open/sucursal';

  private sucursales: SucursalModel[] = [];

  private sucursalSeleccionadaSubject = new BehaviorSubject<SucursalModel | null>(null);
  sucursalSeleccionada$ = this.sucursalSeleccionadaSubject.asObservable();

  constructor(protected override http: HttpClient) {
    super(http);
    const saved = localStorage.getItem('sucursalSeleccionada');
    if (saved) {
      this.sucursalSeleccionadaSubject.next(JSON.parse(saved));
    }
  }

  setSucursalSeleccionada(sucursal: SucursalModel): void {
    this.sucursalSeleccionadaSubject.next(sucursal);
    localStorage.setItem('sucursalSeleccionada', JSON.stringify(sucursal));
  }

  getSucursalSeleccionada(): SucursalModel | null {
    return this.sucursalSeleccionadaSubject.value;
  }
}
