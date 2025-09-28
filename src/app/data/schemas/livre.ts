export interface Livre {
  id?: number;                 // <- optionnel pour éviter l’erreur
  titre: string;
  isbn?: string;
  disponible?: boolean;
  stock?: number;
  genre?: string;
  datepublication?: string;    // yyyy-mm-dd
  photoUrl?: string;
  auteur?: { id: number,prenom:string,nom:string } | null;
  typeLivre?: { id: number } | null;
}
