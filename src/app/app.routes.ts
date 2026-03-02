import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RecipeListComponent } from './components/recipe-list/recipe-list.component';
import { RecipeDetailComponent } from './components/recipe-detail/recipe-detail.component';
import { GruposComponent } from './components/grupos/grupos.component';
import { BuscarAlimentosComponent } from './components/buscar-alimentos/buscar-alimentos.component';
import { CrearRecetaComponent } from './components/crear-receta/crear-receta.component';
import { RecipeFormComponent } from './components/recipe-form/recipe-form.component';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'recetas', component: RecipeListComponent },
  { path: 'recetas/nueva', component: RecipeFormComponent },
  { path: 'recetas/:id', component: RecipeDetailComponent },
  { path: 'plan-de-comida', component: RecipeListComponent },
  { path: 'categorias', component: RecipeListComponent },
  { path: 'categoria/:id', component: RecipeListComponent },
  { path: 'nuevas', component: RecipeListComponent },
  { path: 'populares', component: RecipeListComponent },
  { path: 'grupos', component: GruposComponent },
  { path: 'buscar-alimentos', component: BuscarAlimentosComponent },
  { path: 'crear-receta', component: CrearRecetaComponent },
  {path: 'login', component: LoginComponent},
  {path: 'registro', component: RegistroComponent}, // Usar el mismo componente de login para registro 

  { path: '**', redirectTo: '' }
];