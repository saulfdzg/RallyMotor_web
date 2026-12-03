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
  imagen: string;
}

@Service()
export class VehiculosServices{

  private readonly _vehiculos = signal([
    {id: 1, marca: "Porsche", modelo: "911" , ano: "1965", potencia: "130", categoria: "Deportivo", cilindrada: 1991, velocidad: 210, traccion: "Trasera", imagen:"images/porsche-911.jpg"},
    {id: 2, marca: "Jaguar", modelo: "E-Type" , ano: "1961", potencia: "265", categoria: "Gran Turismo", cilindrada:3781, velocidad: 240, traccion: "Trasera", imagen:"images/jaguar-e-type.jpg"},
    {id: 3, marca: "Mercedes-Benz", modelo: "190 SL" , ano: "1958", potencia: "105", categoria: "Roadster", cilindrada: 1897, velocidad: 170, traccion: "Trasera", imagen:"images/mercedes-190-sl.jpg"},
    {id: 4, marca: "Alfa Romeo", modelo: "Spider Duetto" , ano: "1966", potencia: "109", categoria: "Roadster", cilindrada: 1570, velocidad: 185, traccion: "Trasera", imagen:"images/alfa-romeo-spider.jpg"},
    {id: 5, marca: "BMW", modelo: "2002" , ano: "1968", potencia: "100", categoria: "Deportivo", cilindrada: 1990, velocidad: 170, traccion: "Trasera", imagen:"images/bmw-2002.jpg"},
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
