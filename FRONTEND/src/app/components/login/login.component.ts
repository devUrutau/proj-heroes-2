// src/app/components/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  carregando: boolean = false;
  erroLogin: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', Validators.required],
      senha: ['', Validators.required]
    });
  }

  entrar(): void {
    if (this.loginForm.invalid) return;

    this.carregando = true;
    this.erroLogin = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.carregando = false;
        this.router.navigate(['/herois']);
      },
      error: () => {
        this.carregando = false;
        this.erroLogin = 'Credenciais inválidas! Use admin@senac.br e senha 123.';
      }
    });
  }
}
