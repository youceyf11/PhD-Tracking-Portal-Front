import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SoutenanceService } from '../../services/soutenance.service';
import { PlanificationRequest } from '../../models/soutenance.models';

@Component({
  selector: 'app-planification',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <div class="card shadow">
            <div class="card-header bg-success text-white">
              <h3 class="mb-0">
                <i class="bi bi-calendar-plus me-2"></i>
                Planifier une Soutenance
              </h3>
              <small>Demande #{{ demandeId }}</small>
            </div>
            <div class="card-body">
              <div *ngIf="successMessage" class="alert alert-success">
                <i class="bi bi-check-circle me-2"></i>{{ successMessage }}
              </div>
              <div *ngIf="errorMessage" class="alert alert-danger">
                <i class="bi bi-exclamation-triangle me-2"></i>{{ errorMessage }}
              </div>

              <form [formGroup]="planificationForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label for="dateSoutenance" class="form-label">
                    Date de Soutenance <span class="text-danger">*</span>
                  </label>
                  <input
                    type="date"
                    id="dateSoutenance"
                    class="form-control"
                    formControlName="dateSoutenance"
                    [class.is-invalid]="f['dateSoutenance'].invalid && f['dateSoutenance'].touched"
                  />
                  <div class="invalid-feedback">
                    La date de soutenance est requise
                  </div>
                </div>

                <div class="mb-3">
                  <label for="heureSoutenance" class="form-label">
                    Heure de Soutenance <span class="text-danger">*</span>
                  </label>
                  <input
                    type="time"
                    id="heureSoutenance"
                    class="form-control"
                    formControlName="heureSoutenance"
                    [class.is-invalid]="f['heureSoutenance'].invalid && f['heureSoutenance'].touched"
                  />
                  <div class="invalid-feedback">
                    L'heure de soutenance est requise
                  </div>
                </div>

                <div class="mb-3">
                  <label for="lieuSoutenance" class="form-label">
                    Lieu de Soutenance <span class="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="lieuSoutenance"
                    class="form-control"
                    formControlName="lieuSoutenance"
                    placeholder="Ex: Amphithéâtre A, Bâtiment Principal"
                    [class.is-invalid]="f['lieuSoutenance'].invalid && f['lieuSoutenance'].touched"
                  />
                  <div class="invalid-feedback">
                    Le lieu de soutenance est requis
                  </div>
                </div>

                <div class="d-flex justify-content-between mt-4">
                  <button type="button" class="btn btn-secondary" [routerLink]="['/soutenance/list']">
                    <i class="bi bi-arrow-left me-2"></i>Annuler
                  </button>
                  <button
                    type="submit"
                    class="btn btn-success"
                    [disabled]="isSubmitting || planificationForm.invalid"
                  >
                    <span *ngIf="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isSubmitting" class="bi bi-calendar-check me-2"></i>
                    {{ isSubmitting ? 'Planification...' : 'Planifier' }}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PlanificationComponent implements OnInit {
  planificationForm: FormGroup;
  demandeId!: number;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private soutenanceService: SoutenanceService
  ) {
    this.planificationForm = this.fb.group({
      dateSoutenance: ['', Validators.required],
      heureSoutenance: ['', Validators.required],
      lieuSoutenance: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.demandeId = Number(this.route.snapshot.paramMap.get('id'));

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    this.planificationForm.patchValue({
      dateSoutenance: today
    });
  }

  get f() {
    return this.planificationForm.controls;
  }

  onSubmit(): void {
    if (this.planificationForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const request: PlanificationRequest = this.planificationForm.value;

    this.soutenanceService.planifierSoutenance(this.demandeId, request).subscribe({
      next: () => {
        this.successMessage = 'Soutenance planifiée avec succès!';
        this.isSubmitting = false;
        setTimeout(() => {
          this.router.navigate(['/soutenance/list']);
        }, 2000);
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Erreur lors de la planification';
      }
    });
  }
}
