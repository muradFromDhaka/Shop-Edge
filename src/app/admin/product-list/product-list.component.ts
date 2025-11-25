import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/models/model';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  products!: Product[];
  constructor(private service: ProductService) { }

  ngOnInit(): void {
    this.loadProductList();
  }

  loadProductList() {
    this.service.getAll().subscribe((value) => (this.products = value));
  }

  deleteProduct(id: any) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.service.delete(id).subscribe(() => this.loadProductList())
    }
  }
}
