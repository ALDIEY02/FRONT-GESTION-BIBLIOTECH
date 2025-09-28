// src/app/data/schemas/type-livre.ts
export interface TypeLivre {
  id?: number;         // côté back: Long Id -> id en TS
  libelle: string;
  slug: string;
}
