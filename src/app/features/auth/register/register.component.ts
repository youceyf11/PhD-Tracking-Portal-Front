import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { Role } from '../models/auth.models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8 p-8 bg-white shadow-lg rounded-lg">
        <div class="text-center">
          <h2 class="text-3xl font-bold text-primary">Créer un compte</h2>
        </div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="mt-8 space-y-6">

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Prénom</label>
              <input type="text" formControlName="prenom" class="input-field">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Nom</label>
              <input type="text" formControlName="nom" class="input-field">
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" formControlName="email" class="input-field">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Mot de passe</label>
            <input type="password" formControlName="password" class="input-field">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Rôle</label>
            <select formControlName="role" class="input-field">
              <option [value]="Role.DOCTORANT">Doctorant</option>
              <option [value]="Role.DIRECTEUR">Directeur</option>
              <option [value]="Role.ADMIN">Administrateur</option>
            </select>
          </div>

          <div *ngIf="errorMessage" class="text-red-500 text-sm text-center">
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            [disabled]="registerForm.invalid || isLoading"
            class="w-full btn-primary"
          >
            {{ isLoading ? 'Création...' : "S'inscrire" }}
          </button>
        </form>

        <div class="text-center mt-4">
          <a routerLink="/login" class="text-sm text-primary hover:text-blue-800">
            Déjà un compte ? Connectez-vous
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .input-field {
      @apply mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary;
    }
    .btn-primary {
      @apply flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-800 focus:outline-none disabled:bg-gray-400;
    }
  `]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  Role = Role; // Expose enum to template

  registerForm = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    role: [Role.DOCTORANT, Validators.required]
  });

  isLoading = false;
  errorMessage = '';

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      this.authService.register(this.registerForm.value as any).subscribe({
        next: () => {
          this.router.navigate(['/login']);
          alert('Compte créé avec succès ! Connectez-vous.');
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = "Erreur lors de l'inscription";
          console.error(err);
        }
      });
    }
  }
}
