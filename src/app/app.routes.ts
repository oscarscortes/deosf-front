import { Routes } from '@angular/router';
import {Login} from './login/login';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: 'sucursal',
    loadChildren: () => import('./entities/sucursal/sucursal.routes').then(m => m.sucursalRoutes),
  }
];
