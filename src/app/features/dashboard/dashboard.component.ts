import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink], // Import CommonModule for structural directives if needed
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  // Inject AuthService to access user state and logout function
  authService = inject(AuthService);
  currentUserRole: string = '';

  ngOnInit() {
    // On récupère le rôle au chargement du dashboard
    this.currentUserRole = this.authService.getUserRole();
  }
  // We can access the current user using the Signal we created in AuthService
  currentUser = this.authService.currentUser;

  logout() {
    this.authService.logout();
  }
}
