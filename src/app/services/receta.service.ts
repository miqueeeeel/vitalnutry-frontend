import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RecetaService {
  private apiUrl = `${environment.apiUrl}/recetas`;

  constructor(private http: HttpClient) {}

  getRecetas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getReceta(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createReceta(receta: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, receta);
  }

  updateReceta(id: number, receta: any): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}`, receta);
  }

  deleteReceta(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  getNutritionalSummary(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}/nutricion`);
  }

  getRecetasByCategoria(categoria: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?categoria=${categoria}`);
  }

  getRecetasDestacadas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/destacadas`);
  }

  getRecetasRecientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/recientes`);
  }

  searchRecetas(term: string): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/recetas/search?term=${term}`);
  }

  crearReceta(receta: any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/recetas`, receta);
  }

  obtenerReceta(id: number): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/recetas/${id}`);
  }

  obtenerRecetas(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/recetas`);
  }

  actualizarReceta(id: number, receta: any): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/recetas/${id}`, receta);
  }

  eliminarReceta(id: number): Observable<any> {
    return this.http.delete<any>(`${environment.apiUrl}/recetas/${id}`);
  }
} 