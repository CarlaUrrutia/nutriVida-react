# Plan de Pruebas - NutriVida

Pruebas unitarias del frontend hechas con **Vitest** + **React Testing Library** (`jsdom`), siguiendo el patrón **AAA (Arrange - Act - Assert)** visto en clase.

Se cubren validaciones y envío en **Registro** (`src/views/Registro.test.jsx`) y renderizado/interacción DOM en **TarjetaProducto** (`src/components/TarjetaProducto.test.jsx`), además del seguimiento formal completo (65 casos) en `Plan_de_Pruebas_NutriVida.xlsx`.

## Cómo correrlas

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
npm run test -- --run
```

## Casos cubiertos en `Registro.test.jsx` (12 pruebas)

| # | Caso | Qué se prueba | Resultado esperado |
|---|------|----------------|---------------------|
| 1 | Escribir nombre | Input controlado de Nombre | Actualiza el valor ingresado |
| 2 | Escribir apellido | Input controlado de Apellido | Actualiza el valor ingresado |
| 3 | Escribir RUT | Input controlado de RUT | Actualiza el valor ingresado |
| 4 | Escribir correo | Input controlado de Correo electrónico | Actualiza el valor ingresado |
| 5 | Escribir contraseña | Input controlado de Contraseña | Actualiza el valor ingresado |
| 6 | Confirmar contraseña | Input controlado de Confirmar Contraseña | Actualiza el valor ingresado |
| 7 | Fecha de nacimiento | Input controlado de Fecha de nacimiento | Actualiza el valor ingresado |
| 8 | Seleccionar objetivo | Select de Objetivo Nutricional | Actualiza la opción elegida |
| 9 | Nombre vacío | Enviar el formulario sin nombre | Alerta `"El nombre esta vacio!"` y mensaje en formulario |
| 10 | Contraseñas distintas | Contraseña y confirmación no coinciden | Alerta `"Las contraseñas no coinciden"` |
| 11 | Correo no permitido | Correo fuera de `@gmail.com`/`@outlook.com`/`@duocuc.cl` | Alerta de correo inválido |
| 12 | Registro exitoso | Todos los campos válidos (con `AuthService` mockeado) | Alerta `"Registro exitoso!"` |

## Casos cubiertos en `TarjetaProducto.test.jsx` (4 pruebas)

| # | Caso | Qué se prueba | Resultado esperado |
|---|------|----------------|---------------------|
| 1 | Renderizado | Nombre, descripción y precio en CLP | Textos visibles en el DOM (`$25.000`) |
| 2 | Navegación a detalle | Botón/enlace "Ver Detalle" | Atributo `href="/producto/1"` |
| 3 | Agregar al carrito | Click en "Agregar al Carrito" | Muestra Toast `"¡Agregado al carrito!"` |
| 4 | Favorito con sesión `USER` | Click en botón de favorito | Cambia a estado activo (`Quitar de favoritos`) |

## Resultado

* Ejecución `npm run test -- --run`: **2 archivos de prueba, 16 pruebas unitarias ejecutadas, 16 aprobadas (0 fallidas)**.
