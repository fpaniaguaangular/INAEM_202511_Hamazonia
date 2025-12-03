import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CabeceraComponent } from "./components/cabecera-component/cabecera-component";
import { ListadoProductosComponent } from "./components/listado-productos-component/listado-productos-component";
import { PieComponent } from "./components/pie-component/pie-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CabeceraComponent, ListadoProductosComponent, PieComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('INAEM_202511_Hamazonia');
}
