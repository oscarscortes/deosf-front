import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {createRequestOption} from '../../shared/util/request-util';

export abstract class BaseService<X> {

  protected abstract resourceUrl: string;

  constructor(
    protected http: HttpClient,
  ) {}

  create(entity: X): Observable<X> {
    return this.http.post<X>(this.resourceUrl, entity);
  }

  update(entity: X): Observable<X> {
    return this.http.put<X>(this.resourceUrl, entity);
  }

  find(id: any): Observable<X> {
    return this.http.get<X>(`${this.resourceUrl}/${id}`);
  }

  query(req?: any): Observable<X[]> {
    const options = createRequestOption(req);
    return this.http.get<X[]>(this.resourceUrl, {params: options});
  }

  queryActives(req?: any): Observable<X[]> {
    return this.http.get<X[]>(this.resourceUrl + "/active");
  }

  delete(id: any): Observable<any> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`);
  }

}
