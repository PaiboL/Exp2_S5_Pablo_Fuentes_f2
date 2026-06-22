import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ResultadoClave, ValidacionesService } from '../../services/validaciones.service';
import { camposIgualesValidator, claveSeguraValidator, edadMinimaValidator } from '../../validators/formulario.validators';

interface DatosRegistro {
  nombreCompleto: string;
  nombreUsuario: string;
  correo: string;
  fechaNacimiento: string;
  direccion: string;
  clave: string;
  repetirClave: string;
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  registroForm: FormGroup;
  enviado = false;
  mensaje = '';
  errores: string[] = [];
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    public validaciones: ValidacionesService
  ) {
    this.registroForm = this.fb.group(
      {
        nombreCompleto: ['', [Validators.required, Validators.minLength(4)]],
        nombreUsuario: ['', [Validators.required, Validators.minLength(4)]],
        correo: ['', [Validators.required, Validators.email]],
        fechaNacimiento: ['', [Validators.required, edadMinimaValidator(13)]],
        direccion: [''],
        clave: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18), claveSeguraValidator()]],
        repetirClave: ['', [Validators.required]]
      },
      {
        validators: [camposIgualesValidator('clave', 'repetirClave', 'clavesNoCoinciden')]
      }
    );
  }

  get controles(): { [key: string]: AbstractControl } {
    return this.registroForm.controls;
  }

  get requisitosClave(): ResultadoClave {
    return this.validaciones.obtenerRequisitosClave(this.controles['clave']?.value || '');
  }

  campoInvalido(nombreCampo: string): boolean {
    const control = this.registroForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty || this.enviado);
  }

  errorClavesNoCoinciden(): boolean {
    const repetir = this.registroForm.get('repetirClave');
    return this.registroForm.hasError('clavesNoCoinciden') && !!repetir && (repetir.touched || repetir.dirty || this.enviado);
  }

  registrar(): void {
    this.enviado = true;
    this.mensaje = '';
    this.errores = [];
    this.tipoMensaje = '';

    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      this.mensaje = 'Revisa los datos del formulario.';
      this.tipoMensaje = 'danger';
      return;
    }

    const datos = this.registroForm.getRawValue() as DatosRegistro;
    const resultado = this.auth.registrar({
      nombreCompleto: datos.nombreCompleto.trim(),
      nombreUsuario: datos.nombreUsuario.trim(),
      correo: datos.correo.trim(),
      clave: datos.clave,
      fechaNacimiento: datos.fechaNacimiento,
      direccion: datos.direccion.trim()
    });

    this.mensaje = resultado.mensaje;
    this.errores = resultado.errores || [];
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';

    if (resultado.ok) {
      this.limpiar(false);
      setTimeout(() => this.router.navigate(['/login']), 900);
    }
  }

  limpiar(limpiarMensaje = true): void {
    this.registroForm.reset({
      nombreCompleto: '',
      nombreUsuario: '',
      correo: '',
      fechaNacimiento: '',
      direccion: '',
      clave: '',
      repetirClave: ''
    });
    this.enviado = false;
    if (limpiarMensaje) {
      this.mensaje = '';
      this.errores = [];
      this.tipoMensaje = '';
    }
  }

  claseRequisito(cumple: boolean): string {
    const clave = this.controles['clave']?.value || '';
    if (!clave) return 'text-muted';
    return cumple ? 'text-success' : 'text-danger';
  }
}
