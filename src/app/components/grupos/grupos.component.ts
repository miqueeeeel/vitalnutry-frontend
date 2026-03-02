import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GruposService, Grupo } from '../../services/grupos.service';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Grupos de Alimentos</h2>
      <div class="grupos-list">
        <div *ngFor="let grupo of grupos" class="grupo-card">
          <h3>{{ grupo.nombre }}</h3>
          <p *ngIf="grupo.descripcion">{{ grupo.descripcion }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
    }
    .grupos-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    .grupo-card {
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .grupo-card h3 {
      margin: 0 0 10px 0;
      color: #333;
    }
    .grupo-card p {
      margin: 0;
      color: #666;
    }
  `]
})
export class GruposComponent implements OnInit {
  grupos: Grupo[] = [];

  constructor(private gruposService: GruposService) {}

  ngOnInit() {
    this.loadGrupos();
  }

  loadGrupos() {
    this.gruposService.getGrupos().subscribe({
      next: (data) => {
        this.grupos = data;
      },
      error: (error) => {
        console.error('Error al cargar los grupos:', error);
      }
    });
  }
} 