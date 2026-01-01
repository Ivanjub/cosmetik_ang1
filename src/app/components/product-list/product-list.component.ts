import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent, CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: '../product.css'
  
})

export class ProductListComponent implements OnInit{

  products: Product[] = [
    {
      id: 1,
      name: 'Crema Hidratante',
      description: 'Ideal para piel seca',
      price: 12990,
      image: 'assets/images/crema.jpg'
    },
    {
      id: 2,
      name: 'Labial Matte',
      description: 'Larga duración',
      price: 8990,
      image: './assets/images/crema.jpg'
    },
    {
      id: 3,
      name: 'Crema Hidraulica',
      description: 'Ideal para piel seca',
      price: 14990,
      image: 'assets/images/crema.jpg'
    },
   
  ];

  ngOnInit(): void {
    console.log(this.products)
  }

}