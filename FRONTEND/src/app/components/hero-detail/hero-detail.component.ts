// src/app/components/hero-detail/hero-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HeroService } from '../../services/hero.service';
import { Hero } from '../../models/hero';

@Component({
  selector: 'app-hero-detail',
  templateUrl: './hero-detail.component.html',
  styleUrls: ['./hero-detail.component.css']
})
export class HeroDetailComponent implements OnInit {
  heroi?: Hero;
  carregando: boolean = true;
  naoEncontrado: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private heroService: HeroService
  ) { }

  ngOnInit(): void {
    // 1. Extrai o ID da rota ativa
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // 2. Busca o herói pelo ID na API NestJS
    this.heroService.getHeroById(id).subscribe({
      next: (dados) => {
        this.heroi = dados;
        this.carregando = false;
      },
      error: () => {
        this.naoEncontrado = true;
        this.carregando = false;
      }
    });
  }

  voltar(): void {
    this.router.navigate(['/herois']);
  }
}
