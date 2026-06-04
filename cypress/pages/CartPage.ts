/**
 * Page Object para la página del carrito de compras
 */
export class CartPage {
  // Selectores
  private readonly cartItems = '.success';
  private readonly placeOrderButton = '.btn-success';
  private readonly totalPrice = '#totalp';
  private readonly deleteButton = 'a[onclick^="deleteItem"]';

  /**
   * Verifica que el carrito contenga productos
   */
  verifyCartHasItems(): void {
    cy.get(this.cartItems).should('have.length.greaterThan', 0);
  }

  /**
   * Verifica que un producto específico esté en el carrito
   */
  verifyProductInCart(productName: string): void {
    cy.get(this.cartItems).should('contain', productName);
  }

  /**
   * Obtiene el precio total del carrito
   */
  getTotalPrice(): Cypress.Chainable<string> {
    return cy.get(this.totalPrice).invoke('text');
  }

  /**
   * Hace clic en el botón "Place Order"
   */
  clickPlaceOrder(): void {
    cy.get(this.placeOrderButton).click();
    cy.wait(1000);
  }

  /**
   * Cuenta el número de productos en el carrito
   */
  getCartItemCount(): Cypress.Chainable<number> {
    return cy.get(this.cartItems).its('length');
  }
}
