import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

export interface LoginResponse {
  access_token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:3000/auth/login';
  private readonly tokenKey = 'liga_herois_token';

  // BehaviorSubject que guarda e emite o estado da sessão (true/false) para a tela
  private loggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isLoggedIn$ = this.loggedInSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // 1. Envia credenciais para o NestJS e guarda o token
  login(credenciais: { email: string; senha: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, credenciais).pipe(
      tap((resposta) => {
        // Armazena o token de autenticação no navegador
        localStorage.setItem(this.tokenKey, resposta.access_token);
        // Avisa a todos os componentes que agora estamos logados
        this.loggedInSubject.next(true);
      })
    );
  }

  // 2. Encerra a sessão e apaga o token
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.loggedInSubject.next(false);
    this.router.navigate(['/login']);
  }

  // 3. Lê o token armazenado para o Interceptor utilizar
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // 4. Checa se o usuário possui token gravado
  hasToken(): boolean {
    return !!this.getToken();
  }
}
