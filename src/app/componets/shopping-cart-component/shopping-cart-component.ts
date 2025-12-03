import { Component, inject } from '@angular/core';
import { HamazoniaStore } from '../../store/HamazoniaStore';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-shopping-cart-component',
  imports: [JsonPipe],
  templateUrl: './shopping-cart-component.html',
  styleUrl: './shopping-cart-component.css',
})
export class ShoppingCartComponent {
  readonly hamazoniaStore = inject(HamazoniaStore);
}
