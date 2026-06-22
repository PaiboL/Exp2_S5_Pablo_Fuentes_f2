# Ludoteca Central Angular — Semana 5

Proyecto desarrollado para **DSY2202 - Desarrollo Full Stack II**.

Esta versión continúa el mismo caso trabajado en semanas anteriores: **Ludoteca Central**, una tienda FrontEnd de juegos de mesa. La Semana 5 fortalece el proyecto Angular de Semana 4 incorporando **formularios reactivos, validaciones, eventos y pruebas unitarias con Jasmine/Karma**.

## Tecnologías

- Angular 21
- TypeScript
- Bootstrap 5
- Reactive Forms
- Jasmine
- Karma
- LocalStorage / SessionStorage para simulación FrontEnd

## Funcionalidades principales

- Inicio y navegación por rutas Angular.
- Catálogo de juegos de mesa.
- Categorías: Estrategia, Familiares, Cartas y Fiesta.
- Detalle dinámico de producto con `/producto/:id`.
- Registro de usuario con formulario reactivo.
- Login con formulario reactivo.
- Recuperación de contraseña con formulario reactivo.
- Modificación de perfil con formulario reactivo.
- Panel administrador con formulario reactivo para productos.
- Carrito y compras simuladas.
- Roles: cliente y administrador.
- Guard de rutas para pantallas privadas.
- Pruebas unitarias en archivos `.spec.ts`.

## Validaciones implementadas

En el registro se consideran las validaciones solicitadas para Semana 5:

- Campos obligatorios, excepto dirección de despacho.
- Correo con formato válido.
- Contraseñas iguales.
- Contraseña entre 6 y 18 caracteres.
- Contraseña con al menos una mayúscula.
- Contraseña con al menos un número.
- Edad mínima de 13 años.
- Botón Enviar.
- Botón Limpiar.

## Pruebas unitarias

Se incorporaron pruebas unitarias para comprobar reglas reales del FrontEnd:

- Formulario vacío inválido.
- Correo inválido.
- Contraseña sin número.
- Contraseña sin mayúscula.
- Contraseñas distintas.
- Edad menor a 13 años.
- Formulario válido con datos correctos.
- Método limpiar.
- Servicio de validaciones.


## Usuarios demo

Administrador:

```text
admin@ludoteca.cl
Admin123*
```

Cliente:

```text
cliente@ludoteca.cl
Cliente123*
```

