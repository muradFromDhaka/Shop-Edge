import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent {


    constructor(private router: Router, private auth: LoginService){}
    logout() {
    this.auth.logout();
    this.router.navigate(['/shop']);
  }


}
