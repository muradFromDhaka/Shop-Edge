import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;
  id!: string | null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private acRouter: ActivatedRoute,
    private service: ProductService
  ) { }

  ngOnInit(): void {

    this.form();

  }

  form() {
    this.productForm = this.fb.group({
      ProductSku: ['', [Validators.required]],
      ProductName: ['', [Validators.required]],
      ProductPrice: ['', [Validators.required]],
      ProductShortName: ['', [Validators.required]],
      ProductDescription: ['', [Validators.required]],
      CreatedDate: ['', [Validators.required]],
      DeliveryTimeSpan: ['', [Validators.required]],
      CategoryId: [null, [Validators.required]],
      ProductImageUrl: ['', [Validators.required]],
      UserId: [null, [Validators.required]],
    })


    this.id = this.acRouter.snapshot.paramMap.get('id');
     if (this.id) {
      this.service.getById(this.id).subscribe((product) => {
        this.productForm.patchValue(product); // ← FIX: correctly load data into form
      });
    }
  }


  onSubmit() {
    if (this.productForm.valid) {
      if (this.id) {
        this.productForm.value.id = this.id
        const oldProduct = this.productForm.value;
        this.service.updateProduct(this.id, oldProduct).subscribe();
        alert('product updated successfully...')
      } else {
        this.service.addProduct(this.productForm.value).subscribe();
        alert('product added successfully')
      }
      this.productForm.reset();
      this.router.navigate(['layout/list']);
    } else {
      this.productForm.markAllAsTouched();
    }
  }
}


