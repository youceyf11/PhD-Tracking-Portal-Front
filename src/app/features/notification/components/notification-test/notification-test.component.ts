import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationApiService } from '../../services/notification-api.service';

@Component({
  selector: 'app-notification-test',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-2xl mx-auto py-10 px-6">
      <div class="bg-white shadow-lg rounded-lg p-8 border-t-4 border-indigo-600">
        <h2 class="text-2xl font-bold text-gray-800 mb-2">Test du Service de Notification</h2>
        <p class="text-gray-600 mb-6">
          Utilisez ce formulaire pour vérifier que la configuration SMTP (Gmail) et la liaison avec l'API Gateway fonctionnent correctement.
        </p>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email du destinataire</label>
            <input
              type="email"
              formControlName="to"
              class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
              placeholder="exemple@gmail.com"
            >
            <p *ngIf="form.get('to')?.invalid && form.get('to')?.touched" class="text-red-500 text-xs mt-1">
              Un email valide est requis.
            </p>
          </div>

          <!-- Feedback Messages -->
          <div *ngIf="successMessage()" class="p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded">
            ✅ {{ successMessage() }}
          </div>

          <div *ngIf="errorMessage()" class="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
            ❌ {{ errorMessage() }}
          </div>

          <button
            type="submit"
            [disabled]="form.invalid || loading()"
            class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:bg-gray-400"
          >
            <span *ngIf="loading()">Envoi en cours...</span>
            <span *ngIf="!loading()">Envoyer le test</span>
          </button>
        </form>
      </div>

      <!-- Info Box -->
      <div class="mt-8 bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
        <h4 class="font-bold mb-2">Comment ça marche ?</h4>
        <ul class="list-disc pl-5 space-y-1">
          <li>Le frontend appelle l'API Gateway (port 8080).</li>
          <li>La Gateway route vers <code>notification-service</code>.</li>
          <li>Le service utilise <code>JavaMailSender</code> avec vos identifiants Gmail.</li>
          <li>Si vous recevez l'email, cela signifie que toute la chaîne Infrastructure est opérationnelle.</li>
        </ul>
      </div>
    </div>
  `
})
export class NotificationTestComponent {
  private fb = inject(FormBuilder);
  private notificationService = inject(NotificationApiService);

  form = this.fb.group({
    to: ['', [Validators.required, Validators.email]]
  });

  loading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  onSubmit() {
    if (this.form.invalid) return;

    this.loading.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    const email = this.form.value.to!;

    this.notificationService.sendTestEmail(email).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.successMessage.set(`Succès : ${response}`);
        this.form.reset();
      },
      error: (err) => {
        this.loading.set(false);
        console.error(err);
        this.errorMessage.set(
          "Erreur lors de l'envoi. Vérifiez que le microservice tourne et que les identifiants Gmail sont corrects."
        );
      }
    });
  }
}
