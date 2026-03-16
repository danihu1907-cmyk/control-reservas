// SERVICIO DE SALAS — REINGENIERÍA DEL OrdenService
// GESTIONA LOS ARREGLOS DE SALAS Y RESERVAS EN MEMORIA

import { Injectable } from '@angular/core';
import { Sala } from '../app/models/sala.model';
import { Reserva } from '../app/models/reserva.model';

@Injectable({
  providedIn: 'root',
})
export class SalaService {
  // CATÁLOGO DE SALAS PRECARGADAS EN MEMORIA
  private salas: Sala[] = [
    new Sala(1, 'Sala Ejecutiva A', 10, 'Piso 1', false, true),
    new Sala(2, 'Sala de Juntas B', 20, 'Piso 2', false, true),
    new Sala(3, 'Sala de Cómputo', 15, 'Piso 3', true, false), // EN MANTENIMIENTO
    new Sala(4, 'Sala Pequeña C', 5, 'Piso 1', false, true),
  ];

  // ARREGLO DE RESERVAS REGISTRADAS EN MEMORIA
  private reservas: Reserva[] = [];

  // CONTADOR PARA GENERAR IDs ÚNICOS DE RESERVA
  private nextIdReserva: number = 1;

  // DEVUELVE EL LISTADO DE TODAS LAS SALAS
  getSalas(): Sala[] {
    return this.salas;
  }

  // DEVUELVE EL LISTADO DE TODAS LAS RESERVAS
  getReservas(): Reserva[] {
    return this.reservas;
  }

  // CREA Y VALIDA UNA NUEVA RESERVA, SI FALLA LANZA UN ERROR
  agregarReserva(
    nombreUsuario: string,
    sala: Sala,
    fecha: string,
    horaInicio: string,
    horaFin: string,
  ): void {
    const reserva = new Reserva(
      this.nextIdReserva++,
      nombreUsuario,
      sala,
      fecha,
      horaInicio,
      horaFin,
    );

    // SI ALGUNA REGLA DE NEGOCIO FALLA SE LANZA UN ERROR CON TRY-CATCH EN EL COMPONENTE
    reserva.validar();

    this.reservas.push(reserva);
  }

  // ELIMINA UNA RESERVA DEL ARREGLO POR SU ID
  cancelarReserva(idReserva: number): void {
    const index = this.reservas.findIndex((r) => r.idReserva === idReserva);
    if (index === -1) {
      throw new Error('No se encontró la reserva a cancelar.');
    }
    this.reservas.splice(index, 1);
  }
}
