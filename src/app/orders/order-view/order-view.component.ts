import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Order } from 'src/app/models/model';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-view',
  templateUrl: './order-view.component.html',
  styleUrls: ['./order-view.component.scss']
})
export class OrderViewComponent implements OnInit{
orders!: Order;
id!: string | null;

constructor(private service: OrderService, private acRouter: ActivatedRoute){}

ngOnInit(): void {
    this.loadOrder();
  }


loadOrder(){
  this.id = this.acRouter.snapshot.paramMap.get('id');
  if(this.id){
    this.service.getOrderById(parseInt(this.id)).subscribe((value) => this.orders = value)
  }
}

}
