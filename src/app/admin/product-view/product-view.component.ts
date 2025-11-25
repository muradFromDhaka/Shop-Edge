import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/models/model';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-view',
  templateUrl: './product-view.component.html',
  styleUrls: ['./product-view.component.scss']
})
export class ProductViewComponent implements OnInit{
product!: Product | undefined;
id!: string | null;

constructor(
  private acRouter: ActivatedRoute,
  private service: ProductService
){}


  ngOnInit(): void {
    this.id = this.acRouter.snapshot.paramMap.get('id');
    if(this.id){
      this.service.getById(this.id).subscribe(value => {this.product = value})
    }
  }


}
