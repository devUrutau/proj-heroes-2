import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HeroService } from '../../services/hero.service';
import { Hero } from '../../models/hero';

@Component({
  selector: 'app-hero-list',
  templateUrl: './hero-list.component.html',
  styleUrls: ['./hero-list.component.css']
})
export class HeroListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'nome', 'universo', 'poder', 'ativo', 'acoes'];
  herois: Hero[] = [];
  carregando: boolean = true;

  constructor(
    private heroService: HeroService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.carregarHerois();
  }

  carregarHerois(): void {
    this.carregando = true;
    this.heroService.getHeroes().subscribe({
      next: (dados) => {
        this.herois = dados;
        this.carregando = false;
      },
      error: () => {
        this.snackBar.open('Erro ao conectar com a API NestJS.', 'Fechar', { duration: 3000 });
        this.carregando = false;
      }
    });
  }

  remover(id: number): void {
    if (confirm(`Deseja realmente remover o herói #${id}?`)) {
      this.heroService.deleteHero(id).subscribe({
        next: () => {
          this.herois = this.herois.filter(h => h.id !== id);
          this.snackBar.open('Herói removido com sucesso!', 'Fechar', { duration: 3000 });
        },
        error: () => this.snackBar.open('Erro ao remover herói.', 'Fechar', { duration: 3000 })
      });
    }
  }
}
