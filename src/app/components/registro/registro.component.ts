import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  nombre = '';
  password = '';
  email = '';
  confirmPassword = '';
  error = '';
  success = '';

  constructor(private router: Router, private usuarioService: UsuarioService) {}

  registrar() {
    if (!this.nombre || !this.password || !this.email || !this.confirmPassword) { 
      this.error = 'Todos los campos son obligatorios';
      this.success = '';
      return;
    }
    if (this.password !== this.confirmPassword ) {
      this.error = 'Las contraseñas no coinciden';
      this.success = '';
      return;
    }
    this.error = '';
    this.success = '';

    this.usuarioService.registrar({
      nombre: this.nombre,
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        this.success = '¡Registro exitoso! Ahora puedes iniciar sesión.';
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al registrar usuario';
      }
    });
  }
}