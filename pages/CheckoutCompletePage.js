const { BasePage } = require('../utils/BasePage');

/**
 * Represents the final "Checkout: Complete!" confirmation page.
 */
class CheckoutCompletePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('#back-to-products');
  }

  async getConfirmationMessage() {
    return this.getText(this.completeHeader);
  }

  async clickBackHome() {
    await this.click(this.backHomeButton);
  }
}

module.exports = { CheckoutCompletePage };
