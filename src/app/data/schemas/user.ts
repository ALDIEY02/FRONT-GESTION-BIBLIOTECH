// import { Role } from './role';
// export interface User {
//   id: number;
//   nom: string;
//   prenom: string;
//   numero: string;
//   email: string;
//   login?: string;
//   password?: string;
//   codeuser?: string;
//   profil?: { id?: number; role: string } | Role;
// }

export interface Profil { role: 'admin' | 'lecteur'; }
export interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  numero?: string;
  profil: Profil;
  token?: string;
}
