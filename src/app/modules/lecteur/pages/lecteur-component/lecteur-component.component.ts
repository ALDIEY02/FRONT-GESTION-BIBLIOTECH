import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { LivresService } from 'src/app/data/services/livres.service';
import { Livre } from 'src/app/data/schemas/livre';

@Component({
  selector: 'app-lecteur',
  standalone: false,
  templateUrl: './lecteur-component.component.html',
  styleUrls: ['./lecteur-component.component.css']
})
export class LecteurComponentComponent implements OnInit {
  private fb = inject(FormBuilder);
  private api = inject(LivresService);
  private router = inject(Router);

  // UI state
  loadingNew = signal(true);
  loadingTrend = signal(true);
  loadingReco = signal(true);

  // data
  nouveautés = signal<Livre[]>([]);
  tendances = signal<Livre[]>([]);
  reco       = signal<Livre[]>([]);

  // barre de recherche
  search = this.fb.control('');
  // catégories “chips”
  categories = [
    { id: null, label: 'Tous' },
    { id: 1, label: 'Roman' },
    { id: 2, label: 'Essai' },
    { id: 3, label: 'Science-Fiction' },
    { id: 4, label: 'Fantastique' },
    { id: 5, label: 'Policier' },
  ];
  activeCatId: number|null = null;

  // greeting dynamique
  
  ngOnInit(): void {
    // charger sections
    this.loadNouveautes();
    this.loadTendances();
    this.loadReco();

    // recherche
    this.search.valueChanges?.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(q => this.api.getAll({
        q: (q || '').trim(),
        sortBy: 'datepublication',
        order: 'desc',
      
        typeId: this.activeCatId ?? undefined
      }))
    ).subscribe(list => this.nouveautés.set(list ?? []));
  }


  // ==== loaders =========================================
  private loadNouveautes() {
    this.loadingNew.set(true);
    this.api.getAll({ sortBy: 'datepublication', order: 'desc' })
      .subscribe(list => { this.nouveautés.set(list ?? []); this.loadingNew.set(false); });
  }

  private loadTendances() {
    this.loadingTrend.set(true);
    // faute de stats de “popularité”, on trie par stock décroissant (proxy de la demande)
    this.api.getAll({ sortBy: 'stock', order: 'desc'})
      .subscribe(list => { this.tendances.set(list ?? []); this.loadingTrend.set(false); });
  }

  private loadReco() {
    this.loadingReco.set(true);
    // petite “reco” naïve : disponibles + date récente
    this.api.getAll({ dispo: true, sortBy: 'datepublication', order: 'desc' })
      .subscribe(list => { this.reco.set(list ?? []); this.loadingReco.set(false); });
  }


  trackById(_: number, b: Livre) { return b.id; }




  
 

  // données (exemple)
  private _nouveautes = signal<Livre[]>([]);
  private _tendances = signal<Livre[]>([]);
  private _reco = signal<Livre[]>([]);

  // expose pour le template
  nouveautes = () => this._nouveautes();
  
  // helpers
  greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Bonjour';
    if (h < 18) return 'Bon après-midi';
    return 'Bonsoir';
  }

  
  imageUrl(b: Livre): string | null {
    if (!b.photoUrl) return null;
    // si ton back renvoie un chemin relatif (ex: /files/xxx.jpg), garde tel quel
    // sinon adapte le préfixe (environment.apiOrigin) si besoin
    return b.photoUrl.startsWith('http') ? b.photoUrl : b.photoUrl;
  }
 onPickCategory(id: number|null) { this.activeCatId = id; }
  openDetails(b: Livre) {
    // TODO: ouvrir une modale / router vers détail
    console.log('Open', b);
  }
}
