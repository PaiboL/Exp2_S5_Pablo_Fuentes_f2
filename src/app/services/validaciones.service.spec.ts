import { ValidacionesService } from './validaciones.service';

describe('ValidacionesService - Semana 5', () => {
  let service: ValidacionesService;

  beforeEach(() => {
    service = new ValidacionesService();
  });

  it('debe aceptar un correo con formato válido', () => {
    expect(service.validarCorreo('estudiante@correo.cl')).toBeTrue();
  });

  it('debe rechazar un correo sin formato email', () => {
    expect(service.validarCorreo('correo-malo')).toBeFalse();
  });

  it('debe aceptar contraseña con largo correcto, mayúscula y número', () => {
    expect(service.validarClave('Clave123')).toEqual([]);
  });

  it('debe rechazar contraseña sin número', () => {
    const errores = service.validarClave('Claveabc');

    expect(errores.length).toBeGreaterThan(0);
    expect(errores).toContain('Debe incluir al menos un número.');
  });

  it('debe rechazar contraseña menor a 6 caracteres', () => {
    const errores = service.validarClave('Clv1');

    expect(errores).toContain('Debe tener mínimo 6 caracteres.');
  });

  it('debe validar edad mínima de 13 años', () => {
    expect(service.validarEdadMinima('2000-01-01', 13)).toBeTrue();
  });
});
