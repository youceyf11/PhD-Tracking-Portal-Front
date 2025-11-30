export enum StatutDossier {
  EN_ATTENTE_DIRECTEUR = 'EN_ATTENTE_DIRECTEUR',
  EN_ATTENTE_ADMIN = 'EN_ATTENTE_ADMIN',
  VALIDE = 'VALIDE',
  REJETE = 'REJETE'
}

export enum TypeDocument {
  DIPLOME = 'DIPLOME',
  CV = 'CV',
  LETTRE_MOTIVATION = 'LETTRE_MOTIVATION',
  ATTESTATION = 'ATTESTATION',
  AUTRE = 'AUTRE'
}

export interface Campagne {
  id: number;
  nom: string;
  description: string;
  dateOuverture: string;
  dateFermeture: string;
  active: boolean;
}

export interface DossierSubmission {
  campagneId: number;
  sujetThese: string;
  directeurId: number;
  collaboration?: string;
  isReenrollment: boolean;
}

export interface DossierResponse {
  id: number;
  doctorantNom: string;
  doctorantEmail: string;
  sujetThese: string;
  directeurNom: string;
  statut: StatutDossier;
  statutDescription: string;
  dateSubmission: string;
  campagneNom: string;
}
