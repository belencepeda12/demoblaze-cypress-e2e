import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

/**
 * Prueba E2E del flujo completo de compra en DemoBlaze
 *
 * Este test verifica:
 * 1. Agregar dos productos al carrito
 * 2. Visualizar el carrito
 * 3. Completar el formulario de compra
 * 4. Finalizar la compra exitosamente
 */
describe('Flujo de Compra Completo en DemoBlaze', () => {
  const homePage = new HomePage();
  const productPage = new ProductPage();
  const cartPage = new CartPage();
  const checkoutPage = new CheckoutPage();

  // Datos de prueba para el formulario de compra
  const checkoutData = {
    name: 'Juan Pérez',
    country: 'México',
    city: 'Ciudad de México',
    creditCard: '4532123456789012',
    month: '12',
    year: '2026'
  };

  beforeEach(() => {
    // Visitar la página principal antes de cada prueba
    homePage.visit();
  });

  it('Debe completar el flujo de compra exitosamente', () => {
    // PASO 1: Agregar el primer producto al carrito
    cy.log('🛒 Paso 1: Agregando primer producto al carrito');

    // Seleccionar categoría Phones
    homePage.selectPhonesCategory();

    // Seleccionar producto Samsung galaxy s6
    homePage.selectProduct('Samsung galaxy s6');

    // Agregar al carrito
    productPage.addToCart();

    // Volver a la página principal
    productPage.goBackToHome();

    // PASO 2: Agregar el segundo producto al carrito
    cy.log('🛒 Paso 2: Agregando segundo producto al carrito');

    // Seleccionar categoría Laptops
    homePage.selectLaptopsCategory();

    // Seleccionar producto Sony vaio i5
    homePage.selectProduct('Sony vaio i5');

    // Agregar al carrito
    productPage.addToCart();

    // PASO 3: Visualizar el carrito
    cy.log('👁️ Paso 3: Visualizando el carrito de compras');

    // Ir al carrito
    homePage.goToCart();

    // Verificar que hay 2 productos en el carrito
    cartPage.getCartItemCount().should('eq', 2);

    // Verificar que los productos están en el carrito
    cartPage.verifyProductInCart('Samsung galaxy s6');
    cartPage.verifyProductInCart('Sony vaio i5');

    // Verificar que hay un precio total
    cartPage.getTotalPrice().then((totalPrice) => {
      expect(parseFloat(totalPrice)).to.be.greaterThan(0);
      cy.log(`💰 Precio total: $${totalPrice}`);
    });

    // PASO 4: Completar el formulario de compra
    cy.log('📝 Paso 4: Completando formulario de compra');

    // Hacer clic en Place Order
    cartPage.clickPlaceOrder();

    // Llenar el formulario de checkout
    checkoutPage.fillCheckoutForm(checkoutData);

    // PASO 5: Finalizar la compra
    cy.log('✅ Paso 5: Finalizando la compra');

    // Hacer clic en Purchase
    checkoutPage.clickPurchase();

    // Verificar la confirmación de compra
    checkoutPage.verifyPurchaseConfirmation();

    // Obtener y verificar el mensaje de confirmación con detalles
    checkoutPage.getConfirmationMessage().then((message) => {
      cy.log('📧 Mensaje de confirmación:', message);

      // Verificar que el mensaje contiene información relevante
      expect(message).to.include('Id:');
      expect(message).to.include('Amount:');
      expect(message).to.include('Card Number:');
      expect(message).to.include('Name:');
      expect(message).to.include('Date:');
    });

    // Cerrar el modal de confirmación
    checkoutPage.clickOk();

    cy.log('🎉 Flujo de compra completado exitosamente');
  });

  /**
   * Prueba adicional: Verificar validación de campos vacíos
   */
  it('Debe mostrar alerta si se intenta comprar sin llenar el formulario', () => {
    cy.log('🧪 Prueba de validación: Formulario vacío');

    // Agregar un producto
    homePage.selectPhonesCategory();
    homePage.selectProduct('Nokia lumia 1520');
    productPage.addToCart();

    // Ir al carrito
    homePage.goToCart();

    // Hacer clic en Place Order
    cartPage.clickPlaceOrder();

    // Intentar comprar sin llenar datos
    checkoutPage.clickPurchase();

    // Cypress manejará la alerta automáticamente
    cy.on('window:alert', (text) => {
      expect(text).to.contains('Please fill out Name and Creditcard.');
    });
  });

  /**
   * Prueba adicional: Verificar que se puede navegar por diferentes categorías
   */
  it('Debe permitir navegar entre categorías de productos', () => {
    cy.log('🧭 Prueba de navegación entre categorías');

    // Verificar categoría Phones
    homePage.selectPhonesCategory();
    cy.contains('Samsung galaxy s6').should('be.visible');

    // Verificar categoría Laptops
    homePage.selectLaptopsCategory();
    cy.contains('Sony vaio i5').should('be.visible');

    // Volver a Phones
    homePage.selectPhonesCategory();
    cy.contains('Samsung galaxy s6').should('be.visible');
  });
});
