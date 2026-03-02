import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private apiUrl = 'http://localhost:3000/api/v1/usuarios'; // Ajusta si tu ruta es diferente

  constructor(private http: HttpClient) {}

  registrar(usuario: { nombre: string; email: string; password: string }) {
    return this.http.post(this.apiUrl, usuario);
  }

  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }
}