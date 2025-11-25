import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems: any[] = [];

  constructor() {
    const saved = localStorage.getItem('cart');
    this.cartItems = saved ? JSON.parse(saved) : [];
  }

  addToCart(product: any) {
    const exists = this.cartItems.find((item) => item.id === product.id);

    if (exists) {
      exists.quantity += 1; // increase quantity
    } else {
      this.cartItems.push({ ...product, quantity: 1 });
    }

    this.saveCart();
  }

  getCart() {
    return this.cartItems;
  }

  removeFromCart(id: number) {
    this.cartItems = this.cartItems.filter((item) => item.id !== id);
    this.saveCart();
  }

  clearCart() {
    this.cartItems = [];
    this.saveCart();
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }
}
