import { Service } from "@angular/core"

interface Vehiculo {
  id: number,
  marca: string,
  modelo: string,
  año: string,
  potencia: string,
  categoria: string,
  imagen: string
}

@Service()
export class VehiculosServices{

  private readonly vehiculos: Vehiculo[] = [
    {id: 1, marca: "Porsche", modelo: "911" , año: "1965", potencia: "130 cv", categoria: "Deportivo", imagen:"images/porsche-911.jpg"},
    {id: 2, marca: "Jaguar", modelo: "E-Type" , año: "1961", potencia: "265 cv", categoria: "Gran Turismo", imagen:"images/jaguar-e-type.jpg"},
    {id: 3, marca: "Mercedes-Benz", modelo: "190 SL" , año: "1958", potencia: "105 cv", categoria: "Roadster", imagen:"images/mercedes-190-sl.jpg"},
    {id: 4, marca: "Alfa Romeo", modelo: "Spider Duetto" , año: "1966", potencia: "109 cv", categoria: "Roadster", imagen:"images/alfa-romeo-spider.jpg"},
    {id: 5, marca: "BMW", modelo: "2002" , año: "1968", potencia: "100 cv", categoria: "Deportivo", imagen:"images/bmw-2002.jpg"}
  ]

  obtenerTodos(categoria?:string){
    return categoria ? this.vehiculos.filter((v) => v.categoria === categoria) : this.vehiculos;
  }

  obtenerPorId(id:number){
    return this.vehiculos.find((v) => v.id === id)
  }

  obtenerPorAnno(año:string){
    return this.vehiculos.find((v) => v.año === año)
  }




}
