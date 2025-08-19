import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from './shared/services/auth.service';
import { filter } from 'rxjs/operators';

declare var bootstrap: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive]
})
export class AppComponent implements OnInit {
  title = 'MEUFOOD';
  currentUser: User | null = null;
  isLoginPage = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // Monitorar mudanças de rota para detectar página de login
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.isLoginPage = event.url.includes('/login');
      this.updateBodyClass();
    });
  }

  private updateBodyClass(): void {
    const body = document.body;
    if (this.isLoginPage) {
      body.classList.add('login-page');
    } else {
      body.classList.remove('login-page');
    }
  }

  toggleMenu() {
    const offcanvas = new bootstrap.Offcanvas(document.getElementById('menuOffcanvas'));
    offcanvas.show();
  }

  closeOffcanvas() {
    const offcanvasElement = document.getElementById('menuOffcanvas');
    const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement) || new bootstrap.Offcanvas(offcanvasElement);
    offcanvas.hide();
  }

  logout() {
    this.closeOffcanvas(); // Fechar a offcanvas antes de fazer logout
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated;
  }
}