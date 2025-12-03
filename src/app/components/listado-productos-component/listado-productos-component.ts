import { Component, inject } from '@angular/core';
import { CatalogoService } from '../../services/catalogo-service';
import { HamazoniaStore } from '../../store/HamazoniaStore';
import { IProducto } from '../../interfaces/iproducto';

@Component({
  selector: 'app-listado-productos-component',
  imports: [],
  templateUrl: './listado-productos-component.html',
  styleUrl: './listado-productos-component.css',
})
export class ListadoProductosComponent {
  catalogoService = inject(CatalogoService);
  hamazoniaStore = inject(HamazoniaStore);
  addItem(id: number) {
    console.log(`Producto con id ${id} añadido al carrito.`);
    const item: IProducto | undefined = this.catalogoService.productos().find(p => p.id === id);
    if (item) {
      this.hamazoniaStore.addProducto(item);
    }
  }
}