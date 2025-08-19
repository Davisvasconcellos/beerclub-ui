import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService, User } from '../../../shared/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule // 👈 ADICIONE ESTA LINHA
  ]
})

export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  user: User | null = null;
  loading = false;
  saving = false;
  error = '';
  success = '';

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService
  ) {
    this.profileForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      address: ['']
    });
  }

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
    if (this.user) {
      this.profileForm.patchValue({
        name: this.user.name,
        email: this.user.email,
        phone: this.user.phone || '',
        address: this.user.address || ''
      });
    }
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      return;
    }

    this.saving = true;
    this.error = '';
    this.success = '';

    const userData = this.profileForm.value;

    // Aqui você implementaria a chamada para atualizar o perfil
    // Por enquanto, vamos simular
    setTimeout(() => {
      this.saving = false;
      this.success = 'Perfil atualizado com sucesso!';
      
      // Atualizar dados locais
      if (this.user) {
        this.user = { ...this.user, ...userData };
        localStorage.setItem('user', JSON.stringify(this.user));
      }
    }, 1000);
  }

  getRoleText(role: string): string {
    const roleTexts = {
      'master': 'Administrador Master',
      'admin': 'Administrador',
      'manager': 'Gerente',
      'waiter': 'Garçom',
      'customer': 'Cliente'
    };
    return roleTexts[role as keyof typeof roleTexts] || role;
  }

  get f() {
    return this.profileForm.controls;
  }
} 