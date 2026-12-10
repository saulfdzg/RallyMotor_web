import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild  } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as L from 'leaflet';

@Component({
  imports: [RouterLink],
  selector: 'app-inicio',
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio implements AfterViewInit, OnDestroy {
  @ViewChild('map') mapContainer!: ElementRef<HTMLDivElement>;

  private map?: L.Map;

  ngAfterViewInit(): void {
    this.inicializarMapa();
  }

  private async inicializarMapa(): Promise<void> {

    // Puntos del recorrido
    const puntos: {
      nombre: string;
      descripcion: string;
      coordenadas: L.LatLngTuple;
    }[] = [
      {
        nombre: 'San Carlos Beach Park',
        descripcion: 'Punto de salida y concentración.',
        coordenadas: [36.6086, -121.8947]
      },
      {
        nombre: 'Ocean View Boulevard',
        descripcion: 'Primera etapa junto a la costa.',
        coordenadas: [36.6217, -121.9150]
      },
      {
        nombre: '17-Mile Drive',
        descripcion: 'Recorrido panorámico por la península.',
        coordenadas: [36.5720, -121.9640]
      },
      {
        nombre: 'Bixby Creek Bridge',
        descripcion: 'Parada fotográfica del rally.',
        coordenadas: [36.3715, -121.9026]
      },
      {
        nombre: 'Cannery Row',
        descripcion: 'Destino final y clausura del evento.',
        coordenadas: [36.6160, -121.8970]
      }
    ];

    // Crear el mapa
    this.map = L.map(this.mapContainer.nativeElement)
      .setView([36.58, -121.93], 11);

    // Añadir el mapa base de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);

    // Obtener las coordenadas de los puntos
    const coordenadas = puntos.map(punto => punto.coordenadas);

    // Dibujar la línea del recorrido
    const coordenadasRuta = puntos
      .map(punto =>
        `${punto.coordenadas[1]},${punto.coordenadas[0]}`
      )
      .join(';');

    try {
      const respuesta = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${coordenadasRuta}?overview=full&geometries=geojson`
      );

      if (!respuesta.ok) {
        throw new Error('No se ha podido calcular la ruta');
      }

      const resultado = await respuesta.json();

      if (resultado.code !== 'Ok' || !resultado.routes.length) {
        throw new Error('No se ha encontrado una ruta');
      }

      // Dibujamos el recorrido siguiendo las carreteras.
      L.geoJSON(resultado.routes[0].geometry, {
        style: {
          color: '#59664A',
          weight: 5,
          opacity: 0.9
        }
      }).addTo(this.map!);

    } catch (error) {
      console.error('Error al calcular la ruta:', error);
    }

    // Añadir los marcadores
    puntos.forEach((punto, index) => {

      L.circleMarker(punto.coordenadas, {
        radius: 8,
        color: '#302B25',
        fillColor: '#BC6944',
        fillOpacity: 1,
        weight: 2
      })
      .addTo(this.map!)
      .bindPopup(`
        <strong>${index + 1}. ${punto.nombre}</strong>
        <br>
        ${punto.descripcion}
      `);

    });

    // Ajustar el mapa para mostrar todos los puntos
    this.map.fitBounds(
      L.latLngBounds(coordenadas),
      { padding: [30, 30] }
    );
  }

  // Liberar el mapa al abandonar el componente
  ngOnDestroy(): void {
    this.map?.remove();
  }
}
