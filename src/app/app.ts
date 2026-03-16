import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/* IMPORTACIONES DEL DOMINIO DE PRODUCCIÓN, YA NO SE USAN
import { OrdenService } from '../services/orden.service';
import { OrdenProduccion } from './models/orden-produccion.model';
*/
import { SalaService } from '../services/sala.service';
import { Sala } from './models/sala.model';
import { Reserva } from './models/reserva.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  /* VARIABLES DEL DOMINIO DE PRODUCCIÓN, YA NO SE USAN
  ordenes: OrdenProduccion[] = [];
  nuevaCantidad = 0;
  */

  // ARREGLOS DE SALAS Y RESERVAS EN MEMORIA
  salas: Sala[] = [];
  reservas: Reserva[] = [];

  // MENSAJE GLOBAL PARA MOSTRAR ÉXITO O ERROR EN LA VISTA
  mensajeGlobal: string = '';
  esError: boolean = false;

  // CAMPOS DEL FORMULARIO CON TWO-WAY BINDING
  nombreUsuario: string = '';
  salaSeleccionada: Sala | null = null;
  fecha: string = '';
  horaInicio: string = '';
  horaFin: string = '';

  /* CONSTRUCTOR CON SERVICIO DE ÓRDENES, YA NO SE USA
  constructor(private ordenService: OrdenService) {
    this.ordenes = this.ordenService.getOrdenes();
  }
  */
  constructor(private salaService: SalaService) {
    this.salas = this.salaService.getSalas();
    this.reservas = this.salaService.getReservas();
  }

  /* MÉTODO PARA INICIAR UNA ORDEN DE PRODUCCIÓN, YA NO SE USA
  iniciar(orden: OrdenProduccion) {
    orden.mensaje = '';
    try {
      this.ordenService.iniciarOrden(orden);
      orden.mensaje = 'Orden iniciada correctamente';
    } catch (error: any) {
      orden.mensaje = error.message;
    }
  }
  */

  // MÉTODO PARA REGISTRAR UNA NUEVA RESERVA CON VALIDACIONES
  agregarReserva(): void {
    this.mensajeGlobal = '';
    try {
      if (!this.salaSeleccionada) {
        throw new Error('Debes seleccionar una sala.');
      }
      this.salaService.agregarReserva(
        this.nombreUsuario,
        this.salaSeleccionada,
        this.fecha,
        this.horaInicio,
        this.horaFin,
      );
      this.reservas = this.salaService.getReservas();
      this.esError = false;
      this.mensajeGlobal = '¡Reserva registrada correctamente!';
      this.limpiarFormulario();
    } catch (error: any) {
      this.esError = true;
      this.mensajeGlobal = error.message;
    }
  }

  /* MÉTODO PARA FINALIZAR UNA ORDEN DE PRODUCCIÓN, YA NO SE USA
  finalizar(orden: OrdenProduccion) {
    orden.mensaje = '';
    try {
      this.ordenService.finalizarOrden(orden);
      orden.mensaje = 'Orden finalizada correctamente';
    } catch (error: any) {
      orden.mensaje = error.message;
    }
  }
  */

  // MÉTODO PARA CANCELAR UNA RESERVA POR SU ID
  cancelarReserva(idReserva: number): void {
    this.mensajeGlobal = '';
    try {
      this.salaService.cancelarReserva(idReserva);
      this.reservas = this.salaService.getReservas();
      this.esError = false;
      this.mensajeGlobal = 'Reserva cancelada correctamente.';
    } catch (error: any) {
      this.esError = true;
      this.mensajeGlobal = error.message;
    }
  }

  // LIMPIA EL FORMULARIO DESPUÉS DE REGISTRAR UNA RESERVA
  limpiarFormulario(): void {
    this.nombreUsuario = '';
    this.salaSeleccionada = null;
    this.fecha = '';
    this.horaInicio = '';
    this.horaFin = '';
  }
}
