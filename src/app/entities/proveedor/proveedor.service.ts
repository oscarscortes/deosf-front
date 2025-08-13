import {BaseService} from '../../utils/service/BaseService';
import {ProveedorModel} from './proveedor.model';
import {HttpClient} from '@angular/common/http';
import {SERVER_API_URL} from '../../app.constants';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProveedorService extends BaseService<ProveedorModel> {
  protected override resourceUrl: string = SERVER_API_URL + '/open/proveedor';

  constructor(protected override http: HttpClient) {
    super(http);
  }


}
