import { Routes } from '@angular/router'; 
import { provideRouter } from '@angular/router'; 
 
export const routes: Routes = [ 
  { 
    path: '', 
    redirectTo: 'inicio', 
    pathMatch: 'full', 
  }, 
  { 
    path: 'inicio', 
    loadComponent: () => import('./pages/inicio/inicio.page').then(m => m.InicioPage)
  }, 
  { 
    path: 'contacto', 
    loadComponent: () => import('./pages/contacto/contacto.page').then(m => m.ContactoPage)
  },   
];
 
export const appRouter = provideRouter(routes);  