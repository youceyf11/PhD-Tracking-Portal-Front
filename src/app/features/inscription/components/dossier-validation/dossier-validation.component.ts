import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InscriptionService } from '../../services/inscription.service';
import { AuthService } from '../../../../core/services/auth.service';
import { DossierResponse, StatutDossier } from '../../models/inscription.models';
import { Role } from '../../../../features/auth/models/auth.models';

@Component({
  selector: 'app-dossier-validation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto py-8 px-4">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Validation des Dossiers</h2>

      <div *ngIf="dossiers().length === 0" class="text-center text-gray-500 py-10">
        Aucun dossier en attente de validation.
      </div>

      <div class="grid gap-6">
        <div *ngFor="let dossier of dossiers()" class="bg-white shadow-md rounded-lg p-6">

          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="text-lg font-bold text-primary">{{ dossier.doctorantNom }}</h3>
              <p class="text-sm text-gray-600">{{ dossier.doctorantEmail }}</p>
            </div>
            <div class="text-right">
              <span class="block text-xs font-semibold text-gray-500">Sujet</span>
              <p class="text-gray-800 font-medium">{{ dossier.sujetThese }}</p>
            </div>
          </div>

          <div class="border-t pt-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Commentaire</label>
            <textarea [(ngModel)]="dossier.commentaireTemp" rows="2" class="w-full border rounded p-2 mb-3 text-sm"></textarea>

            <div class="flex justify-end gap-3">
              <button (click)="validate(dossier, false)" class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm">
                Rejeter
              </button>
              <button (click)="validate(dossier, true)" class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm">
                Valider
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  `
})
export class DossierValidationComponent implements OnInit {
  private inscriptionService = inject(InscriptionService);
  private authService = inject(AuthService);
  private http = inject(InscriptionService)['http'];
  private readonly API = 'http://localhost:8080/api';

  dossiers = signal<(DossierResponse & { commentaireTemp?: string })[]>([]);
  userRole = this.authService.currentUser()?.role;

  ngOnInit() {
    this.loadDossiers();
  }

  loadDossiers() {
    const url = this.userRole === Role.DIRECTEUR
      ? `${this.API}/dossiers/directeur/pending`
      : `${this.API}/dossiers/admin/pending`;

    this.http.get<{data: DossierResponse[]}>(url).subscribe(res => {
      this.dossiers.set(res.data);
    });
  }

  validate(dossier: any, approved: boolean) {
    const commentaire = dossier.commentaireTemp || (approved ? 'Validé' : 'Rejeté');
    let request$;

    if (this.userRole === Role.DIRECTEUR) {
      request$ = this.inscriptionService.validateByDirecteur(dossier.id, approved, commentaire);
    } else {
      request$ = this.inscriptionService.validateByAdmin(dossier.id, approved, commentaire);
    }

    request$.subscribe({
      next: () => {
        alert(approved ? 'Dossier validé' : 'Dossier rejeté');
        this.loadDossiers();
      },
      error: (err) => alert('Erreur: ' + err.message)
    });
  }
}
