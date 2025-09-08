import { Component, OnInit } from '@angular/core';
import { FirestoreService, Table } from '../services/firestore';



@Component({
  selector: 'app-product-page',
  imports: [],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css'
})


export class ProductPage implements OnInit {

  Tabels: Table[] = [];




  constructor(private firestoreService: FirestoreService) {}

  ngOnInit(): void {
    this.firestoreService.getTabels().subscribe(data => {
      this.Tabels = data;
      console.log(this.Tabels);
    })

    console.log(this.Tabels);


  }

}
