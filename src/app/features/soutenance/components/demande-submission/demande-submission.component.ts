import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SoutenanceService } from '../../services/soutenance.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-demande-submission',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './demande-submission.component.html'
})
export class DemandeSubmissionComponent {
  demandeForm: FormGroup;
  manuscritFile: File | null = null;
  additionalFiles: File[] = [];
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private soutenanceService: SoutenanceService,
    private router: Router
  ) {
    this.demandeForm = this.fb.group({
      nbArticlesQ1Q2: [0, [Validators.required, Validators.min(0)]],
      nbConferences: [0, [Validators.required, Validators.min(0)]],
      heuresFormation: [0, [Validators.required, Validators.min(0)]]
    });
  }

  onManuscritSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.manuscritFile = input.files[0];
    }
  }

  onDocumentsSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.additionalFiles = Array.from(input.files);
    }
  }

  removeDocument(index: number): void {
    this.additionalFiles.splice(index, 1);
  }

  onSubmit(): void {
    if (this.demandeForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs requis';
      return;
    }

    if (!this.manuscritFile) {
      this.errorMessage = 'Veuillez sélectionner le manuscrit';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const request = this.demandeForm.value;

    this.soutenanceService.submitDemande(request, this.manuscritFile, this.additionalFiles)
      .subscribe({
        next: (response) => {
          this.successMessage = 'Demande soumise avec succès!';
          this.isSubmitting = false;
          setTimeout(() => {
            this.router.navigate(['/soutenance/mes-demandes']);
          }, 2000);
        },
        error: (error) => {
          this.isSubmitting = false;
          this.errorMessage = error.error?.message || 'Erreur lors de la soumission de la demande';
        }
      });
  }

  get f() {
    return this.demandeForm.controls;
  }
}
