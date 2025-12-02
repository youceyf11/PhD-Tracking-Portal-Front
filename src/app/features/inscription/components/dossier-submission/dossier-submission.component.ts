import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InscriptionService } from '../../services/inscription.service';
import { Campagne, TypeDocument } from '../../models/inscription.models';
import { ToastrService } from 'ngx-toastr'; // Ajoutez cette ligne

@Component({
  selector: 'app-dossier-submission',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dossier-submission.component.html'
})
export class DossierSubmissionComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(InscriptionService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  TypeDocument = TypeDocument;
  activeCampaign: Campagne | null = null;
  selectedFiles = new Map<string, File>();
  loading = signal(true);

  // 👇 THESE WERE MISSING
  submitting = false;
  errorMessage = '';

  dossierForm = this.fb.group({
    sujetThese: ['', [Validators.required, Validators.minLength(10)]],
    directeurId: ['', Validators.required],
    collaboration: ['']
  });

  ngOnInit() {
    this.service.getActiveCampaign().subscribe({
      next: (res) => {
        this.activeCampaign = res.data;
        this.loading.set(false);
      },
      error: () => {
        this.activeCampaign = null;
        this.loading.set(false);
      }
    });
  }

  onFileSelect(event: any, key: TypeDocument) {
    if (event.target.files[0]) {
      this.selectedFiles.set(key, event.target.files[0]);
    }
  }

  onSubmit() {
    if (this.dossierForm.valid && this.activeCampaign) {

      // Reset error state
      this.submitting = true;
      this.errorMessage = '';

      const data = {
        campagneId: this.activeCampaign.id,
        sujetThese: this.dossierForm.value.sujetThese!,
        directeurId: Number(this.dossierForm.value.directeurId),
        collaboration: this.dossierForm.value.collaboration || '',
        isReenrollment: false
      };

      this.service.submitDossier(data, this.selectedFiles).subscribe({
        next: () => {
          this.toastr.success('Dossier soumis !', 'Vous recevrez un email de confirmation une fois traité.'); // Remplacez l'alerte
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.submitting = false; // Stop loading spinner
          // Handle backend error message structure safely
          this.errorMessage = err.error?.message || "Erreur lors de la soumission";
        }
      });
    }
  }
}
