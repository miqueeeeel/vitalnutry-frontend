import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipeCardComponent } from '../../shared/recipe-card/recipe-card.component';
import { RecetaService } from '../../services/receta.service';
import { Recetas } from '../../models/receta.model';
import { FormsModule } from '@angular/forms';
import { Categorias } from '../../models/categorias.interface';
import { CategoriasService } from '../../services/categorias.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, RecipeCardComponent, FormsModule],
  templateUrl:'./recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css'],
  providers: [RecetaService, CategoriasService]
})
export class RecipeListComponent implements OnInit {
  recetas: Recetas[] = [];
  recetasFiltradas: Recetas[] = [];
  loading = true;
  categorias: Categorias[] = [];
  categoriasSeleccionadas: Categorias[] = [];
  dificultades: ('Fácil' | 'Media' | 'Difícil')[] = ['Fácil', 'Media', 'Difícil'];  //'"facil" | "dificil" | "media"'
  dificultadSeleccionada: 'Fácil' | 'Media' | 'Difícil' | null = null;
  searchTerm = '';
  tiempoMaximo = 180;
  

  constructor(private recetaService: RecetaService
              , private categoriasService: CategoriasService
              , private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarRecetas();
    this.cargarCategorias();
  }
  onLikeReceta(recetaId: number): void {
    // lógica de likes
    console.log('Like en receta:', recetaId);
  }
  
  goToRecipeDetail(id: number): void {
    this.router.navigate(['/recetas', id]);
  }
  cargarCategorias() {
    this.categoriasService.getCategorias().subscribe(cats => {
    this.categorias = cats;
  });
  }
  isCategoriaSeleccionada(categoria: Categorias): boolean {
  return this.categoriasSeleccionadas.some(c => c.id === categoria.id);
}

  cargarRecetas(): void {
    this.loading = true;
    this.recetaService.getRecetas().subscribe(recetas => {
      this.recetas = recetas;
      this.recetasFiltradas = [...recetas];
      
      // Extraer categorías únicas
      const categoriasUnicas = new Map<number, Categorias>();
      recetas.forEach(receta => {
        if (receta.categorias) {
          receta.categorias.forEach((categoria: Categorias) => {
            if (!categoriasUnicas.has(categoria.id)) {
              categoriasUnicas.set(categoria.id, categoria);
            }
          });
        }
      });
      this.categorias = Array.from(categoriasUnicas.values());
      
      this.loading = false;
    });
  }

  aplicarFiltros(): void {
    let resultados = [...this.recetas];
    
    // Aplicar filtro de búsqueda
    if (this.searchTerm.trim()) {
      const termino = this.searchTerm.toLowerCase();
      resultados = resultados.filter(receta => 
        receta.titulo.toLowerCase().includes(termino) || 
        (receta.descripcion?.toLowerCase() || '').includes(termino)
      );
    }
    
    // Aplicar filtro de categorías
    if (this.categoriasSeleccionadas.length > 0) {
      resultados = resultados.filter(receta => 
        receta.categorias?.some(cat => 
          this.categoriasSeleccionadas.some(selectedCat => selectedCat.id === cat.id)
        )
      );
    }
    
    // Aplicar filtro de dificultad
    if (this.dificultadSeleccionada) {
      resultados = resultados.filter(receta => 
        receta.dificultad === this.dificultadSeleccionada
      );
    }
    
    // Aplicar filtro de tiempo
    resultados = resultados.filter(receta => receta.tiempoTotal <= this.tiempoMaximo);
    
    this.recetasFiltradas = resultados;
  }

  onSearch(): void {
    this.aplicarFiltros();
  }


  toggleCategoriaFiltro(categoria: Categorias): void {
  const index = this.categoriasSeleccionadas.findIndex(c => c.id === categoria.id);
  if (index === -1) {
    this.categoriasSeleccionadas.push(categoria);
  } else {
    this.categoriasSeleccionadas.splice(index, 1);
  }
  this.aplicarFiltros();
}


  toggleDificultadFiltro(dificultad: 'Fácil' | 'Media' | 'Difícil'): void {
    this.dificultadSeleccionada = this.dificultadSeleccionada === dificultad ? null : dificultad;
    this.aplicarFiltros();
  }
}