import { Component, OnInit } from '@angular/core';
import { FirestoreService, Table } from '../services/firestore';
import {NgOptimizedImage} from '@angular/common';
import { Cart } from '../services/cart';



@Component({
  selector: 'app-product-page',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css'
})


export class ProductPage implements OnInit {

  Tabels: Table[] = [];
  ProTitle?: string;
  ProPrice?: number;
  ProDescription?: string;
  ProImage?: string;





  constructor(private firestoreService: FirestoreService, private cart: Cart) {}

  ngOnInit(): void {
    this.firestoreService.getTabels().subscribe(data => {
      this.Tabels = data;
      console.log(this.Tabels);

      this.ProTitle = this.Tabels[0].title;
      this.ProPrice = this.Tabels[0].price;
      this.ProDescription = this.Tabels[0].description;
      this.ProImage = this.Tabels[0].imageUrl;
    })
  }

  addToCart() {
    console.log('added to cart');
    const cart: number = parseInt(window.localStorage.getItem('cart') || '0') + 1;
    window.localStorage.setItem('cart', cart.toString());
    this.cart.itemsInCart = cart.toString();
  }

}
