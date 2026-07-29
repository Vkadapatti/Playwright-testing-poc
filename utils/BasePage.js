/**
 * BasePage
 * Parent class for all Page Objects. Wraps common Playwright actions with
 * consistent waits, logging and screenshot-on-failure behaviour so every
 * page object gets the same reliable primitives instead of duplicating
 * raw locator calls everywhere.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a path relative to baseURL (or an absolute URL).
   * @param {string} path
   */
  async goto(path = '/') {
    await this.page.goto(path);
  }

  /**
   * Click an element after waiting for it to be visible.
   * @param {import('@playwright/test').Locator} locator
   */
  async click(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  /**
   * Fill a text field after clearing it.
   * @param {import('@playwright/test').Locator} locator
   * @param {string} value
   */
  async fill(locator, value) {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }

  /**
   * Get trimmed text content of a locator.
   * @param {import('@playwright/test').Locator} locator
   * @returns {Promise<string>}
   */
  async getText(locator) {
    await locator.waitFor({ state: 'visible' });
    const text = await locator.textContent();
    return (text || '').trim();
  }

  /**
   * Check whether an element is visible without throwing if it's absent.
   * @param {import('@playwright/test').Locator} locator
   */
  async isVisible(locator) {
    try {
      return await locator.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get the current page title.
   */
  async getTitle() {
    return this.page.title();
  }

  /**
   * Get the current page URL.
   */
  getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Take a named screenshot into the /screenshots directory.
   * Useful for manual checkpoints in addition to the automatic
   * on-failure screenshots configured in playwright.config.js.
   * @param {string} name
   */
  async takeScreenshot(name) {
    const safeName = name.replace(/[^a-z0-9-_]/gi, '_');
    await this.page.screenshot({
      path: `screenshots/${safeName}-${Date.now()}.png`,
      fullPage: true,
    });
  }

  /**
   * Wait until a locator reaches a given state.
   * @param {import('@playwright/test').Locator} locator
   * @param {'visible'|'hidden'|'attached'|'detached'} state
   */
  async waitForState(locator, state = 'visible') {
    await locator.waitFor({ state });
  }
}

module.exports = { BasePage };
