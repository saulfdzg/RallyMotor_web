import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosServices } from '../../vehiculosServices';

@Component({
  imports: [RouterLink],
  selector: 'app-vehiculos',
  styleUrl: './vehiculos.scss',
  templateUrl: './vehiculos.html',
})
export class Vehiculos {

  private servicio = inject(VehiculosServices);

  categoriaSeleccionada = signal('');
  lista = computed(() => this.servicio.obtenerTodos(this.categoriaSeleccionada() || undefined));
  
}
