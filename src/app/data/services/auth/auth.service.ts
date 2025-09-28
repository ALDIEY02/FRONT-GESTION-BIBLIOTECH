import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { User } from '../../schemas/user';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  /** signal pour réagir partout dans l’app */
  currentUser = signal<User | null>(null);

  /** clé de stockage */
  private LS_TOKEN = 'token';
  private LS_ME = 'me';
  private LS_USERS = 'mock_users';



  /** -------- PUBLIC API -------- */




  register(payload: Partial<User> & { password?: string }): Observable<User> {
    if (environment.useMock) return this.mockRegister(payload);
    return this.http.post<any>(`${environment.api}/users`, payload).pipe(
      map((res) => (res?.data ?? res) as User)
    );
  }

  me(): Observable<User | null> {
    if (environment.useMock) {
      const me = this.currentUser();
      return of(me);
    }
    return this.http.get<any>(`${environment.api}/auth/me`).pipe(
      tap((res) => this.hydrateFromResponse(res)),
      map((res) => (res?.data ?? res) as User)
    );
  }

 

  get token(): string | null {
    return localStorage.getItem(this.LS_TOKEN);
  }

  /** -------- PRIVATE (réel backend) -------- */
  // ...

  /** Compatibilité avec les templates existants */
 
  private hydrateFromResponse(res: any) {
    const token = res?.data?.token ?? res?.token;
    const user = (res?.data?.user ?? res?.user) as User | null;
    if (token) localStorage.setItem(this.LS_TOKEN, token);
    if (user) {
      localStorage.setItem(this.LS_ME, JSON.stringify(user));
      this.currentUser.set(user);
    }
  }

  /** -------- MOCK MODE -------- */

  /** charge/initialise la base locale */
  private loadMockUsers(): User[] {
    const raw = localStorage.getItem(this.LS_USERS);
    if (raw) return JSON.parse(raw);

    // Seed de base : 1 admin + 1 lecteur
    const seed: User[] = [
      {
        id: 1, nom: 'Admin', prenom: 'Super', email: 'admin@biblio.com',
        numero: '770000001', profil: { role: 'admin' }, token: 'mock-admin-token',login:"admin"
      },
      {
        id: 2, nom: 'Lecteur', prenom: 'Demo', email: 'lecteur@biblio.com',
        numero: '770000002', profil: { role: 'lecteur' }, token: 'mock-lecteur-token',login:"lecteur"
      }
    ];
    localStorage.setItem(this.LS_USERS, JSON.stringify(seed));
    return seed;
  }

  private saveMockUsers(list: User[]) {
    localStorage.setItem(this.LS_USERS, JSON.stringify(list));
  }

  private mockLogin(payload: { email?: string | null; password?: string | null }): Observable<User> {
    const { email, password } = payload ?? {};
    const users = this.loadMockUsers();

    // règles très simples : mots de passe
    // admin@biblio.com -> admin
    // lecteur@biblio.com -> lecteur
    const found = users.find(u => u.email === email);
    if (!found) return throwError(() => new Error('Utilisateur introuvable'));

    const ok =
      (found.email === 'admin@biblio.com' && password === 'admin') ||
      (found.email === 'lecteur@biblio.com' && password === 'lecteur') ||
      password === 'password'; // mot de passe générique pour comptes créés

    if (!ok) return throwError(() => new Error('Email ou mot de passe incorrect'));

    // persiste la session
    const token = found.token ?? `mock-${found.email}`;
    localStorage.setItem(this.LS_TOKEN, token);
    localStorage.setItem(this.LS_ME, JSON.stringify(found));
    this.currentUser.set(found);

    return of(found);
  }

  private mockRegister(payload: Partial<User> & { password?: string }): Observable<User> {
    const users = this.loadMockUsers();

    // contrainte simple : email unique
    if (payload.email && users.some(u => u.email === payload.email)) {
      return throwError(() => new Error('Cet email existe déjà'));
    }

    const nextId = users.length ? Math.max(...users.map(u => u.id!)) + 1 : 1;

    const user: User = {
      id: nextId,
      nom: payload.nom ?? '',
      prenom: payload.prenom ?? '',
      email: payload.email ?? '',
      numero: payload.numero ?? '',
      profil: { role: 'lecteur' }, // nouvel inscrit = lecteur
      token: `mock-${payload.email}`,
      login:payload.login ?? '',
    };

    users.push(user);
    this.saveMockUsers(users);

    // auto-login après inscription (optionnel)
    localStorage.setItem(this.LS_TOKEN, user.token!);
    localStorage.setItem(this.LS_ME, JSON.stringify(user));
    this.currentUser.set(user);

    return of(user);
  }













   constructor(private http: HttpClient) {
    const cached = localStorage.getItem(this.LS_ME);
    if (cached) this.currentUser.set(JSON.parse(cached));
  }

  login(payload: { login?: string | null; email?: string | null; password: string | null | undefined }) {
    const login = (payload.login ?? payload.email ?? '').trim();
    const password = payload.password ?? '';
    return this.http.post<any>(`${environment.api}/auth/login`, { login, password }).pipe(
      tap(res => this.hydrate(res)),
      map(res => res.user as User)
    );
  }

  logout() {
    localStorage.removeItem(this.LS_TOKEN);
    localStorage.removeItem(this.LS_ME);
    this.currentUser.set(null);
  }

  get user(): User | null { return this.currentUser(); }

  private hydrate(res: any) {
    const token = res?.token;
    const user = res?.user as User | null;
    if (token) localStorage.setItem(this.LS_TOKEN, token);
    if (user) { localStorage.setItem(this.LS_ME, JSON.stringify(user)); this.currentUser.set(user); }
  }
}
