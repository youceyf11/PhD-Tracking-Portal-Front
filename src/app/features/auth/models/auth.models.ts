export enum Role {
  DOCTORANT = 'DOCTORANT',
  DIRECTEUR = 'DIRECTEUR',
  ADMIN = 'ADMIN'
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role: Role;
}

export interface LoginResponse {
  token: string;
  email: string;
  role: Role;
  nom: string;
  prenom: string;
}

export interface User {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  role: Role;
}
