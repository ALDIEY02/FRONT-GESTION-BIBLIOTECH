import { User } from './user.model';
import { Livre } from './book.model';
export interface Emprunt {
  id?: number;
  dateDebut: string;        // ISO
  dateFinPrev: string;      // ISO
  dateLiver?: string;       // ISO
  lecteur: User;
  livre: Livre;
  status?: 'en_cours'|'retard'|'rendu';
}
