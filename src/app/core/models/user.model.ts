export interface Profil { id?: number; role: 'admin'|'lecteur'|string; }
export interface User {
  id?: number;
  prenom: string;
  nom: string;
  email: string;
  numero?: string;
  adresse?: string;
  login?: string;
  password?: string;
  codeuser?: string;
  profil?: Profil;
  profilNom?: string;
  token?: string;
}
