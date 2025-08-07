import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { tap, map } from 'rxjs/operators';

interface Usuario {
  id?: number;
  email: string;
  password: string;
  name?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AutenticationService {

  private apiUrl = 'http://localhost:3000/usuarios';

  private currentUserSubject = new BehaviorSubject<Usuario | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const user = localStorage.getItem('user');
    if(user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  
  register(user: Usuario): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }

  
 login(email: string, password: string): Observable<boolean> {
  return this.http.get<Usuario[]>(`${this.apiUrl}?email=${email}&password=${password}`).pipe(
    map(users => users.length > 0 ? users[0] : null),
    tap(user => {
      if(user) {
        localStorage.setItem('user', JSON.stringify(user));
        this.currentUserSubject.next(user);
      }
    }),
    map(user => !!user)
  );
}


  sesionIniciada(): boolean {
    return this.currentUserSubject.value !== null;
  }

  logout(): void {
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): Usuario | null {
    return this.currentUserSubject.value;
  }
}
