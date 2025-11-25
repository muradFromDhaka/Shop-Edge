import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/models/model';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent {
  product!: Product;
  id!: string | null;
 

  constructor(
    private acRouter: ActivatedRoute,
    private service: ProductService
  ) {}

  ngOnInit(): void {
    
    const paramId = this.acRouter.snapshot.paramMap.get('id');
    if (paramId) {
      this.id = paramId;
      this.service.getById(this.id).subscribe((value) => (this.product = value));
    }
  }
}
