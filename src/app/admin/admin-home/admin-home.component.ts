import { Component } from '@angular/core';
import { Product } from 'src/app/models/model';
import { OrderService } from 'src/app/services/order.service';
import { ProductService } from 'src/app/services/product.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.scss'],
})
export class AdminHomeComponent {
  users: any[] = [];
  vendors: any[] = [];
  // products: any[] = [];
  products!: Product[] | undefined;
  orders: any[] = [];

  constructor(
    private userService: UserService,
    // private vendorService: VendorService,
    private productService: ProductService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadProducts();
    this.loadOrders();
    // this.loadVendors();
  
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe((res) => (this.users = res));
  }

  loadProducts() {
    this.productService.getAll().subscribe((res) => (this.products = res));
  }

  loadVendors() {
    // this.vendorService.getAllVendors().subscribe((res) => (this.vendors = res));
  }

  loadOrders() {
    this.orderService.getAllOrder().subscribe((res) => (this.orders = res));
  }
}
