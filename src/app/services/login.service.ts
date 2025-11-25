import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  
 login(email: string, password: string): boolean {
    if (email === 'admin@gmail.com' && password === '123456') {
      localStorage.setItem('admin', 'true');
      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('admin') === 'true';
  }

  logout() {
    localStorage.removeItem('admin');
  }
}
