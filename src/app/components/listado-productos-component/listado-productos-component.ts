import { Component, inject } from '@angular/core';
import { CatalogoService } from '../../services/catalogo-service';
import { IProducto } from '../../interfaces/iproducto';
import { HamazoniaStore } from '../../stores/hamazonia-store';

@Component({
  selector: 'app-listado-productos-component',
  imports: [],
  templateUrl: './listado-productos-component.html',
  styleUrl: './listado-productos-component.css',
})
export class ListadoProductosComponent {
  catalogoService = inject(CatalogoService);
  store = inject(HamazoniaStore);
  addItemToCart(id : number){
    const itemAgregado : IProducto | undefined = this.catalogoService.productos().find((producto)=>producto.id==id);    
    if (itemAgregado){
      this.store.addProducto(itemAgregado);
    }
  }
}
