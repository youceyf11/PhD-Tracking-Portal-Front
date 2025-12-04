// src/app/features/soutenance/components/jury-proposition/jury-proposition.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SoutenanceService } from '../../services/soutenance.service';
import { JuryPropositionRequest } from '../../models/soutenance.models';

@Component({
  selector: 'app-jury-proposition',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card shadow">
            <div class="card-header bg-primary text-white">
              <h3 class="mb-0">
                <i class="bi bi-people me-2"></i>
                Proposer un Jury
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

              <form [formGroup]="juryForm" (ngSubmit)="onSubmit()">
                <!-- Rapporteurs -->
                <div class="mb-4">
                  <h5 class="text-primary">
                    <i class="bi bi-person-badge me-2"></i>
                    Rapporteurs (minimum 2)
                  </h5>
                  <div formArrayName="rapporteurs">
                    <div *ngFor="let _ of rapporteurs.controls; let i = index" class="mb-2">
                      <div class="input-group">
                        <input
                          type="text"
                          class="form-control"
                          [formControlName]="i"
                          placeholder="Nom complet du rapporteur"
                        />
                        <button
                          *ngIf="rapporteurs.length > 2"
                          type="button"
                          class="btn btn-outline-danger"
                          (click)="removeRapporteur(i)"
                        >
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-primary mt-2"
                    (click)="addRapporteur()"
                  >
                    <i class="bi bi-plus-circle me-2"></i>
                    Ajouter un rapporteur
                  </button>
                </div>

                <!-- Examinateurs -->
                <div class="mb-4">
                  <h5 class="text-primary">
                    <i class="bi bi-person-check me-2"></i>
                    Examinateurs (minimum 2)
                  </h5>
                  <div formArrayName="examinateurs">
                    <div *ngFor="let _ of examinateurs.controls; let i = index" class="mb-2">
                      <div class="input-group">
                        <input
                          type="text"
                          class="form-control"
                          [formControlName]="i"
                          placeholder="Nom complet de l'examinateur"
                        />
                        <button
                          *ngIf="examinateurs.length > 2"
                          type="button"
                          class="btn btn-outline-danger"
                          (click)="removeExaminateur(i)"
                        >
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-primary mt-2"
                    (click)="addExaminateur()"
                  >
                    <i class="bi bi-plus-circle me-2"></i>
                    Ajouter un examinateur
                  </button>
                </div>

                <div class="d-flex justify-content-between">
                  <button type="button" class="btn btn-secondary" [routerLink]="['/soutenance/list']">
                    <i class="bi bi-arrow-left me-2"></i>Annuler
                  </button>
                  <button
                    type="submit"
                    class="btn btn-primary"
                    [disabled]="isSubmitting || juryForm.invalid"
                  >
                    <span *ngIf="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isSubmitting" class="bi bi-send me-2"></i>
                    {{ isSubmitting ? 'Soumission...' : 'Proposer le Jury' }}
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
export class JuryPropositionComponent implements OnInit {
  juryForm: FormGroup;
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
    this.juryForm = this.fb.group({
      rapporteurs: this.fb.array([
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required)
      ]),
      examinateurs: this.fb.array([
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required)
      ])
    });
  }

  ngOnInit(): void {
    this.demandeId = Number(this.route.snapshot.paramMap.get('id'));
  }

  get rapporteurs(): FormArray {
    return this.juryForm.get('rapporteurs') as FormArray;
  }

  get examinateurs(): FormArray {
    return this.juryForm.get('examinateurs') as FormArray;
  }

  addRapporteur(): void {
    this.rapporteurs.push(this.fb.control('', Validators.required));
  }

  removeRapporteur(index: number): void {
    this.rapporteurs.removeAt(index);
  }

  addExaminateur(): void {
    this.examinateurs.push(this.fb.control('', Validators.required));
  }

  removeExaminateur(index: number): void {
    this.examinateurs.removeAt(index);
  }

  onSubmit(): void {
    if (this.juryForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const request: JuryPropositionRequest = {
      rapporteurs: this.rapporteurs.value.filter((r: string) => r.trim()),
      examinateurs: this.examinateurs.value.filter((e: string) => e.trim())
    };

    this.soutenanceService.proposeJury(this.demandeId, request).subscribe({
      next: () => {
        this.successMessage = 'Jury proposé avec succès!';
        this.isSubmitting = false;
        setTimeout(() => {
          this.router.navigate(['/soutenance/list']);
        }, 2000);
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Erreur lors de la proposition du jury';
      }
    });
  }
}
