import { Component, Input } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: '../product.css'
})
export class ProductCardComponent {
  @Input() product!: Product;
  
}