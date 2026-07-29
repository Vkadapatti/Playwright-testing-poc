const { test, expect, testData } = require('../fixtures/pageFixtures');
const { isSortedAscending } = require('../utils/Helper');

test.describe('Module: Inventory', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    const { username, password } = testData.users.standard;
    await loginPage.login(username, password);
  });

  // TC_009
  test('TC_009 - Verify Inventory page is displayed after successful login', async ({
    inventoryPage,
  }) => {
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
  });

  // TC_010
  test('TC_010 - Verify all six products are displayed', async ({ inventoryPage }) => {
    const count = await inventoryPage.getProductCount();
    expect(count).toBe(6);
  });

  // TC_011
  test('TC_011 - Verify product details are displayed for every product', async ({
    inventoryPage,
  }) => {
    const names = await inventoryPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);

    for (const name of names) {
      const isComplete = await inventoryPage.verifyProductDetails(name);
      expect(isComplete, `Product "${name}" should show name, price, image and Add to Cart`).toBe(
        true
      );
    }
  });

  // TC_012
  test('TC_012 - Verify adding a single product to the cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(testData.products.backpack);
    const count = await inventoryPage.getCartBadgeCount();
    expect(count).toBe(1);
  });

  // TC_013
  test('TC_013 - Verify adding multiple products to the cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(testData.products.backpack);
    await inventoryPage.addProductToCart(testData.products.bikeLight);
    await inventoryPage.addProductToCart(testData.products.boltTShirt);

    const count = await inventoryPage.getCartBadgeCount();
    expect(count).toBe(3);
  });

  // TC_014
  test('TC_014 - Verify removing a product from the Inventory page', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addProductToCart(testData.products.backpack);
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);

    await inventoryPage.removeProductFromCart(testData.products.backpack);
    const badgeVisible = await inventoryPage.isVisible(inventoryPage.cartBadge);
    expect(badgeVisible).toBe(false);
  });

  // TC_015
  test('TC_015 - Verify sorting products by Name (A -> Z)', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    const names = await inventoryPage.getProductNames();
    expect(isSortedAscending(names)).toBe(true);
  });

  // TC_016
  test('TC_016 - Verify sorting products by Price (Low -> High)', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getProductPrices();
    expect(isSortedAscending(prices)).toBe(true);
  });
});
