import { Component, inject } from '@angular/core';
import { CatalogoService } from '../../services/catalogo-service';

@Component({
  selector: 'app-listado-productos-component',
  imports: [],
  templateUrl: './listado-productos-component.html',
  styleUrl: './listado-productos-component.css',
})
export class ListadoProductosComponent {
  catalogoService = inject(CatalogoService);
}
