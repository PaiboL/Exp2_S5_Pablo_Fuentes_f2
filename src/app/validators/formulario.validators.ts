import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Valida que una contraseña contenga al menos una mayúscula y un número.
 * El largo se controla aparte con Validators.minLength y Validators.maxLength.
 */
export function claveSeguraValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = String(control.value || '');

    if (!valor) {
      return null;
    }

    const tieneMayuscula = /[A-Z]/.test(valor);
    const tieneNumero = /\d/.test(valor);

    return tieneMayuscula && tieneNumero
      ? null
      : { claveSegura: { mayuscula: tieneMayuscula, numero: tieneNumero } };
  };
}

/**
 * Valida edad mínima a partir de una fecha de nacimiento.
 */
export function edadMinimaValidator(edadMinima = 13): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const fechaNacimiento = control.value;

    if (!fechaNacimiento) {
      return null;
    }

    const nacimiento = new Date(fechaNacimiento);

    if (Number.isNaN(nacimiento.getTime())) {
      return { fechaInvalida: true };
    }

    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const diferenciaMes = hoy.getMonth() - nacimiento.getMonth();

    if (diferenciaMes < 0 || (diferenciaMes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad >= edadMinima ? null : { edadMinima: { requerida: edadMinima, actual: edad } };
  };
}

/**
 * Validador de grupo para comparar dos campos del mismo FormGroup.
 */
export function camposIgualesValidator(campoPrincipal: string, campoComparacion: string, nombreError = 'camposNoCoinciden'): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valorPrincipal = control.get(campoPrincipal)?.value;
    const valorComparacion = control.get(campoComparacion)?.value;

    if (!valorPrincipal || !valorComparacion) {
      return null;
    }

    return valorPrincipal === valorComparacion ? null : { [nombreError]: true };
  };
}
