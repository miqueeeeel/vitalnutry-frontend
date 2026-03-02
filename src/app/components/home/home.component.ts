import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecetaService } from '../../services/receta.service';
import { Recetas } from '../../models/receta.model';
import { RecipeCardComponent } from '../../shared/recipe-card/recipe-card.component';
import { RouterLink } from '@angular/router';
import { CarouselModule } from 'ngx-bootstrap/carousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RecipeCardComponent, RouterLink,CarouselModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  recetasRecientes: Recetas[] = [];
  recetasDestacadas: Recetas[] = [];
  loading = true;
  
  categorias = [
    { nombre: 'Pasta', slug: 'pasta', icon: 'fas fa-utensils' },
    { nombre: 'Vegetariano', slug: 'vegetariano', icon: 'fas fa-seedling' },
    { nombre: 'Carnes', slug: 'carnes', icon: 'fas fa-drumstick-bite' },
    { nombre: 'Pescados', slug: 'pescados', icon: 'fas fa-fish' },
    { nombre: 'Ensaladas', slug: 'ensaladas', icon: 'fas fa-leaf' },
    { nombre: 'Sopas', slug: 'sopas', icon: 'fas fa-mug-hot' },
    { nombre: 'Postres', slug: 'postres', icon: 'fas fa-cookie' },
    { nombre: 'Desayunos', slug: 'desayunos', icon: 'fas fa-coffee' }
  ];

  constructor(private recetaService: RecetaService) {}

  ngOnInit(): void {
    this.loading = true;
    this.cargarRecetas();
  }

  cargarRecetas(): void {
    this.recetaService.getRecetas().subscribe({
      next: (recetas) => {
        // Obtener las 4 recetas más recientes
        this.recetasRecientes = [...recetas]
          .sort((a, b) => {
            const fechaA = a.fechaCreacion ? new Date(a.fechaCreacion) : new Date(0);
            const fechaB = b.fechaCreacion ? new Date(b.fechaCreacion) : new Date(0);
            return fechaB.getTime() - fechaA.getTime();
          })
          .slice(0, 4);

        // Obtener 4 recetas destacadas (por ahora, las más recientes)

        this.recetasDestacadas = [...recetas]
          .sort((a, b) => {
            const fechaA = a.fechaCreacion ? new Date(a.fechaCreacion) : new Date(0);
            const fechaB = b.fechaCreacion ? new Date(b.fechaCreacion) : new Date(0);
            return fechaB.getTime() - fechaA.getTime();
          })
          .slice(0, 4);

        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar recetas:', error);
        this.loading = false;
      }
    });
  }

  onLikeReceta(recetaId: number): void {
    // Aquí implementaremos la lógica de like cuando tengamos el endpoint
    console.log('Like en receta:', recetaId);
  }
}