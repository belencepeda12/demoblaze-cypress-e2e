/**
 * Page Object para la página de checkout (formulario de compra)
 */
export class CheckoutPage {
  // Selectores del formulario
  private readonly nameInput = '#name';
  private readonly countryInput = '#country';
  private readonly cityInput = '#city';
  private readonly creditCardInput = '#card';
  private readonly monthInput = '#month';
  private readonly yearInput = '#year';
  private readonly purchaseButton = 'button[onclick="purchaseOrder()"]';
  private readonly confirmationModal = '.sweet-alert';
  private readonly confirmationMessage = '.sweet-alert h2';
  private readonly okButton = '.confirm';

  /**
   * Completa el formulario de compra
   */
  fillCheckoutForm(data: {
    name: string;
    country: string;
    city: string;
    creditCard: string;
    month: string;
    year: string;
  }): void {
    cy.get(this.nameInput).clear().type(data.name);
    cy.get(this.countryInput).clear().type(data.country);
    cy.get(this.cityInput).clear().type(data.city);
    cy.get(this.creditCardInput).clear().type(data.creditCard);
    cy.get(this.monthInput).clear().type(data.month);
    cy.get(this.yearInput).clear().type(data.year);
  }

  /**
   * Hace clic en el botón de compra
   */
  clickPurchase(): void {
    cy.get(this.purchaseButton).click();
  }

  /**
   * Verifica que aparezca el mensaje de confirmación
   */
  verifyPurchaseConfirmation(): void {
    cy.get(this.confirmationModal, { timeout: 10000 }).should('be.visible');
    cy.get(this.confirmationMessage).should('contain', 'Thank you for your purchase!');
  }

  /**
   * Obtiene el mensaje de confirmación completo
   */
  getConfirmationMessage(): Cypress.Chainable<string> {
    return cy.get('.lead').invoke('text');
  }

  /**
   * Hace clic en el botón OK del modal de confirmación
   */
  clickOk(): void {
    cy.get(this.okButton).click();
  }
}
