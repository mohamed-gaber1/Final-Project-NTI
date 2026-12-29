import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  authService = inject(AuthService);
  private router = inject(Router);

  searchTerm = signal('');

  login() {
    this.router.navigate(['/auth/login']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  // Header search hands the term to the products page through the query string.
  onSearch(event: Event) {
    event.preventDefault();
    const term = this.searchTerm().trim();
    this.router.navigate(['/products'], { queryParams: term ? { search: term } : {} });
  }
}
