export interface TypeLivre { idType?: number; libelleType: string; }
export interface Auteur { id?: number; nom: string; biographie?: string; bibliographie?: string; }
export interface Livre {
  id?: number;
  titre: string;
  datePublication: string;
  disponible: boolean;
  genre: string;
  nombre: number;
  photo?: string;
  type?: TypeLivre;
  auteurs?: Auteur[];
}
