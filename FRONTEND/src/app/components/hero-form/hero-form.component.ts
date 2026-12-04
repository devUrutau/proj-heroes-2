import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HeroService } from '../../services/hero.service';

@Component({
  selector: 'app-hero-form',
  templateUrl: './hero-form.component.html',
  styleUrls: ['./hero-form.component.css']
})
export class HeroFormComponent implements OnInit {
  heroForm!: FormGroup;
  idHeroi?: number;

  constructor(
    private fb: FormBuilder,
    private heroService: HeroService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // 1. Inicializa o formulário com valores padrão e validações essenciais
    this.heroForm = this.fb.group({
      nome: ['', Validators.required],
      universo: ['Marvel', Validators.required],
      poder: ['', Validators.required]
    });

    // 2. Se houver o parâmetro 'id' na rota, entra no modo de Edição
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idHeroi = Number(id);
      this.heroService.getHeroById(this.idHeroi).subscribe({
        next: (heroi) => this.heroForm.patchValue(heroi),
        error: () => this.snackBar.open('Erro ao carregar dados do herói.', 'Fechar', { duration: 3000 })
      });
    }
  }

  salvar(): void {
    if (this.heroForm.invalid) return;

    // Se idHeroi existe -> PUT (atualizar); senão -> POST (criar)
    const acao = this.idHeroi
      ? this.heroService.updateHero(this.idHeroi, this.heroForm.value)
      : this.heroService.createHero(this.heroForm.value);

    acao.subscribe({
      next: () => {
        this.snackBar.open('Herói salvo com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(['/herois']);
      },
      error: () => this.snackBar.open('Erro ao salvar herói na API.', 'Fechar', { duration: 3000 })
    });
  }

  cancelar(): void {
    this.router.navigate(['/herois']);
  }
}
