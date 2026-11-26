import { Routes } from '@angular/router';

export const routes: Routes = [
  {path:'', redirectTo: 'inicio', pathMatch: 'full'},
  {path:'inicio', title: 'Inicio · RallyMotor', loadComponent: () => import('./pages/inicio/inicio').then(m => m.Inicio)},
  {path:'catalogo', title: 'Catalogo · RallyMotor', loadComponent:() => import('./pages/catalogo/catalogo').then(m => m.Catalogo) },
  {path:'itinerario', title: 'Itinerario · RallyMotor', loadComponent:() => import('./pages/itinerario/itinerario').then(m => m.Itinerario) },

];
