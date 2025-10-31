export interface Reserva {
  id?: number;
  habitacionId: number;
  usuarioId: number;
  fechaReserva: string;
  estado: string; // por ejemplo: "Pendiente", "Confirmada"
}

