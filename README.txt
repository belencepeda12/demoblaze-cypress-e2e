================================================================================
  PRUEBAS E2E AUTOMATIZADAS - DEMOBLAZE
================================================================================

DESCRIPCIÓN DEL PROYECTO
-------------------------
Este proyecto contiene pruebas automatizadas End-to-End (E2E) para el flujo
completo de compra en el sitio web DemoBlaze (https://www.demoblaze.com/).

Las pruebas están desarrolladas utilizando Cypress.io con TypeScript y siguen
el patrón de diseño Page Object Model (POM) para mantener el código organizado,
reutilizable y fácil de mantener.


FLUJO DE PRUEBA PRINCIPAL
--------------------------
El test automatiza el siguiente flujo de compra:

1. AGREGAR DOS PRODUCTOS AL CARRITO
   - Se navega a la categoría "Phones"
   - Se selecciona y agrega "Samsung galaxy s6" al carrito
   - Se regresa a la página principal
   - Se navega a la categoría "Laptops"
   - Se selecciona y agrega "Sony vaio i5" al carrito

2. VISUALIZAR EL CARRITO
   - Se navega al carrito de compras
   - Se verifica que ambos productos estén presentes
   - Se verifica el precio total

3. COMPLETAR FORMULARIO DE COMPRA
   - Se hace clic en "Place Order"
   - Se completan todos los campos requeridos:
     * Nombre: Juan Pérez
     * País: México
     * Ciudad: Ciudad de México
     * Tarjeta de crédito: 4532123456789012
     * Mes: 12
     * Año: 2026

4. FINALIZAR LA COMPRA
   - Se hace clic en "Purchase"
   - Se verifica el mensaje de confirmación exitosa
   - Se validan los detalles de la compra (ID, monto, tarjeta, nombre, fecha)


ESTRUCTURA DEL PROYECTO
------------------------
demoblaze-cypress-e2e/
│
├── cypress/
│   ├── e2e/
│   │   └── flujo-compra.cy.ts          # Prueba principal del flujo de compra
│   │
│   ├── pages/                          # Page Object Model
│   │   ├── HomePage.ts                 # Página principal
│   │   ├── ProductPage.ts              # Página de detalle de producto
│   │   ├── CartPage.ts                 # Página del carrito
│   │   └── CheckoutPage.ts             # Página de checkout/formulario
│   │
│   ├── support/
│   │   ├── e2e.ts                      # Configuración global de Cypress
│   │   └── commands.ts                 # Comandos personalizados
│   │
│   ├── screenshots/                    # Capturas de pantalla (auto-generadas)
│   └── videos/                         # Videos de ejecución (auto-generados)
│
├── cypress.config.ts                   # Configuración de Cypress
├── tsconfig.json                       # Configuración de TypeScript
├── package.json                        # Dependencias y scripts
├── .gitignore                          # Archivos ignorados por Git
├── README.txt                          # Este archivo
└── CONCLUSIONES.txt                    # Análisis y conclusiones del proyecto

INSTALACIÓN
-----------
1. Clonar o descargar el proyecto

2. Abrir una terminal en la carpeta del proyecto

3. Instalar las dependencias:
   npm install


EJECUCIÓN DE LAS PRUEBAS
-------------------------

Opción 1: Modo Interactivo (Interfaz Gráfica de Cypress)
   npm run cypress:open

   Esto abrirá la interfaz gráfica de Cypress donde puedes:
   - Seleccionar el navegador
   - Ver las pruebas disponibles
   - Ejecutar pruebas individuales
   - Ver la ejecución en tiempo real


Opción 2: Modo Headless (Sin Interfaz Gráfica)
   npm test
   o
   npm run cypress:run

   Esto ejecutará todas las pruebas en modo headless y generará:
   - Videos de la ejecución
   - Capturas de pantalla en caso de fallos


Opción 3: Modo Headed (Con Navegador Visible)
   npm run test:headed


Opción 4: Ejecutar en un navegador específico
   npm run test:chrome
   npm run test:firefox


Opción 5: Ejecutar una prueba específica
   npm run test:spec cypress/e2e/flujo-compra.cy.ts

RESULTADOS DE LAS PRUEBAS
--------------------------
Después de ejecutar las pruebas, podrás encontrar:

1. VIDEOS (cypress/videos/)
   - Se graba un video completo de cada ejecución de prueba
   - Útil para depuración y documentación

2. CAPTURAS DE PANTALLA (cypress/screenshots/)
   - Se toman automáticamente cuando una prueba falla
   - Ayudan a identificar el punto exacto del error

3. REPORTE EN CONSOLA
   - Muestra el resultado de cada prueba
   - Indica el tiempo de ejecución
   - Muestra logs detallados de cada paso


CARACTERÍSTICAS TÉCNICAS
-------------------------

✨ Page Object Model (POM)
   - Separación clara entre la lógica de prueba y los selectores
   - Código reutilizable y mantenible
   - Fácil actualización cuando cambia la interfaz

✨ TypeScript
   - Tipado estático para prevenir errores
   - Autocompletado inteligente en el IDE
   - Mejor documentación del código

✨ Comandos Personalizados
   - acceptAlert(): Manejo automático de alertas
   - waitAndClick(): Espera y hace clic de forma segura

✨ Manejo Robusto de Elementos
   - Esperas inteligentes incorporadas
   - Manejo de elementos dinámicos
   - Reintentos automáticos

✨ Logs Descriptivos
   - Cada paso de la prueba está documentado
   - Uso de emojis para mejor legibilidad
   - Información detallada en la consola


PRUEBAS INCLUIDAS
------------------
1. Flujo Completo de Compra (Prueba Principal)
   - Agrega 2 productos
   - Valida el carrito
   - Completa la compra

2. Validación de Formulario Vacío
   - Verifica que se muestre alerta si no se llenan los campos

3. Navegación entre Categorías
   - Verifica que se puede navegar correctamente entre categorías


CONFIGURACIÓN DE CYPRESS
-------------------------
El archivo cypress.config.ts contiene:
- URL base: https://www.demoblaze.com
- Viewport: 1280x720
- Timeout: 10000ms
- Grabación de video: Habilitado
- Capturas en fallos: Habilitado

MANTENIMIENTO
-------------
Para actualizar el proyecto cuando cambie la interfaz de DemoBlaze:

1. Identificar qué elementos cambiaron
2. Actualizar los selectores en los Page Objects correspondientes
3. Ejecutar las pruebas para verificar
4. No es necesario modificar los archivos de prueba (flujo-compra.cy.ts)


MEJORES PRÁCTICAS IMPLEMENTADAS
--------------------------------
✓ Uso de Page Object Model
✓ Selectores robustos y mantenibles
✓ Esperas explícitas para elementos dinámicos
✓ Manejo de alertas y confirmaciones
✓ Logs descriptivos para debugging
✓ Validaciones exhaustivas
✓ Código limpio y documentado
✓ TypeScript para type safety
✓ Comandos reutilizables


RECURSOS ADICIONALES
---------------------
- Documentación de Cypress: https://docs.cypress.io
- DemoBlaze (sitio de pruebas): https://www.demoblaze.com
- Repositorio de Cypress: https://github.com/cypress-io/cypress


CONTACTO Y SOPORTE
------------------
Para preguntas o issues relacionados con este proyecto:
- Revisar el archivo CONCLUSIONES.txt
- Consultar la documentación oficial de Cypress
- Revisar los logs y videos generados por las pruebas


NOTAS IMPORTANTES
-----------------
⚠️  Este proyecto está diseñado únicamente para fines educativos y de práctica
⚠️  DemoBlaze es un sitio web de demostración y puede tener cambios
⚠️  Se recomienda ejecutar las pruebas en horarios de baja carga del servidor
⚠️  Los datos de tarjeta de crédito son ficticios (no se procesan pagos reales)


================================================================================
  FIN DEL README
================================================================================
