import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private router: Router, private usuarioService: UsuarioService) {}

  login() {
    if (!this.email || !this.password) {
      this.error = 'Todos los campos son obligatorios';
      return;
    }
    this.usuarioService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        localStorage.setItem('usuarioEmail', res.email);
        localStorage.setItem('usuarioNombre', res.nombre);
        localStorage.setItem('usuarioId', res.id); // res.id debe ser el id real del usuario
        
        
        this.error = '';
        this.router.navigate(['/']).then(() => {
          window.location.reload();
        });
      },
      error: (err) => {
        this.error = err.error?.message || 'Usuario o contraseña incorrectos';
      }
    });
  }
}