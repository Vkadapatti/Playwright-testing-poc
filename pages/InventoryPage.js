const { BasePage } = require('../utils/BasePage');

class InventoryPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.itemName = page.locator('.inventory_item_name');
    this.itemPrice = page.locator('.inventory_item_price');
    this.itemImage = page.locator('.inventory_item_img img');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async isLoaded() {
    await this.waitForState(this.pageTitle, 'visible');
    return this.getText(this.pageTitle);
  }

  async getProductCount() {
    return this.inventoryItems.count();
  }

  /**
   * Locate a specific product card by its name.
   * @param {string} productName
   */
  productCard(productName) {
    return this.page.locator('.inventory_item').filter({ hasText: productName });
  }

  async getProductNames() {
    return this.itemName.allTextContents();
  }

  async getProductPrices() {
    const texts = await this.itemPrice.allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }

  /**
   * Verify a single product card has name, price, image and Add to cart button.
   * @param {string} productName
   */
  async verifyProductDetails(productName) {
    const card = this.productCard(productName);
    const name = await card.locator('.inventory_item_name').isVisible();
    const price = await card.locator('.inventory_item_price').isVisible();
    const image = await card.locator('.inventory_item_img img').isVisible();
    const button = await card.locator('button').isVisible();
    return name && price && image && button;
  }

  /**
   * Add a product to the cart by its visible name.
   * @param {string} productName
   */
  async addProductToCart(productName) {
    const card = this.productCard(productName);
    await this.click(card.locator('button', { hasText: 'Add to cart' }));
  }

  /**
   * Remove a product from the cart from the Inventory page itself.
   * @param {string} productName
   */
  async removeProductFromCart(productName) {
    const card = this.productCard(productName);
    await this.click(card.locator('button', { hasText: 'Remove' }));
  }

  async getCartBadgeCount() {
    if (!(await this.isVisible(this.cartBadge))) return 0;
    const text = await this.getText(this.cartBadge);
    return parseInt(text, 10);
  }

  async goToCart() {
    await this.click(this.cartLink);
  }

  /**
   * Sort products using the dropdown.
   * Options: 'az' (Name A-Z), 'za' (Name Z-A), 'lohi' (Price low-high), 'hilo' (Price high-low)
   * @param {'az'|'za'|'lohi'|'hilo'} option
   */
  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }
}

module.exports = { InventoryPage };
