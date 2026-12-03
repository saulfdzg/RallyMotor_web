import { Routes } from '@angular/router';
import {Detalles} from './pages/detalles/detalles';

export const routes: Routes = [
  {path:'', redirectTo: 'inicio', pathMatch: 'full'},
  {path:'inicio', title: 'Inicio · RallyMotor', loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio)},
  {path:'vehiculos', title: 'Vehículos · RallyMotor', loadComponent:() => import('./pages/vehiculos/vehiculos').then((m) => m.Vehiculos) },
  {path:'vehiculos/:id', title: 'Detalle Vehiculos · RallyMotor', component: Detalles},
  {path:'itinerario', title: 'Itinerario · RallyMotor', loadComponent:() => import('./pages/itinerario/itinerario').then((m) => m.Itinerario) }

];
