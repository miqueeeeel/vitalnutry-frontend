import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IngredientesService } from '../../services/ingredientes.service';
import { Ingrediente } from '../../models/Ingrediente.model';

@Component({
  selector: 'app-buscar-alimentos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar-alimentos.component.html',
  styleUrls: ['./buscar-alimentos.component.css']
})
export class BuscarAlimentosComponent implements OnInit {
  searchTerm: string = '';
  ingredientes: Ingrediente[] = [];
  loading: boolean = false;

  constructor(private ingredientesService: IngredientesService) {}

  ngOnInit() {
    this.loadIngredientes();
  }

  onSearch() {
    if (this.searchTerm.length >= 2) {
      this.loadIngredientes();
    } else if (this.searchTerm.length === 0) {
      this.loadIngredientes();
    }
  }

  loadIngredientes() {
    this.loading = true;
    this.ingredientesService.getIngredientes(this.searchTerm).subscribe({
      next: (data) => {
        this.ingredientes = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar ingredientes:', error);
        this.loading = false;
      }
    });
  }
} 