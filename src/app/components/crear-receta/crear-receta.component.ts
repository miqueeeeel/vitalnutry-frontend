import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { API_CONFIG } from '../../config/api.config';
import { RecetaService } from '../../services/receta.service';
import { Recetas, IngredienteReceta } from '../../models/receta.model';
import { Ingrediente } from '../../models/Ingrediente.model';
import { CategoriasService } from '../../services/categorias.service';
import { IngredientesService } from '../../services/ingredientes.service';
import { Categorias } from '../../models/categorias.interface';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-crear-receta',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, MatSelectModule],
  templateUrl: './crear-receta.component.html',
  styleUrls: ['./crear-receta.component.css']
})
export class CrearRecetaComponent implements OnInit {
  mostrarDetectados = true;

  recetaForm: FormGroup;
  categorias: Categorias[] = [];
  ingredientes: Ingrediente[] = [];
  filteredIngredientes: any[] = [];
  loading = false;
  error: string | null = null;
  dificultades: string[] = ['Fácil', 'Media', 'Difícil'];
  ingredientesDetectados: Ingrediente[] = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private recetaService: RecetaService,
    private categoriasService: CategoriasService,
    private ingredientesService: IngredientesService
  ) {
    this.recetaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      categorias: [[], Validators.required],
      dificultad: ['', Validators.required],
      tiempo_preparacion: ['', [Validators.required, Validators.min(1)]],
      porciones: ['', [Validators.required, Validators.min(1)]],
      imagenUrl: [''],
      ingredientes: this.fb.array([]),
      instrucciones: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.cargarDatosIniciales();
    this.addIngrediente();
    this.addInstruccion();
  }

  cargarDatosIniciales(): void {
    this.loading = true;
    Promise.all([
      this.categoriasService.getCategorias().toPromise(),
      this.ingredientesService.getIngredientes().toPromise()
    ]).then(([categorias, ingredientes]) => {
      this.categorias = categorias || [];
      this.ingredientes = ingredientes || [];
      this.loading = false;
    }).catch(error => {
      this.error = 'Error al cargar los datos iniciales';
      this.loading = false;
      console.error('Error:', error);
    });
  }

  get ingredientesFormArray() {
    return this.recetaForm.get('ingredientes') as FormArray;
  }

  get instruccionesFormArray() {
    return this.recetaForm.get('instrucciones') as FormArray;
  }

  addIngrediente(): void {
    const ingredienteForm = this.fb.group({
      ingrediente_id: ['', Validators.required],
      cantidad: ['', [Validators.required, Validators.min(0.1)]],
    });
  
    this.ingredientesFormArray.push(ingredienteForm);
    this.filteredIngredientes.push(this.ingredientes); // Inicialmente, todos
  
    // Autocomplete dinámico
    const index = this.ingredientesFormArray.length - 1;
    ingredienteForm.get('ingrediente_id')?.valueChanges.subscribe(value => {
      const texto = typeof value === 'string'
        ? value.toLowerCase()
        : this.displayIngrediente(value)?.toLowerCase() || '';
  
      this.filteredIngredientes[index] = this.ingredientes.filter(ing =>
        ing.nombre.toLowerCase().includes(texto)
      );
    });
  }
  

  private _filterIngredientes(value: string): Ingrediente[] {
    const filterValue = value.toLowerCase();
  
    const yaSeleccionados = this.ingredientesFormArray.value
      .map((item: any) => item.ingrediente_id)
      .filter((id: number | null) => id !== null);
  
    return this.ingredientes
      .filter(ing =>
        ing.nombre.toLowerCase().includes(filterValue) &&
        !yaSeleccionados.includes(ing.id)
      );
  }
  

  removeIngrediente(index: number): void {
    this.ingredientesFormArray.removeAt(index);
  }

  addInstruccion(): void {
    const instruccionForm = this.fb.control('', Validators.required);
    this.instruccionesFormArray.push(instruccionForm);
  }

  removeInstruccion(index: number): void {
    this.instruccionesFormArray.removeAt(index);
  }

  onSubmit(): void {
    if (this.recetaForm.valid) {
      this.loading = true;
      this.error = null;

      // Mapeo de dificultad a minúsculas
      let dificultad = this.recetaForm.value.dificultad;
      if (typeof dificultad === 'string') {
        dificultad = dificultad.toLowerCase();
      }

      // Mapeo de ingredientes
      const recetaIngredientes = this.ingredientesFormArray.value.map((item: any) => ({
        ingredienteId: item.ingrediente_id,
        cantidad: Number(item.cantidad),
        unidad: item.unidad
      }));

      const usuarioId = localStorage.getItem('usuarioId');
      const recetaData: Partial<Recetas>  = {
        usuarioId: Number(usuarioId),
        titulo: this.recetaForm.value.nombre,
        descripcion: this.recetaForm.value.descripcion,
        tiempoTotal: Number(this.recetaForm.value.tiempo_preparacion),
        dificultad: dificultad,
        pasos: this.instruccionesFormArray.value.map((paso: string) => paso).join('\n'),
        fechaCreacion: new Date().toISOString(),
        categorias: this.recetaForm.value.categorias.map((id: number) => {
          const categoria = this.categorias.find(c => c.id === id);
          return { id: categoria?.id, nombre: categoria?.nombre };
        }),      
        recetaIngredientes: recetaIngredientes,
        porcion: Number(this.recetaForm.value.porciones),
        url: this.recetaForm.value.imagenUrl
      };

      this.recetaService.createReceta(recetaData).subscribe({
        next: (response) => {
          this.loading = false;
          this.router.navigate(['/recetas', response.id]);
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Error al crear la receta. Por favor, inténtalo de nuevo.';
          console.error('Error al crear la receta:', error);
        }
      });
    } else {
      Object.keys(this.recetaForm.controls).forEach(key => {
        const control = this.recetaForm.get(key);
        control?.markAsTouched();
      });
    }
  }


  detectarIngredientesEnPasos(pasos: string): Ingrediente[] {
  const texto = pasos.toLowerCase();
  const palabras = texto.split(/[\s,.;:()\n\r]+/); // separa palabras
  const palabrasClave = palabras.filter(p =>
    p.length >=3 && !['de', 'en', 'con', 'por', 'para', 'una' , 'las', 'los', 'del', 'y'].includes(p)
  );

  const encontrados: Ingrediente[] = [];

  for (const ing of this.ingredientes) {
    const nombre = ing.nombre.toLowerCase();

    const coincide = palabrasClave.some(palabra =>
      nombre.includes(palabra)
    );

    if (coincide && !encontrados.find(e => e.id === ing.id)) {
      encontrados.push(ing);
    }
  }

  return encontrados;
}


  agregarIngredienteDetectado(ing: Ingrediente) {
    // Evita duplicados
    const yaExiste = this.ingredientesFormArray.value.some((item: any) => item.ingrediente_id === ing.id);
    if (!yaExiste) {
      const ingredienteForm = this.fb.group({
        ingrediente_id: [ing.id, Validators.required],
        cantidad: ['', [Validators.required, Validators.min(0.1)]],
      });
      this.ingredientesFormArray.push(ingredienteForm);
      this.filteredIngredientes.push(this.ingredientes);
      const index = this.ingredientesFormArray.length;
this.filteredIngredientes[index] = this.ingredientes;

ingredienteForm.get('ingrediente_id')?.valueChanges.subscribe(value => {
  const valorTexto = typeof value === 'string'
    ? value
    : this.displayIngrediente(value ?? -1); // Si es null, pasamos -1 que no matcheará con ningún ingrediente

  this.filteredIngredientes[this.ingredientesFormArray.length - 1] =
    this._filterIngredientes(valorTexto.toLowerCase());
});

    }
  }
  displayIngrediente = (id: number | null): string => {
    if (id == null) return '';
    const ing = this.ingredientes.find(ing => ing.id === id);
    return ing ? ing.nombre : '';
  };
}