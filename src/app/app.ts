import {Component, OnInit, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cart } from './services/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  constructor(private cart: Cart) {}

  protected readonly title = signal('Hificonsult');
  itemsInCartDisplay?: string;

  ngOnInit(): void {
    this.itemsInCartDisplay = window.localStorage.getItem('cart') || '';
    this.itemsInCartDisplay = this.cart.itemsInCart;
  }

}
