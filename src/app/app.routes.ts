import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './core/services/auth.service';

// Components
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DossierSubmissionComponent } from './features/inscription/components/dossier-submission/dossier-submission.component';
import { MyDossiersComponent } from './features/inscription/components/my-dossiers/my-dossiers.component';
import { DossierValidationComponent } from './features/inscription/components/dossier-validation/dossier-validation.component';
//import { RequestDefenseComponent } from './features/soutenance/request-defense/request-defense.component';
import { CampaignListComponent } from './features/inscription/components/campaign-list/campaign-list.component';
import { DossierListComponent } from './features/inscription/components/dossier-list/dossier-list.component';
import { NotificationTestComponent } from './features/notification/components/notification-test/notification-test.component';


const authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.getToken()) return true;
  router.navigate(['/login']);
  return false;
};

// 👇 THE VARIABLE NAME MUST BE 'routes'
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'inscription/nouveau', component: DossierSubmissionComponent },
      { path: 'inscription/mes-dossiers', component: MyDossiersComponent },
      { path: 'inscription/validation', component: DossierValidationComponent },
      //{ path: 'soutenance/demande', component: RequestDefenseComponent },
      { path: 'admin/campagnes', component: CampaignListComponent },
      { path: 'admin/dossiers', component: DossierListComponent },
      {
        path: 'admin/notifications',
        component: NotificationTestComponent
      }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
