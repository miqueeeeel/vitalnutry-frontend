import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Ingrediente } from '../models/Ingrediente.model';

export interface InfoNutricional {
  id: number;
  ingredienteId: number;
  calorias: number | null;
  proteinas: number | null;
  carbohidratos: number | null;
  grasas: number | null;
  fibra: number | null;
  azucares: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class IngredientesService {
  constructor(private http: HttpClient) {}

  getIngredientes(search?: string): Observable<Ingrediente[]> {
    const url = `${API_CONFIG.baseUrl}/ingredientes${search ? `?search=${search}` : ''}`;
    return this.http.get<Ingrediente[]>(url);
  }

  getIngrediente(id: number): Observable<Ingrediente> {
    return this.http.get<Ingrediente>(`${API_CONFIG.baseUrl}/ingredientes/${id}`);
  }
} 