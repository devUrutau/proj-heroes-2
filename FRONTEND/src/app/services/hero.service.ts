import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateHeroDTO, Hero } from '../models/hero';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private readonly apiUrl = 'http://localhost:3000/heroes';

  constructor(private http: HttpClient) {}

  //listar todos os herois
  getHeroes(): Observable<Hero[]> {
    return this.http.get<Hero[]>(this.apiUrl);
  }

  //listar heroi com id especifico
  getHeroById(id: number): Observable<Hero> {
    return this.http.get<Hero>(`${this.apiUrl}/${id}`);
  }

  //criar heroi
  createHero(hero: CreateHeroDTO): Observable<Hero> {
    return this.http.post<Hero>(this.apiUrl, hero);
  }

  // atualizar heroi
  updateHero(id: number, hero: Partial<CreateHeroDTO>): Observable<Hero> {
    return this.http.put<Hero>(`${this.apiUrl}/${id}`, hero);
  }

  // apagar heroi
  deleteHero(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  
}
