# Proyecto Web - Front

Primera sesión del Taller Proyecto Web. En esta primera sesión nos centraremos en el Front-End.

![Frontend](./doc/frontend.svg)

## Documentación

Puedes encontrar la documentación de este proyecto en [este enlace](https://taller-threepoints-docs.netlify.app/docs/frontend/intro).

## Prototipo

Una versión interactiva del proyecto se puede encontrar en la [Página de Figma](https://www.figma.com/proto/3e43h8TrzwpjfKwXvFxZoP/Taller?page-id=144%3A51&node-id=147%3A3&viewport=254%2C48%2C0.21&scaling=min-zoom&starting-point-node-id=147%3A3).

Además, como se enseñará en el propio proyecto, podemos ver el prototipo final en [este link](https://taller-threepoints-1.netlify.app/)

## Setup

Para poner en marcha el proyecto tenemos que seguir los siguientes pasos:

1. Añadir los paquetes con ```npm install```

2. Crear una sesión de desarrollo con ```npm run start```

3. Si queremos la webapp compilada, solo tendremos que ejecutar ```npm run build```

## Proyecto

Los detalles del proyecto se pueden consultar en su [documentación oficial](https://taller-threepoints-docs.netlify.app).


## Tests

Este proyecto incluye tests unitarios para los siguientes hooks y contextos:

- **ProjectContext**: Verifica el estado inicial, la adición y eliminación de proyectos usando el contexto global.
- **useFetchData**: Prueba el estado inicial, la carga exitosa, el manejo de errores y la recarga de datos.

Todos los tests han pasado correctamente usando Jest y React Testing Library.

### ¿Cómo ejecutar los tests?

1. Instala las dependencias si no lo has hecho:
	```bash
	npm install
	```
2. Ejecuta los tests con:
	```bash
	npx jest
	```
	También puedes usar:
	```bash
	npm test
	```

Si los tests pasan, verás un resumen indicando que todas las pruebas han sido exitosas.

## Cypress E2E (End-to-End)

Este proyecto incluye tests E2E con Cypress para simular flujos completos de usuario en la aplicación real.

### Estructura de carpetas y archivos relevantes

- `cypress/e2e/` — Carpeta principal de tests E2E.
  - `auth/login.cy.ts` — Tests de autenticación y login.
  - `dashboard/dashboard.cy.ts` — Tests de la página de dashboard.
  - `flows/user-journey.cy.ts` — Test de flujo completo de usuario (navegación entre páginas).
  - `spec.cy.ts` — Test de ejemplo/template.
- `cypress/support/commands.ts` — Comandos personalizados de Cypress usados en los tests.
- `cypress/fixtures/` — Datos mock usados en los tests (por ejemplo, `aboutme.json`, `projects.json`).

### Comandos para ejecutar los tests E2E

1. **Instala las dependencias** (si no lo has hecho):
   ```bash
   npm install
   ```

2. **Modo interactivo (recomendado para principiantes):**
   Abre la interfaz gráfica de Cypress para ver y depurar los tests paso a paso:
   ```bash
   npm run cy:open
   ```
   - Se abrirá una ventana donde puedes seleccionar y ejecutar los tests manualmente.
   - Verás cada paso, el estado de la app y los resultados en tiempo real.

   **O bien, para que el servidor se levante automáticamente y luego se abra Cypress:**
   ```bash
   npm run test:e2e:open
   ```

3. **Modo headless (automático, sin interfaz):**
   Ejecuta todos los tests E2E automáticamente:
   ```bash
   npm run test:e2e
   ```

### Consejos para principiantes
- Usa siempre el modo interactivo (`npm run cy:open`) para aprender y depurar.
- Haz clic en cada test para ver los pasos y el estado de la app en cada momento.
- Si un test falla, revisa el mensaje de error y el DOM en la ventana de Cypress.
- Puedes modificar los tests en `cypress/e2e/` y ver los cambios en tiempo real.

¡Explora, rompe y aprende! Cypress es una herramienta muy visual y didáctica para entender cómo se comporta tu app bajo pruebas reales.
