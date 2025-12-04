export enum StatutDemande {
  EN_ATTENTE_PREREQUIS = 'EN_ATTENTE_PREREQUIS',
  EN_ATTENTE_JURY = 'EN_ATTENTE_JURY',
  EN_ATTENTE_RAPPORTS = 'EN_ATTENTE_RAPPORTS',
  AUTORISEE = 'AUTORISEE',
  REJETEE = 'REJETEE',
  PLANIFIEE = 'PLANIFIEE'
}

export interface PrerequisRequest {
  nbArticlesQ1Q2: number;
  nbConferences: number;
  heuresFormation: number;
}

export interface DemandeSubmissionRequest extends PrerequisRequest {}

export interface DemandeResponse {
  id: number;
  doctorantId: number;
  manuscritPath: string;
  statut: StatutDemande;
  dateSubmission: string;
  dateSoutenance?: string;
  heureSoutenance?: string;
  lieuSoutenance?: string;
  derrogationDuree: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface JuryPropositionRequest {
  rapporteurs: string[];
  examinateurs: string[];
}

export interface RapportUploadRequest {
  favorable: boolean;
}

export interface PlanificationRequest {
  dateSoutenance: string;
  heureSoutenance: string;
  lieuSoutenance: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface MembreJury {
  nom: string;
  type: 'RAPPORTEUR' | 'EXAMINATEUR';
}
