export interface Livre {
  id?: number;
  titre: string;
  datePublication: string;
  disponible: boolean;
  genre: string;
  nombre: number;
  photo?: string;
  auteurId?: number;
  typeId?: number;
}
