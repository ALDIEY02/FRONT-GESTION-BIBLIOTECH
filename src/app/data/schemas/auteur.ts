export interface Auteur {
  id?: number;
  nom: string;
  prenom: string;
  nationalite?: string;
  datenaissance?: string;   // on enverra au back en 'yyyy-MM-dd'
  resume?: string;
  email?: string;
  createdBy?: any;          // géré côté back via l’utilisateur courant
}
