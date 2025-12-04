import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  DemandeSubmissionRequest,
  DemandeResponse,
  JuryPropositionRequest,
  PlanificationRequest,
  ApiResponse
} from '../models/soutenance.models';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SoutenanceService {
  // Ensure your environment.ts has apiUrl: 'http://localhost:8080'
  private apiUrl = `${environment.apiUrl}/api/soutenances`;

  constructor(private http: HttpClient) {}

  // Submit a new soutenance request
  submitDemande(
    request: DemandeSubmissionRequest,
    manuscrit: File,
    documents: File[]
  ): Observable<ApiResponse<DemandeResponse>> {
    const formData = new FormData();

    // Add request as JSON blob
    const requestBlob = new Blob([JSON.stringify(request)], {
      type: 'application/json'
    });
    formData.append('request', requestBlob);

    // Add manuscrit file
    formData.append('manuscrit', manuscrit);

    // Add additional documents
    if (documents && documents.length > 0) {
      documents.forEach(doc => {
        formData.append('documents', doc);
      });
    }

    return this.http.post<ApiResponse<DemandeResponse>>(
      `${this.apiUrl}/submit`,
      formData
    );
  }

  // Get demande status by ID
  getDemandeStatus(demandeId: number): Observable<ApiResponse<DemandeResponse>> {
    return this.http.get<ApiResponse<DemandeResponse>>(
      `${this.apiUrl}/${demandeId}`
    );
  }

  // Get all demandes for the current doctorant
  getMyDemandes(): Observable<ApiResponse<DemandeResponse[]>> {
    return this.http.get<ApiResponse<DemandeResponse[]>>(
      `${this.apiUrl}/my-demandes`
    );
  }

  // Get demandes by doctorant ID (for admin/directeur)
  getDemandesByDoctorant(doctorantId: number): Observable<ApiResponse<DemandeResponse[]>> {
    return this.http.get<ApiResponse<DemandeResponse[]>>(
      `${this.apiUrl}/doctorant/${doctorantId}`
    );
  }

  // Get all demandes (admin/directeur only)
  getAllDemandes(): Observable<ApiResponse<DemandeResponse[]>> {
    return this.http.get<ApiResponse<DemandeResponse[]>>(
      `${this.apiUrl}`
    );
  }

  // Propose jury (directeur only)
  proposeJury(
    demandeId: number,
    request: JuryPropositionRequest
  ): Observable<void> {
    return this.http.post<void>(
      `${this.apiUrl}/${demandeId}/jury`,
      request
    );
  }

  // Upload rapport (directeur only)
  uploadRapport(
    demandeId: number,
    rapport: File,
    favorable: boolean
  ): Observable<void> {
    const formData = new FormData();
    formData.append('rapport', rapport);

    const requestBlob = new Blob([JSON.stringify({ favorable })], {
      type: 'application/json'
    });
    formData.append('request', requestBlob);

    return this.http.post<void>(
      `${this.apiUrl}/${demandeId}/rapport`,
      formData
    );
  }

  // Authorize soutenance (admin only)
  autoriserSoutenance(demandeId: number): Observable<void> {
    return this.http.post<void>(
      `${this.apiUrl}/${demandeId}/autorisation`,
      {}
    );
  }

  // Plan soutenance (admin only)
  planifierSoutenance(
    demandeId: number,
    request: PlanificationRequest
  ): Observable<void> {
    return this.http.post<void>(
      `${this.apiUrl}/${demandeId}/planification`,
      request
    );
  }

  // =========================================================
  // HELPER METHODS (Updated to handle nulls safely)
  // =========================================================

  getStatusLabel(statut: string | null | undefined): string {
    if (!statut) return 'Statut inconnu';

    const labels: { [key: string]: string } = {
      'EN_ATTENTE_PREREQUIS': 'En attente de vérification des prérequis',
      'EN_ATTENTE_JURY': 'En attente de proposition du jury',
      'EN_ATTENTE_RAPPORTS': 'En attente des rapports',
      'AUTORISEE': 'Autorisée',
      'REJETEE': 'Rejetée',
      'PLANIFIEE': 'Planifiée'
    };
    return labels[statut] || statut;
  }

  getStatusColor(statut: string | null | undefined): string {
    if (!statut) return 'secondary';

    const colors: { [key: string]: string } = {
      'EN_ATTENTE_PREREQUIS': 'warning',
      'EN_ATTENTE_JURY': 'info',
      'EN_ATTENTE_RAPPORTS': 'info',
      'AUTORISEE': 'success',
      'REJETEE': 'danger',
      'PLANIFIEE': 'primary'
    };
    return colors[statut] || 'secondary';
  }


  validerPrerequis(demandeId: number): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(
      `${this.apiUrl}/${demandeId}/valider-prerequis`,
      {}
    );
  }
}
