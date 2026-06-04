/**
 * Page Object para la página de detalle de producto
 */
export class ProductPage {
  // Selectores
  private readonly addToCartButton = '.btn-success';
  private readonly productName = '.name';
  private readonly productPrice = '.price-container';

  /**
   * Agrega el producto al carrito
   */
  addToCart(): void {
    cy.get(this.addToCartButton).contains('Add to cart').click();

    // Manejar el alert de confirmación
    cy.on('window:alert', (text) => {
      expect(text).to.contains('Product added');
    });

    cy.wait(1000);
  }

  /**
   * Obtiene el nombre del producto
   */
  getProductName(): Cypress.Chainable<string> {
    return cy.get(this.productName).invoke('text');
  }

  /**
   * Vuelve a la página principal
   */
  goBackToHome(): void {
    cy.get('.nav-link').contains('Home').click();
    cy.wait(1000);
  }
}
