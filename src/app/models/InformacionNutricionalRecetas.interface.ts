export interface InfoNutricionalReceta {
    id: number;
    receta_id: number;
    calorias: number;
    proteinas: number;
    carbohidratos: number;
    grasas: number;
    fibra: number;
    azucares: number;
    fecha_calculo: Date;
}