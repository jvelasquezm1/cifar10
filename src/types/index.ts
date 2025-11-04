export interface Prediction {
  clase: string;
  confianza: string;
  confianza_raw: number;
  indice_clase: number;
}

export interface ImageInfo {
  nombre: string;
  formato: string;
  dimensiones_originales: [number, number];
  dimensiones_procesadas: [number, number];
}

export interface ApiResponse {
  success: boolean;
  prediccion: Prediction;
  todas_las_probabilidades: Record<string, number>;
  top_3: [string, number][];
  imagen_info: ImageInfo;
  error?: string;
}
