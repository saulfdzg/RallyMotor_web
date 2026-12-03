import { Component, computed, inject, input } from '@angular/core';
import { VehiculosServices } from '../../vehiculosServices';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-detalles',
  styleUrl: './detalles.scss',
  templateUrl: './detalles.html',
})
export class Detalles {
  private servicio = inject(VehiculosServices);
  private router = inject(Router);


  id = input();

  vehiculo = computed(() => this.servicio.obtenerPorId(Number(this.id())));
  

}
