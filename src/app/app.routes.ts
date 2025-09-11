import { Routes } from '@angular/router';
import {Login} from './login/login';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./layouts/index/index.routes').then(m => m.indexRoutes),
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'sucursal',
    loadChildren: () => import('./entities/sucursal/sucursal.routes').then(m => m.sucursalRoutes),
  },
  {
    path: 'product-details',
    loadChildren: () => import('./entities/producto/product-details/product-details.routes').then(m => m.productDetailsRoutes),
  },
  {
    path: 'search',
    loadChildren: () => import('./entities/search/search.routes').then(m => m.searchRoutes),
  }
];
