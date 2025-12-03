import { Injectable, signal } from '@angular/core';
import { IProducto } from '../interfaces/iproducto';

@Injectable({
  providedIn: 'root',
})
export class CatalogoService {
  productos=signal<IProducto[]>([
    { id: 1, nombre: "Laptop", precio: 1200 },
    { id: 2, nombre: "Mouse inalámbrico", precio: 25 },
    { id: 3, nombre: "Teclado mecánico", precio: 80 },
    { id: 4, nombre: "Monitor 24 pulgadas", precio: 200 },
    { id: 5, nombre: "Auriculares Bluetooth", precio: 60 },
    { id: 6, nombre: "Silla ergonómica", precio: 150 },
    { id: 7, nombre: "Disco SSD 1TB", precio: 100 },
    { id: 8, nombre: "Memoria RAM 16GB", precio: 75 },
    { id: 9, nombre: "Webcam HD", precio: 40 },
    { id: 10, nombre: "Impresora láser", precio: 180 }
  ]);
}
