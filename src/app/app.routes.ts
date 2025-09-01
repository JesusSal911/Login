import { Routes } from '@angular/router';
import { Login } from './login/login';

export const routes: Routes = [
  { path: '', redirectTo: '/Login', pathMatch: 'full' }, // Ruta por defecto
  { path: 'Login', component: Login },
  { path: '**', redirectTo: '/Login' }, // Ruta comodín para páginas no encontradas
];
