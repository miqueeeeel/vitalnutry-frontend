import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

export interface Grupo {
    id: number;
    nombre: string;
    descripcion?: string;
}

@Injectable({
    providedIn: 'root'
})
export class GruposService {
    private apiUrl = `${API_CONFIG.baseUrl}/grupo`;

    constructor(private http: HttpClient) { }

    // Obtener todos los grupos
    getGrupos(): Observable<Grupo[]> {
        return this.http.get<Grupo[]>(this.apiUrl);
    }

    // Obtener un grupo por ID
    getGrupo(id: number): Observable<Grupo> {
        return this.http.get<Grupo>(`${this.apiUrl}/${id}`);
    }

    // Crear un nuevo grupo
    createGrupo(grupo: Partial<Grupo>): Observable<Grupo> {
        return this.http.post<Grupo>(this.apiUrl, grupo);
    }

    // Actualizar un grupo
    updateGrupo(id: number, grupo: Partial<Grupo>): Observable<Grupo> {
        return this.http.patch<Grupo>(`${this.apiUrl}/${id}`, grupo);
    }

    // Eliminar un grupo
    deleteGrupo(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
} 