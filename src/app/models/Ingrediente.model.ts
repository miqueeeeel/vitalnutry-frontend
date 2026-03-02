import { InfoNutricional } from "./Info-nutricional.interface";

export interface Ingrediente {
  id: number;
  subgrupoId: number;
  nombre: string;
  codigo: string;
  precioAproximado: number | null;
  unidadMedida: string | null;
  infoNutricional?: InfoNutricional;
}
  