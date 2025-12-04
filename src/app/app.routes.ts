import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

// ==========================================
// Auth & Core Components
// ==========================================
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { NotificationTestComponent } from './features/notification/components/notification-test/notification-test.component';

// ==========================================
// Inscription Components
// ==========================================
import { DossierSubmissionComponent } from './features/inscription/components/dossier-submission/dossier-submission.component';
import { MyDossiersComponent } from './features/inscription/components/my-dossiers/my-dossiers.component';
import { DossierValidationComponent } from './features/inscription/components/dossier-validation/dossier-validation.component';
import { CampaignListComponent } from './features/inscription/components/campaign-list/campaign-list.component';
import { DossierListComponent } from './features/inscription/components/dossier-list/dossier-list.component';

// ==========================================
// Soutenance (Defense) Components
// ==========================================
import { DemandeSubmissionComponent } from './features/soutenance/components/demande-submission/demande-submission.component';
import { MesDemandesComponent } from './features/soutenance/components/mes-demandes/mes-demandes.component';
import { DemandesListComponent } from './features/soutenance/components/demandes-list/demandes-list.component';
import { JuryPropositionComponent } from './features/soutenance/components/jury-proposition/jury-proposition.component';
import { PlanificationComponent } from './features/soutenance/components/planification/planification.component';
import {RapportUploadComponent} from './features/soutenance/components/rapport-upload/rapport-upload.component';

export const routes: Routes = [
  // Public Routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Protected Routes (Requires Login)
  {
    path: '',
    canActivate: [authGuard],
    children: [
      // Default Redirect
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      // Dashboard
      { path: 'dashboard', component: DashboardComponent },

      // ------------------------------------------
      // Inscription Module
      // ------------------------------------------
      { path: 'inscription/nouveau', component: DossierSubmissionComponent },
      { path: 'inscription/mes-dossiers', component: MyDossiersComponent },
      { path: 'inscription/validation', component: DossierValidationComponent },

      // ------------------------------------------
      // Soutenance Module (Merged)
      // ------------------------------------------
      {
        path: 'soutenance',
        // canActivate: [authGuard], // Optional here since parent already has it
        children: [
          // Doctorant Routes
          {
            path: 'submit',
            component: DemandeSubmissionComponent,
            data: { roles: ['DOCTORANT'] }
          },
          {
            path: 'mes-demandes',
            component: MesDemandesComponent,
            data: { roles: ['DOCTORANT'] }
          },

          // Admin/Directeur Routes
          {
            path: 'list',
            component: DemandesListComponent,
            data: { roles: ['ADMIN', 'DIRECTEUR'] }
          },
          {
            path: 'propose-jury/:id',
            component: JuryPropositionComponent,
            data: { roles: ['DIRECTEUR'] }
          },
          {
            path: 'planifier/:id',
            component: PlanificationComponent,
            data: { roles: ['ADMIN'] }
          },

          // Soutenance Default Redirect
          {
            path: '',
            redirectTo: 'mes-demandes',
            pathMatch: 'full'
          },

          {
            path: 'upload-rapport/:id',
            component: RapportUploadComponent,
            data: { roles: ['DIRECTEUR'] }
          },
        ]
      },

      // ------------------------------------------
      // Administration
      // ------------------------------------------
      { path: 'admin/campagnes', component: CampaignListComponent },
      { path: 'admin/dossiers', component: DossierListComponent },
      { path: 'admin/notifications', component: NotificationTestComponent }
    ]
  },

  // Fallback Route
  { path: '**', redirectTo: '/login' }
];
