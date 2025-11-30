import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Campagne, DossierResponse, DossierSubmission } from '../models/inscription.models';

@Injectable({ providedIn: 'root' })
export class InscriptionService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api';

  getActiveCampaign(): Observable<{ data: Campagne }> {
    return this.http.get<{ data: Campagne }>(`${this.API_URL}/campagnes/current`);
  }

  getAllCampaigns(): Observable<{ data: Campagne[] }> {
    return this.http.get<{ data: Campagne[] }>(`${this.API_URL}/campagnes`);
  }

  createCampaign(campaign: any): Observable<any> {
    return this.http.post(`${this.API_URL}/campagnes`, campaign);
  }

  closeCampaign(id: number, campaignData: any): Observable<any> {
    const updated = { ...campaignData, active: false };
    return this.http.put(`${this.API_URL}/campagnes/${id}`, updated);
  }

  submitDossier(data: DossierSubmission, files: Map<string, File>): Observable<any> {
    const formData = new FormData();
    formData.append('dossier', new Blob([JSON.stringify(data)], { type: 'application/json' }));

    const keyMapping: { [key: string]: string } = {
      'DIPLOME': 'diplome', 'CV': 'cv',
      'LETTRE_MOTIVATION': 'lettreMotivation',
      'ATTESTATION': 'attestation', 'AUTRE': 'autre'
    };

    files.forEach((file, key) => {
      const backendKey = keyMapping[key] || key.toLowerCase();
      formData.append(backendKey, file);
    });

    return this.http.post(`${this.API_URL}/dossiers`, formData);
  }

  getMyDossiers(): Observable<{ data: DossierResponse[] }> {
    return this.http.get<{ data: DossierResponse[] }>(`${this.API_URL}/dossiers/my-dossiers`);
  }

  getAllDossiers(): Observable<{ data: DossierResponse[] }> {
    return this.http.get<{ data: DossierResponse[] }>(`${this.API_URL}/dossiers/admin/all`);
  }

  validateByDirecteur(dossierId: number, approuve: boolean, commentaire: string): Observable<any> {
    return this.http.post(`${this.API_URL}/validations/directeur`, { dossierId, approuve, commentaire });
  }

  validateByAdmin(dossierId: number, approuve: boolean, commentaire: string): Observable<any> {
    return this.http.post(`${this.API_URL}/validations/admin`, { dossierId, approuve, commentaire });
  }
}
