import { Injectable } from '@angular/core';
import { of } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class RoleService {
  getAll(){ return of([{id:1, libelle:'admin'}, {id:2, libelle:'lecteur'}]); }
}
