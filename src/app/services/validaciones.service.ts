import { Injectable } from '@angular/core';

export interface ResultadoClave {
  largoMinimo: boolean;
  largoMaximo: boolean;
  mayuscula: boolean;
  numero: boolean;
  especial: boolean;
  valida: boolean;
}

@Injectable({ providedIn: 'root' })
export class ValidacionesService {
  validarTexto(valor: string | null | undefined, minimo = 2): boolean {
    return String(valor || '').trim().length >= minimo;
  }

  validarCorreo(correo: string | null | undefined): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(correo || '').trim());
  }

  validarEdadMinima(fechaNacimiento: string | null | undefined, edadMinima = 13): boolean {
    if (!fechaNacimiento) return false;
    const nacimiento = new Date(fechaNacimiento);
    if (Number.isNaN(nacimiento.getTime())) return false;

    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
    return edad >= edadMinima;
  }

  validarClave(clave: string | null | undefined): string[] {
    const valor = String(clave || '');
    const errores: string[] = [];
    if (valor.length < 6) errores.push('Debe tener mínimo 6 caracteres.');
    if (valor.length > 18) errores.push('Debe tener máximo 18 caracteres.');
    if (!/[A-Z]/.test(valor)) errores.push('Debe incluir al menos una letra mayúscula.');
    if (!/[0-9]/.test(valor)) errores.push('Debe incluir al menos un número.');
    return errores;
  }

  obtenerRequisitosClave(clave: string | null | undefined): ResultadoClave {
    const valor = String(clave || '');
    const largoMinimo = valor.length >= 6;
    const largoMaximo = valor.length <= 18;
    const mayuscula = /[A-Z]/.test(valor);
    const numero = /[0-9]/.test(valor);
    const especial = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(valor);

    return {
      largoMinimo,
      largoMaximo,
      mayuscula,
      numero,
      especial,
      valida: largoMinimo && largoMaximo && mayuscula && numero
    };
  }

  validarNumeroPositivo(valor: number | string, permiteCero = false): boolean {
    const numero = Number(valor);
    if (Number.isNaN(numero)) return false;
    return permiteCero ? numero >= 0 : numero > 0;
  }
}
