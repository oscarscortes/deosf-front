import {Routes} from '@angular/router';
import {ProductDetailsComponent} from './product-details.component';

export const productDetailsRoutes: Routes = [
  {
    path: ':id',
    component: ProductDetailsComponent
  }
]
