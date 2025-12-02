import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationApiService {
  private http = inject(HttpClient);
  // L'URL passe par l'API Gateway (8080) qui route vers notification-service
  private readonly API_URL = 'http://localhost:8080/api/notifications';

  /**
   * Envoie un email de test pour vérifier la configuration SMTP
   */
  sendTestEmail(toEmail: string): Observable<string> {
    // L'endpoint attend un paramètre de requête '?to=...'
    return this.http.post(`${this.API_URL}/test`, null, {
      params: { to: toEmail },
      responseType: 'text' // Le backend renvoie une String simple, pas du JSON
    });
  }
}
