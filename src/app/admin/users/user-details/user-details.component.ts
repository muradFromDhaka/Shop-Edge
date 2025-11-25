import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { User } from 'src/app/models/model';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss'],
})
export class UserDetailsComponent implements OnInit {
  users!: User | undefined;
  id!: string | null;
  constructor(
    private fb: FormBuilder,
    private service: UserService,
    private acRouter: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.details();
  }

  details() {
    this.id = this.acRouter.snapshot.paramMap.get('id');
    if (this.id) {
      this.service
        .getUserById(parseInt(this.id))
        .subscribe((value) => (this.users = value));
    }
  }
}
