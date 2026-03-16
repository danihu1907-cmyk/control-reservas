// MODELO DE RESERVA — EQUIVALENTE A OrdenProduccion PERO PARA EL DOMINIO DE SALAS

import { Sala } from './sala.model';

export class Reserva {
  mensaje: string = '';

  constructor(
    public idReserva: number,
    public nombreUsuario: string,
    public sala: Sala, // OBJETO SALA ASOCIADO A ESTA RESERVA
    public fecha: string, // FORMATO: 'YYYY-MM-DD'
    public horaInicio: string, // FORMATO: 'HH:mm'
    public horaFin: string, // FORMATO: 'HH:mm'
  ) {}

  // VALIDA TODAS LAS REGLAS DE NEGOCIO ANTES DE CONFIRMAR LA RESERVA
  validar(): void {
    // REGLA 1 — LA HORA DE INICIO DEBE SER ANTERIOR A LA HORA DE FIN
    if (this.horaInicio >= this.horaFin) {
      throw new Error('La hora de inicio debe ser anterior a la hora de fin.');
    }

    // REGLA 2 — NO SE PERMITEN RESERVAS FUERA DEL HORARIO LABORAL (08:00 - 18:00)
    const HORA_APERTURA = '08:00';
    const HORA_CIERRE = '18:00';

    if (this.horaInicio < HORA_APERTURA || this.horaFin > HORA_CIERRE) {
      throw new Error('Las reservas solo se permiten en horario laboral (08:00 - 18:00).');
    }

    // REGLA 3 — LA SALA DEBE ESTAR DISPONIBLE PARA PODER RESERVARSE
    if (!this.sala.disponible) {
      throw new Error(`La sala "${this.sala.nombreSala}" no está disponible para reservar.`);
    }

    // REGLA 4 — LA SALA NO PUEDE ESTAR EN MANTENIMIENTO
    if (this.sala.enMantenimiento) {
      throw new Error(`La sala "${this.sala.nombreSala}" está en mantenimiento.`);
    }
  }

  // CALCULA LA DURACIÓN DE LA RESERVA EN MINUTOS
  obtenerDuracionMinutos(): number {
    const [hIni, mIni] = this.horaInicio.split(':').map(Number);
    const [hFin, mFin] = this.horaFin.split(':').map(Number);
    return hFin * 60 + mFin - (hIni * 60 + mIni);
  }
}
