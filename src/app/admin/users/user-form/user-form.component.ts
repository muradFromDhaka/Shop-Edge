import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  userForm!: FormGroup;
  id!: string | null;

  constructor(
    private fb: FormBuilder,
    private service: UserService,
    private router: Router,
    private acRouter: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form();
  }

  form() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required]],
      roll: ['', [Validators.required]],
      image: ['', [Validators.required]],
    });

    this.id = this.acRouter.snapshot.paramMap.get('id');
    if (this.id) {
      this.service.getUserById(parseInt(this.id)).subscribe((value) => {
        this.userForm.patchValue(value);
      });
    }
  }

  Onsubmit() {
    if (this.userForm.valid) {
      // this.userForm.value.id = this.id;
      const oldProducts = this.userForm.value;
      if (this.id) {
        this.service.updateUser(parseInt(this.id), oldProducts).subscribe();
        alert('User updated successfully.');
      } else {
        this.service.addUser(oldProducts).subscribe();
      }
      this.userForm.reset();
      this.router.navigate(['/user/userList']);
    } else {
      this.userForm.markAllAsTouched();
    }
  }
}
