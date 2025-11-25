import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { count } from 'rxjs';
import { Product } from 'src/app/models/model';
import { CartService } from 'src/app/services/cart.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
})
export class LandingComponent {
  product: Product[] = [];
  cart: any[] = [];
  totalAmount: number = 0;
  
  constructor(
    private service: ProductService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    this.service.getAll().subscribe((products) => {
      this.product = products;
    });

    this.cart = this.cartService.getCart();
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    this.cart = this.cartService.getCart();
    this.calculateTotal();
    alert(product.ProductName + ' added to cart!');
  }

  calculateTotal() {
    this.totalAmount = this.cart.reduce((sum, item) => {
      return sum + item.ProductPrice * item.quantity;
    }, 0);
  }

  remove(id: any) {
    if (confirm('Are you sure you want to remove this item?')) {
      this.cartService.removeFromCart(id);
      this.cart = this.cartService.getCart();
      this.calculateTotal();
    }
  }

}
