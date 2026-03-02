import { Ingrediente } from "./Ingrediente.model";

export interface RecetaIngredientes{
    id: number;
    recetaId: number;
    ingredienteId: number;
    cantidad: number;
    precioTotal: number;
    ingrediente?: Ingrediente;
}