import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SoutenanceService } from '../../services/soutenance.service';
import { DemandeResponse, StatutDemande } from '../../models/soutenance.models';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-demandes-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './demandes-list.component.html'
})
export class DemandesListComponent implements OnInit {
  demandes: DemandeResponse[] = [];
  filteredDemandes: DemandeResponse[] = [];
  isLoading = true;
  errorMessage = '';
  filterStatus = '';
  searchTerm = '';
  currentUserRole = '';

  statusOptions = [
    { value: '', label: 'Tous les statuts' },
    { value: 'EN_ATTENTE_PREREQUIS', label: 'En attente prérequis' },
    { value: 'EN_ATTENTE_JURY', label: 'En attente jury' },
    { value: 'EN_ATTENTE_RAPPORTS', label: 'En attente rapports' },
    { value: 'AUTORISEE', label: 'Autorisée' },
    { value: 'REJETEE', label: 'Rejetée' },
    { value: 'PLANIFIEE', label: 'Planifiée' }
  ];

  constructor(
    private soutenanceService: SoutenanceService,
    private authService: AuthService,
    private cd: ChangeDetectorRef // 👈 CRITICAL FIX
  ) {}

  ngOnInit(): void {
    this.currentUserRole = this.authService.getUserRole();
    this.loadDemandes();
  }

  loadDemandes(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.soutenanceService.getAllDemandes().subscribe({
      next: (response) => {
        console.log('Admin List Data:', response);
        this.demandes = response.data || [];
        this.applyFilters();
        this.isLoading = false;
        this.cd.detectChanges(); // 👈 FORCE VIEW UPDATE
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Erreur lors du chargement des demandes';
        this.isLoading = false;
        this.cd.detectChanges(); // 👈 FORCE UPDATE ON ERROR
      }
    });
  }

  applyFilters(): void {
    if (!this.demandes) return;

    this.filteredDemandes = this.demandes.filter(demande => {
      const matchesStatus = !this.filterStatus || demande.statut === this.filterStatus;
      const matchesSearch = !this.searchTerm ||
        (demande.id && demande.id.toString().includes(this.searchTerm)) ||
        (demande.doctorantId && demande.doctorantId.toString().includes(this.searchTerm));

      return matchesStatus && matchesSearch;
    });
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  // --- ACTIONS LOGIC ---

  // 1. ADMIN: Validate Prerequisites
  onValiderPrerequis(demande: DemandeResponse): void {
    if (confirm(`Confirmez-vous la conformité du dossier #${demande.id} ?`)) {
      this.soutenanceService.validerPrerequis(demande.id).subscribe({
        next: () => {
          alert('Dossier validé avec succès !');
          this.loadDemandes();
        },
        error: (err) => {
          alert('Erreur lors de la validation.');
          console.error(err);
        }
      });
    }
  }

  canValidatePrerequis(demande: DemandeResponse): boolean {
    return this.currentUserRole === 'ADMIN' &&
      demande.statut === 'EN_ATTENTE_PREREQUIS';
  }

  // 2. DIRECTOR: Propose Jury
  canProposeJury(demande: DemandeResponse): boolean {
    return this.currentUserRole === 'DIRECTEUR' &&
      demande.statut === 'EN_ATTENTE_JURY';
  }

  // 3. DIRECTOR: Upload Reports
  canUploadRapport(demande: DemandeResponse): boolean {
    return this.currentUserRole === 'DIRECTEUR' &&
      demande.statut === 'EN_ATTENTE_RAPPORTS';
  }

  // 4. ADMIN: Plan
  canPlan(demande: DemandeResponse): boolean {
    return this.currentUserRole === 'ADMIN' &&
      demande.statut === 'AUTORISEE';
  }

  // --- HELPERS ---

  getStatusLabel(statut: string | undefined): string {
    return this.soutenanceService.getStatusLabel(statut);
  }

  getStatusColor(statut: string | undefined): string {
    return this.soutenanceService.getStatusColor(statut);
  }

  formatDate(date: string | Date | undefined | null): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('fr-FR');
  }

  countByStatus(status: string): number {
    if (!this.demandes) return 0;
    return this.demandes.filter(d => d.statut === status).length;
  }
}
