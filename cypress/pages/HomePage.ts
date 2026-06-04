/**
 * Page Object para la página principal de DemoBlaze
 */
export class HomePage {
  // Selectores
  private readonly categoryPhones = 'a[onclick="byCat(\'phone\')"]';
  private readonly categoryLaptops = 'a[onclick="byCat(\'notebook\')"]';
  private readonly categoryMonitors = 'a[onclick="byCat(\'monitor\')"]';
  private readonly productCard = '.card';
  private readonly productLink = '.hrefch';

  /**
   * Visita la página principal
   */
  visit(): void {
    cy.visit('/');
    cy.wait(1000); // Esperar a que cargue la página
  }

  /**
   * Selecciona la categoría de teléfonos
   */
  selectPhonesCategory(): void {
    cy.contains('Phones').click();
    cy.wait(1000);
  }

  /**
   * Selecciona la categoría de laptops
   */
  selectLaptopsCategory(): void {
    cy.contains('Laptops').click();
    cy.wait(1000);
  }

  /**
   * Selecciona un producto por su nombre
   */
  selectProduct(productName: string): void {
    cy.contains('.hrefch', productName).click();
    cy.wait(1000);
  }

  /**
   * Navega al carrito de compras
   */
  goToCart(): void {
    cy.get('#cartur').click();
    cy.wait(1000);
  }
}
