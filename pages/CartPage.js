const { BasePage } = require('../utils/BasePage');

class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.itemName = page.locator('.inventory_item_name');
    this.continueShoppingButton = page.locator('#continue-shopping');
    this.checkoutButton = page.locator('#checkout');
  }

  async getCartItemNames() {
    return this.itemName.allTextContents();
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  /**
   * @param {string} productName
   */
  cartItem(productName) {
    return this.page.locator('.cart_item').filter({ hasText: productName });
  }

  /**
   * @param {string} productName
   */
  async removeItem(productName) {
    await this.click(this.cartItem(productName).locator('button', { hasText: 'Remove' }));
  }

  async clickContinueShopping() {
    await this.click(this.continueShoppingButton);
  }

  async clickCheckout() {
    await this.click(this.checkoutButton);
  }
}

module.exports = { CartPage };
