import { Component, effect, inject, Signal, signal, WritableSignal } from '@angular/core';
import { HamazoniaStore } from '../../stores/hamazonia-store';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-cart-component',
  //imports: [JsonPipe],
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.css',
})
export class CartComponent {
  store = inject(HamazoniaStore);
  esNavidad = signal<boolean>(false);
  //esNavidad : WritableSignal<boolean> = signal<boolean>(false); //SIGNAL REESCRIBIBLE
  //esNavidad : Signal<boolean> = signal<boolean>(false); //SIGNAL DE SOLO LECTURA
  constructor() {
    effect(() => {
      this.store.itemsCount();
      if (this.store.itemsCount() > 1) {
        this.esNavidad.update(valor => true);
        setTimeout(() => {
          this.esNavidad.update(valor => false);
        }, 200);
      }
    });
  }

}
