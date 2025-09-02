import { Component } from '@angular/core';
import { product1 } from '../../+models/product1';
import { Product } from "./product/product";
import { Search } from './search/search';

@Component({
  selector: 'app-products',
  imports: [
    Product,
    Search
  ],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products: product1[] = [
    { picture: 'https://panel.adak.shop/assets/img/products/2022/12/05-12.webp', title: 'لپ تاپ مایکروسافت Surface Laptop 5 13-AA', count: 2, detailes: "Core i5", price: 69300000 },
    { picture: 'https://panel.adak.shop/assets/img/products/2022/12/05-12.webp', title: 'لپ تاپ مایکروسافت Surface Laptop 5 13-DA', count: 2, detailes: "Core i7", price: 106200000 },
    { picture: 'https://panel.adak.shop/assets/img/products/9864_1702903742169_NITRO%20V15.webp', title: 'لپ تاپ ایسر Nitro V 15 ANV15-51-76ER-A', count: 1, detailes: "Core i7", price: 75500000 },
    { picture: 'https://panel.adak.shop/assets/img/products/3756_1714031070658_1.webp', title: 'لپ تاپ اچ پی Hp 15-FD0362NIA-A', count: 1, detailes: "Core i5", price: 60100000 },
    { picture: 'https://panel.adak.shop/assets/img/products/3756_1714031070658_1.webp', title: 'لپ تاپ اچ پی Hp 15-FD0362NIA-AA', count: 1, detailes: "Core i5", price: 61700000 },
    { picture: 'https://panel.adak.shop/assets/img/products/9604_1721648833662_1.webp', title: 'لپ تاپ اپل MacBook Air 15 MXD23 LLA', count: 1, detailes: "سری M اپل", price: 122000000 },
    { picture: 'https://panel.adak.shop/assets/img/products/7350_1721648636803_1.webp', title: 'لپ تاپ اپل MacBook Air 15 MXD33 LLA', count: 1, detailes: "سری M اپل", price: 122000000 }

  ];
}
