import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  mobileMenuOpen = false;
  usuarioEmail: string | null = null;
  usuarioNombre: string | null = null;

  constructor(private router: Router) {}
  ngOnInit() {
    this.usuarioEmail = localStorage.getItem('usuarioEmail');
    this.usuarioNombre = localStorage.getItem('usuarioNombre');
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  logout(event: Event) {
    event.preventDefault(); // Evita que el enlace recargue la página
    localStorage.removeItem('usuarioEmail');
    localStorage.removeItem('usuarioNombre');
    // Si tienes token, bórralo también
    // localStorage.removeItem('token');
    window.location.reload();
  }
}
