import { Component, inject } from '@angular/core';
import { HamazoniaStore } from '../../stores/hamazonia-store';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-cart-component',
  imports: [JsonPipe],
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.css',
})
export class CartComponent {
  store = inject(HamazoniaStore);
}
