import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from 'src/app/models/model';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss'],
})
export class OrderListComponent implements OnInit {
  orders!: Order[];
  id!: string | null;

  constructor(private router: Router, private service: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.service.getAllOrder().subscribe((value) => (this.orders = value));
  }

  deleteOrders(id: number) {
    this.service.deleteOrder(id).subscribe(() => this.loadOrders);
  }
}
