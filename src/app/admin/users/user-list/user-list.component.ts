import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/model';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit {
  users!: User[];

  constructor(private service: UserService) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser() {
    this.service.getAllUsers().subscribe((value) => (this.users = value));
  }

  delete(id: number) {
    this.service.deleteUser(id).subscribe(() => this.loadUser());
  }
}
