import { Categorias } from "./categorias.interface";
import { InfoNutricionalReceta } from "./InformacionNutricionalRecetas.interface";
import { Ingrediente } from "./Ingrediente.model";
import { RecetaIngredientes } from "./recetaIngredientes.interface";
import { Usuarios } from "./usuario.interface";

export interface Recetas {
    id: number;
    usuarioId: number;
    titulo: string;
    descripcion: string | null;
    tiempoTotal: number;
    dificultad: 'Fácil' | 'Media' | 'Difícil';
    pasos: string;
    likes: number | null;
    dislikes: number | null;
    fechaCreacion: Date | string | null;
    url?: string;
    categoria?: string;
    etiquetas?: string[];
    porcion: number;
    infoNutricionalRecetas: InfoNutricionalReceta[];
    categorias: Categorias[];
    recetaIngredientes: RecetaIngredientes[];
    usuario: Usuarios;
}

export interface IngredienteReceta {
    ingrediente_id: number;
    cantidad: number;
    unidad: string;
} 