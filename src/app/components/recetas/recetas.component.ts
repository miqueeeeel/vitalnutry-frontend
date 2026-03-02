import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecetaService } from '../../services/receta.service';
import { Recetas } from '../../models/receta.model';

@Component({
  selector: 'app-recetas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recetas.component.html',
  styleUrls: ['./recetas.component.css']
})
export class RecetasComponent implements OnInit {
  recetas: Recetas[] = [];
  loading: boolean = false;
  searchTerm: string = '';

  constructor(private recetaService: RecetaService) {}

  ngOnInit() {
    this.cargarRecetas();
  }

  cargarRecetas() {
    this.loading = true;
    this.recetaService.getRecetas().subscribe({
      next: (data) => {
        this.recetas = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar recetas:', error);
        this.loading = false;
      }
    });
  }

  buscarRecetas() {
    if (this.searchTerm.length >= 2) {
      this.loading = true;
      this.recetaService.searchRecetas(this.searchTerm).subscribe({
        next: (data) => {
          this.recetas = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error al buscar recetas:', error);
          this.loading = false;
        }
      });
    } else if (this.searchTerm.length === 0) {
      this.cargarRecetas();
    }
  }
} 