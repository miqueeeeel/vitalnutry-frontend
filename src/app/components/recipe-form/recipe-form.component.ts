import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RecetaService } from '../../services/receta.service';
import { Recetas } from '../../models/receta.model';

@Component({
  selector: 'app-recipe-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './recipe-form.component.html',
  styleUrls: ['./recipe-form.component.css']
})
export class RecipeFormComponent implements OnInit {
  recipeForm: FormGroup;
  loading = false;
  error: string | null = null;

  categorias = [
    { id: 'desayunos', nombre: 'Desayunos' },
    { id: 'almuerzos', nombre: 'Almuerzos' },
    { id: 'cenas', nombre: 'Cenas' },
    { id: 'postres', nombre: 'Postres' },
    { id: 'snacks', nombre: 'Snacks' }
  ];

  dificultades = [
    { id: 'Fácil', nombre: 'Fácil' },
    { id: 'Medio', nombre: 'Medio' },
    { id: 'Difícil', nombre: 'Difícil' }
  ];

  constructor(
    private fb: FormBuilder,
    private recetaService: RecetaService,
    private router: Router
  ) {
    this.recipeForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      categoria: ['', Validators.required],
      dificultad: ['', Validators.required],
      tiempoTotal: ['', [Validators.required, Validators.min(1)]],
      imagenUrl: ['', Validators.required],
      ingredientes: this.fb.array([]),
      instrucciones: this.fb.array([]),
      etiquetas: this.fb.array([])
    });
  }

  ngOnInit(): void {
    // Inicializar con un ingrediente y una instrucción vacíos
    this.agregarIngrediente();
    this.agregarInstruccion();
  }

  agregarIngrediente(): void {
    const ingrediente = this.fb.group({
      nombre: ['', Validators.required],
      cantidad: ['', [Validators.required, Validators.min(0)]],
      unidad: ['', Validators.required]
    });
    this.ingredientes.push(ingrediente);
  }

  agregarInstruccion(): void {
    const instruccion = this.fb.control('', Validators.required);
    this.instrucciones.push(instruccion);
  }

  agregarEtiqueta(): void {
    const etiqueta = this.fb.control('', Validators.required);
    this.etiquetas.push(etiqueta);
  }

  eliminarIngrediente(index: number): void {
    this.ingredientes.removeAt(index);
  }

  eliminarInstruccion(index: number): void {
    this.instrucciones.removeAt(index);
  }

  eliminarEtiqueta(index: number): void {
    this.etiquetas.removeAt(index);
  }

  onSubmit(): void {
    if (this.recipeForm.valid) {
      this.loading = true;
      this.error = null;

      const nuevaReceta: Recetas = {
        ...this.recipeForm.value,
        fechaCreacion: new Date(),
        autorNombre: 'Usuario Actual', // Esto debería venir del servicio de autenticación
        likes: false
      };

      this.recetaService.createReceta(nuevaReceta).subscribe({
        next: (receta) => {
          this.loading = false;
          this.router.navigate(['/recetas', receta.id]);
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Error al crear la receta. Por favor, inténtalo de nuevo.';
          console.error('Error al crear la receta:', error);
        }
      });
    }
  }

  // Getters para acceder a los FormArrays
  get ingredientes() {
    return this.recipeForm.get('ingredientes') as any;
  }

  get instrucciones() {
    return this.recipeForm.get('instrucciones') as any;
  }

  get etiquetas() {
    return this.recipeForm.get('etiquetas') as any;
  }
} 