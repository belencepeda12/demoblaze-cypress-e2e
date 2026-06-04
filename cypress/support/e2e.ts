// Importar comandos personalizados
import './commands';

// Configuración global
Cypress.on('uncaught:exception', (err, runnable) => {
  // Evitar que errores de la aplicación fallen las pruebas
  return false;
});
