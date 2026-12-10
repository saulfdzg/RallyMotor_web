import { Service, signal } from "@angular/core"

interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  ano: string;
  potencia: string;
  categoria: string;
  cilindrada: number;
  velocidad: number;
  traccion: string;
  historia: string;
  imagen: string;
}

@Service()
export class VehiculosServices{

  private readonly _vehiculos = signal([
    {id: 1, marca: "Porsche", modelo: "911" , ano: "1965", potencia: "130", categoria: "Deportivo", cilindrada: 1991, velocidad: 210, traccion: "Trasera", historia:"El Porsche 911 fue presentado en 1963 y comenzó su comercialización en 1964. Inicialmente conocido como Porsche 901, adoptó el nombre 911 por un conflicto de denominación. Su motor bóxer de seis cilindros y su configuración de motor trasero lo convirtieron en uno de los deportivos más reconocidos de la historia.",imagen:"images/porsche-911.jpg"},
    {id: 2, marca: "Jaguar", modelo: "E-Type" , ano: "1961", potencia: "265", categoria: "Gran Turismo", cilindrada:3781, velocidad: 240, traccion: "Trasera", historia:"El Jaguar E-Type fue presentado en 1961 y destacó por combinar un diseño aerodinámico con grandes prestaciones. Su motor de seis cilindros procedía de la tradición deportiva de Jaguar y su estética se convirtió en una referencia del automóvil clásico.",imagen:"images/jaguar-e-type.jpg"},
    {id: 3, marca: "Mercedes-Benz", modelo: "190 SL" , ano: "1958", potencia: "105", categoria: "Roadster", cilindrada: 1897, velocidad: 170, traccion: "Trasera", historia:"El Mercedes-Benz 190 SL apareció en 1955 como un descapotable deportivo más accesible que el exclusivo 300 SL. Su diseño elegante, su comodidad y su carácter deportivo lo convirtieron en uno de los modelos clásicos más apreciados de Mercedes-Benz.",imagen:"images/mercedes-190-sl.jpg"},
    {id: 4, marca: "Alfa Romeo", modelo: "Spider Duetto" , ano: "1966", potencia: "109", categoria: "Roadster", cilindrada: 1570, velocidad: 185, traccion: "Trasera",historia:"El Alfa Romeo Spider fue presentado en 1966 y diseñado por Pininfarina. Su primera generación, conocida como Duetto, destacó por sus líneas redondeadas, su ligereza y su motor de cuatro cilindros. Se convirtió en uno de los descapotables italianos más representativos de su época." ,imagen:"images/alfa-romeo-spider.jpg"},
    {id: 5, marca: "BMW", modelo: "2002" , ano: "1968", potencia: "100", categoria: "Deportivo", cilindrada: 1990, velocidad: 170, traccion: "Trasera", historia:"El BMW 2002 perteneció a la familia BMW Serie 02 y apareció en 1968. Combinaba una carrocería compacta de dos puertas con un motor de dos litros y un comportamiento deportivo. Su éxito contribuyó a consolidar la imagen de BMW como fabricante de automóviles dinámicos.",imagen:"images/bmw-2002.jpg"},
  ]); 

  readonly vehiculos = this._vehiculos.asReadonly();

  obtenerTodos(categoria?:string): Vehiculo[]{
    const lista = this._vehiculos();
    return categoria ? lista.filter((v) => v.categoria === categoria) : lista;
  }

  obtenerPorId(id:number) :Vehiculo | undefined{
    const lista = this._vehiculos();
    return lista.find((v) => v.id === id);
  }

  // obtenerPorAnno(ano:string){
  //   return this.vehiculos.find((v) => v.ano === ano)
  // }




}
