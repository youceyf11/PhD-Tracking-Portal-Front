import {Component, OnInit, inject, signal, WritableSignal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { InscriptionService } from '../../services/inscription.service';
import { DossierResponse } from '../../models/inscription.models';

@Component({
  selector: 'app-dossier-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-7xl mx-auto py-8 px-4">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Tous les Dossiers</h2>

      <div class="bg-white shadow overflow-hidden rounded-lg">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctorant</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sujet</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Directeur</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr *ngFor="let d of dossiers()">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ d.doctorantNom }}</div>
                <div class="text-sm text-gray-500">{{ d.doctorantEmail }}</div>
              </td>
              <td class="px-6 py-4 text-sm text-gray-500 truncate max-w-xs" title="{{ d.sujetThese }}">
                {{ d.sujetThese }}
              </td>
              <td class="px-6 py-4 text-sm text-gray-500">
                {{ d.directeurNom }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                      [ngClass]="{
                        'bg-yellow-100 text-yellow-800': d.statut.includes('ATTENTE'),
                        'bg-green-100 text-green-800': d.statut === 'VALIDE',
                        'bg-red-100 text-red-800': d.statut === 'REJETE'
                      }">
                  {{ d.statutDescription }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ d.dateSubmission | date:'shortDate' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class DossierListComponent implements OnInit {
  private service = inject(InscriptionService);
  dossiers: WritableSignal<DossierResponse[]> = signal<DossierResponse[]>([]);


  ngOnInit() {
    this.service.getAllDossiers().subscribe({
      next: (res) => this.dossiers.set(res.data),
      error: (e) => console.error(e)
    });
  }
}
