export interface Comentario {
  id: number;
  comentario: string;
  fecha?: string;
  rating: number;       // 👈 AGREGA ESTA LÍNEA
  hotel_id: number;
  usuario_id: number;
}
