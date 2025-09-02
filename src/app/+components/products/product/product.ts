import { Component, Input } from '@angular/core';
import { product1 } from '../../../+models/product1';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  @Input() product: product1 = {
    picture: '', title: 'Test', detailes: 'Core i7', count: 2, price: 100
  };
}
