/// <reference types="cypress" />

/**
 * Comandos personalizados para Cypress
 */

// Comando para manejar alerts automáticamente
Cypress.Commands.add('acceptAlert', () => {
  cy.on('window:alert', () => true);
});

// Comando para esperar y hacer clic
Cypress.Commands.add('waitAndClick', (selector: string) => {
  cy.get(selector).should('be.visible').click();
});

// Extensión de tipos de Cypress
declare global {
  namespace Cypress {
    interface Chainable {
      acceptAlert(): void;
      waitAndClick(selector: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

export {};
