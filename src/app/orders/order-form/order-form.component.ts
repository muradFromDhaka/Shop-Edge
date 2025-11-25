import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.scss'],
})
export class OrderFormComponent implements OnInit {
  orderForm!: FormGroup;
  id: string | null = null;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private acRouter: ActivatedRoute,
    private service: OrderService
  ) {}

  ngOnInit(): void {
    this.form();
  }

  form() {
    this.orderForm = this.fb.group({
      product: ['', [Validators.required]],
      userId: [null, [Validators.required]],
      productId: [null, [Validators.required]],
      quantity: [null, [Validators.required]],
      totalPrice: [null, [Validators.required]],
      orderDate: ['', [Validators.required]],
      status: ['', [Validators.required]],
    });

    this.id = this.acRouter.snapshot.paramMap.get('id');
    if (this.id) {
      this.service.getOrderById(parseInt(this.id)).subscribe((value) => {
        this.orderForm.patchValue(value);
      });
    }
  }

  onSubmit() {
    if (this.orderForm.valid) {
      const oldOrder = this.orderForm.value;
      if (this.id) {
        this.service.updateOrder(parseInt(this.id), oldOrder).subscribe();
        alert('Order updated successfully.');
      } else {
        this.service.addOrder(oldOrder).subscribe();
        alert('Order added successfully.');
      }
      this.orderForm.reset();
      this.router.navigate(['/order/orderList'])
    } else {
      this.orderForm.markAllAsTouched();
    }
  }
}
