// MODELO DE SALA DE REUNIÓN — REINGENIERÍA DEL MODELO OrdenProduccion

export class Sala {
  mensaje: string = '';

  constructor(
    public idSala: number,
    public nombreSala: string,
    public capacidad: number, // NÚMERO MÁXIMO DE PERSONAS QUE ADMITE LA SALA
    public ubicacion: string, // PISO O ÁREA DONDE SE ENCUENTRA LA SALA
    public enMantenimiento: boolean = false, // SI ESTÁ EN MANTENIMIENTO NO PUEDE RESERVARSE
    public disponible: boolean = true, // INDICA SI LA SALA ESTÁ DISPONIBLE PARA RESERVAR
  ) {}

  // VERIFICA SI LA SALA PUEDE SER RESERVADA
  puedeReservarse(): boolean {
    return this.disponible && !this.enMantenimiento;
  }

  // REGLA 1 — LA CAPACIDAD DEBE SER MAYOR A 0
  validarCapacidad(): void {
    if (this.capacidad <= 0) {
      throw new Error('La capacidad de la sala debe ser mayor a 0.');
    }
  }

  // REGLA 2 — SI ESTÁ EN MANTENIMIENTO SE MARCA COMO NO DISPONIBLE
  aplicarMantenimiento(): void {
    if (this.enMantenimiento) {
      this.disponible = false;
      throw new Error(`La sala "${this.nombreSala}" está en mantenimiento y no puede reservarse.`);
    }
  }

  // DEVUELVE EL ESTADO LEGIBLE DE LA SALA PARA MOSTRARLO EN LA VISTA
  obtenerEstado(): string {
    if (this.enMantenimiento) return 'En mantenimiento';
    return this.disponible ? 'Disponible' : 'No disponible';
  }
}
