// src/app/core/models/user.model.ts
export interface User {
  id: number;
  login: string;
  email: string;

  // champs optionnels que tes pages utilisent
  nom?: string;
  prenom?: string;
  numero?: string;

  // garde la compat avec le reste du code
  profil?: { role: string };

  // token côté front
  token?: string;
}
