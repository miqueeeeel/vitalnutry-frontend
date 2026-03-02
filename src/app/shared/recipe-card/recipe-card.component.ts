import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Recetas } from '../../models/receta.model';


@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './recipe-card.component.html',
  styleUrls: ['./recipe-card.component.css']
})
export class RecipeCardComponent {
  @Input() receta!: Recetas;
  @Output() like = new EventEmitter<number>();
  @Output() verDetalle = new EventEmitter<number>();

  onCardClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
  
    // Evita que se propague si se hace clic en el botón de like
    if (target.closest('.heart-btn')) return;
  
    this.verDetalle.emit(this.receta.id);
  }
  
  onLikeClick(event: MouseEvent): void {
    event.stopPropagation(); // ¡muy importante!
    this.like.emit(this.receta.id);
  }
  
}