import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InscriptionService } from '../../services/inscription.service';
import { Campagne } from '../../models/inscription.models';

@Component({
  selector: 'app-campaign-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './campaign-list.component.html',
  //styleUrl: './campaign-list.component.scss' // Optionnel si vous n'avez pas de SCSS
})
export class CampaignListComponent implements OnInit {
  // Services injectés
  private service = inject(InscriptionService);
  private fb = inject(FormBuilder);


  // 1. Signal pour la liste (utilisé comme campaigns() dans le HTML)
  campaigns = signal<Campagne[]>([]);

  // 2. Variables d'état pour l'affichage
  showForm = false;
  loading = false;

  // 3. Le Formulaire Reactif
  form = this.fb.group({
    nom: ['', Validators.required],
    description: [''],
    dateOuverture: ['', Validators.required],
    dateFermeture: ['', Validators.required],
    active: [true]
  });

  // --- METHODES ---

  ngOnInit() {
    this.loadCampaigns();
  }

  // Méthode pour afficher/masquer le formulaire
  toggleForm() {
    this.showForm = !this.showForm;
  }

  // Charger les campagnes depuis le backend
  loadCampaigns() {
    this.service.getAllCampaigns().subscribe({
      next: (res) => this.campaigns.set(res.data),
      error: (e) => console.error("Erreur de chargement:", e)
    });
  }

  // Soumettre le formulaire (Appelé par (ngSubmit))
  onSubmit() {
    if (this.form.invalid) {
      alert("Veuillez remplir correctement tous les champs.");
      return;
    }

    this.loading = true;
    this.service.createCampaign(this.form.value).subscribe({
      next: () => {
        alert("Campagne créée !");
        this.loadCampaigns();
        this.showForm = false;
        this.form.reset({ active: true });
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        alert('Erreur: ' + (err.error?.message || "Erreur inconnue"));
        this.loading = false;
      }
    });
  }

  // Fermer une campagne (Appelé par le bouton "Fermer")
  closeCampaign(c: Campagne) {
    if (confirm(`Voulez-vous fermer la campagne "${c.nom}" ?`)) {
      this.service.closeCampaign(c.id, c).subscribe({
        next: () => this.loadCampaigns(),
        error: (err) => alert("Erreur: " + err.message)
      });
    }
  }
}
