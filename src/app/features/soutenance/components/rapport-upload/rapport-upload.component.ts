import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SoutenanceService } from '../../services/soutenance.service';

@Component({
  selector: 'app-rapport-upload',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './rapport-upload.component.html'
})
export class RapportUploadComponent {
  demandeId!: number;
  favorable: boolean = true;
  selectedFile: File | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private soutenanceService: SoutenanceService
  ) {
    // Récupérer l'ID depuis l'URL
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.demandeId = +id;
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    if (!this.selectedFile) {
      alert('Veuillez sélectionner un fichier PDF.');
      return;
    }

    this.isLoading = true;
    this.soutenanceService.uploadRapport(this.demandeId, this.selectedFile, this.favorable)
      .subscribe({
        next: () => {
          alert('Rapport déposé avec succès !');
          this.router.navigate(['/soutenance/list']);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = "Erreur lors de l'envoi du rapport.";
          this.isLoading = false;
        }
      });
  }
}
