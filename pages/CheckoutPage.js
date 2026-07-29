const { BasePage } = require('../utils/BasePage');

/**
 * Represents the "Checkout: Your Information" step (step one).
 */
class CheckoutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.cancelButton = page.locator('#cancel');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * @param {{firstName: string, lastName: string, postalCode: string}} info
   */
  async fillInformation(info) {
    if (info.firstName) await this.fill(this.firstNameInput, info.firstName);
    if (info.lastName) await this.fill(this.lastNameInput, info.lastName);
    if (info.postalCode) await this.fill(this.postalCodeInput, info.postalCode);
  }

  async clickContinue() {
    await this.click(this.continueButton);
  }

  async getErrorMessage() {
    return this.getText(this.errorMessage);
  }
}

module.exports = { CheckoutPage };
