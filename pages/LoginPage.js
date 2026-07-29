const { BasePage } = require('../utils/BasePage');

class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorButton = page.locator('.error-button');
  }

  async open() {
    await this.goto('/');
  }

  /**
   * Perform login with given credentials.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async getErrorMessage() {
    return this.getText(this.errorMessage);
  }

  async isErrorDisplayed() {
    return this.isVisible(this.errorMessage);
  }
}

module.exports = { LoginPage };
