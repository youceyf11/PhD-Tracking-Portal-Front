import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InscriptionService } from '../../services/inscription.service';
import { DossierResponse, StatutDossier } from '../../models/inscription.models';

@Component({
  selector: 'app-my-dossiers',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-6xl mx-auto py-8 px-4">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Mes Dossiers d'Inscription</h2>

      <div *ngIf="loading()" class="text-center">Chargement...</div>

      <div *ngIf="!loading() && dossiers().length === 0" class="bg-gray-100 p-4 rounded text-center">
        Vous n'avez aucun dossier.
      </div>

      <div class="grid gap-6">
        <div *ngFor="let dossier of dossiers()" class="bg-white shadow rounded-lg p-6 border-l-4"
             [ngClass]="{
               'border-yellow-500': dossier.statut === Statut.EN_ATTENTE_DIRECTEUR || dossier.statut === Statut.EN_ATTENTE_ADMIN,
               'border-green-500': dossier.statut === Statut.VALIDE,
               'border-red-500': dossier.statut === Statut.REJETE
             }">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="text-xl font-semibold text-primary">{{ dossier.sujetThese }}</h3>
              <p class="text-gray-600">Campagne : {{ dossier.campagneNom }}</p>
              <p class="text-sm text-gray-500">Soumis le : {{ dossier.dateSubmission | date:'medium' }}</p>
            </div>
            <span class="px-3 py-1 rounded-full text-sm font-semibold"
                  [ngClass]="{
                    'bg-yellow-100 text-yellow-800': dossier.statut === Statut.EN_ATTENTE_DIRECTEUR || dossier.statut === Statut.EN_ATTENTE_ADMIN,
                    'bg-green-100 text-green-800': dossier.statut === Statut.VALIDE,
                    'bg-red-100 text-red-800': dossier.statut === Statut.REJETE
                  }">
              {{ dossier.statutDescription }}
            </span>
          </div>

          <div *ngIf="dossier.statut === Statut.VALIDE" class="mt-4 p-3 bg-green-50 text-green-700 rounded">
            ✅ Inscription validée. Vous avez reçu votre attestation par email.
          </div>
        </div>
      </div>
    </div>
  `
})
export class MyDossiersComponent implements OnInit {
  private inscriptionService = inject(InscriptionService);

  Statut = StatutDossier; // Expose Enum
  dossiers = signal<DossierResponse[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.inscriptionService.getMyDossiers().subscribe({
      next: (res) => {
        this.dossiers.set(res.data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
