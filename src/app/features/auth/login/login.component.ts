import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService, LoginRequest } from '../../../shared/services/auth.service';

// Suprimir erros 401 de login no console
const originalConsoleError = console.error;
console.error = (...args: any[]) => {
  const errorString = args.join(' ');
  if (errorString.includes('POST') && errorString.includes('/auth/login') && errorString.includes('401')) {
    return;
  }
  originalConsoleError.apply(console, args);
};

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;
  error = '';
  returnUrl: string = '/';

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  goToRegister(): void {
    this.router.navigate(['/auth/register']);
  }

  ngOnInit(): void {
    // Sempre limpar sessão ao acessar a tela de login, mas manter credenciais no localStorage
    this.authService.logout();
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/home';

    // Carregar credenciais salvas do localStorage, se existirem
    const savedEmail = localStorage.getItem('loginEmail');
    const savedPassword = localStorage.getItem('loginPassword');
    if (savedEmail) {
      this.loginForm.patchValue({
        email: savedEmail,
        password: savedPassword || '',
        rememberMe: true
      });
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.error = '';

    const credentials: LoginRequest = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password
    };

    // Salvar ou remover credenciais no localStorage com base no rememberMe
    if (this.loginForm.value.rememberMe) {
      localStorage.setItem('loginEmail', credentials.email);
      localStorage.setItem('loginPassword', credentials.password);
    } else {
      localStorage.removeItem('loginEmail');
      localStorage.removeItem('loginPassword');
    }

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.loading = false;
        this.router.navigate(['/home']);
      },
      error: (error) => {
        this.loading = false;
        
        if (error.status === 401) {
          this.error = 'Email ou senha incorretos. Verifique suas credenciais.';
          this.loginForm.patchValue({ password: '' });
          this.loginForm.get('password')?.markAsUntouched();
        } else {
          console.warn('Erro de login:', {
            status: error.status,
            message: error.error?.message || 'Erro desconhecido'
          });
          
          if (error.status === 404) {
            this.error = 'Usuário não encontrado. Verifique seu email.';
          } else if (error.status === 0) {
            this.error = 'Erro de conexão. Verifique sua internet e tente novamente.';
          } else if (error.status >= 500) {
            this.error = 'Erro no servidor. Tente novamente mais tarde.';
          } else {
            const errorMessage = error.error?.message || 
                                error.error?.error || 
                                'Erro ao fazer login. Tente novamente.';
            this.error = errorMessage;
          }
        }
        
        if (this.loginForm.get('email')?.errors) {
          this.loginForm.get('email')?.markAsTouched();
        }
        if (this.loginForm.get('password')?.errors) {
          this.loginForm.get('password')?.markAsTouched();
        }
      }
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onInputChange(): void {
    if (this.error) {
      this.error = '';
    }
  }
}