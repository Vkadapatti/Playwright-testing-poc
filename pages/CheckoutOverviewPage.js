const { BasePage } = require('../utils/BasePage');

/**
 * Represents the "Checkout: Overview" step (step two) before order finish.
 */
class CheckoutOverviewPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.summarySubtotal = page.locator('.summary_subtotal_label');
    this.summaryTax = page.locator('.summary_tax_label');
    this.summaryTotal = page.locator('.summary_total_label');
    this.finishButton = page.locator('#finish');
    this.cancelButton = page.locator('#cancel');
  }

  async getItemCount() {
    return this.cartItems.count();
  }

  async getTotalLabel() {
    return this.getText(this.summaryTotal);
  }

  async clickFinish() {
    await this.click(this.finishButton);
  }
}

module.exports = { CheckoutOverviewPage };
