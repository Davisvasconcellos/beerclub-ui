import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  loading = false;
  error = '';
  success = '';

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      phone: [''],
      address: ['']
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    // Ao acessar registro, limpar sessão/localStorage para garantir novo usuário
    this.authService.logout();
  }

  goToLogin(): void {
    this.router.navigate(['/auth/login']);
  }


  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    const userData = {
      name: this.registerForm.value.name,
      email: this.registerForm.value.email,
      password: this.registerForm.value.password,
      phone: this.registerForm.value.phone,
      address: this.registerForm.value.address
    };

    this.authService.register(userData).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = 'Conta criada com sucesso! Redirecionando para login...';
        
        // Redirecionar para login após 2 segundos
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (error) => {
        this.loading = false;
        
        if (error.status === 409) {
          this.error = 'Este email já está em uso. Tente outro email.';
        } else if (error.status === 400) {
          this.error = error.error?.message || 'Dados inválidos. Verifique as informações.';
        } else if (error.status >= 500) {
          this.error = 'Erro no servidor. Tente novamente mais tarde.';
        } else {
          this.error = 'Erro ao criar conta. Tente novamente.';
        }
      }
    });
  }

  onInputChange(): void {
    if (this.error) {
      this.error = '';
    }
  }

  get f() {
    return this.registerForm.controls;
  }
}
