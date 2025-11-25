import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss']
})
export class OrderComponent {


    constructor(private router: Router, private auth: LoginService){}
    logout() {
    this.auth.logout();
    this.router.navigate(['/shop']);
  }




}
