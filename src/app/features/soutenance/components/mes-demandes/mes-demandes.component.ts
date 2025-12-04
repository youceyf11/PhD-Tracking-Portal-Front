import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Import ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SoutenanceService } from '../../services/soutenance.service';
import { DemandeResponse } from '../../models/soutenance.models';

@Component({
  selector: 'app-mes-demandes',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mes-demandes.component.html'
})
export class MesDemandesComponent implements OnInit {
  demandes: DemandeResponse[] = [];
  isLoading = true;
  errorMessage = '';

  // 2. Inject ChangeDetectorRef
  constructor(
    private soutenanceService: SoutenanceService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadMyDemandes();
  }

  loadMyDemandes(): void {
    this.isLoading = true;

    this.soutenanceService.getMyDemandes().subscribe({
      next: (response) => {
        console.log('Données reçues:', response);
        this.demandes = response.data || [];
        this.isLoading = false;

        // 3. FORCE UPDATE: Tell Angular to refresh the view immediately
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.errorMessage = "Impossible de récupérer vos demandes.";
        this.isLoading = false;

        // 3. FORCE UPDATE on error too
        this.cd.detectChanges();
      }
    });
  }

  getStatusColor(statut: string | undefined): string {
    return this.soutenanceService.getStatusColor(statut);
  }

  getStatusLabel(statut: string | undefined): string {
    return this.soutenanceService.getStatusLabel(statut);
  }

  formatDate(date: string | Date | undefined | null): string {
    if (!date) return 'N/A';
    // Use simple string conversion to avoid browser locale issues
    return new Date(date).toLocaleDateString('fr-FR');
  }

  formatTime(time: string | undefined | null): string {
    if (!time) return '--:--';
    return time.toString().substring(0, 5);
  }
}
