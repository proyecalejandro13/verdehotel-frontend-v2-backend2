import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  constructor(public auth: AuthService, private router: Router) {}

  isLogged(): boolean {
    return this.auth.isLogged();
  }

  isAdmin(): boolean {
    return this.auth.getUserRole() === 'ADMIN';
  }

  isUser(): boolean {
    return this.auth.getUserRole() === 'USER';
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}


