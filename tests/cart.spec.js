const { test, expect, testData } = require('../fixtures/pageFixtures');

test.describe('Module: Cart', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    const { username, password } = testData.users.standard;
    await loginPage.login(username, password);

    // Common precondition for cart tests: add a couple of products
    await inventoryPage.addProductToCart(testData.products.backpack);
    await inventoryPage.addProductToCart(testData.products.bikeLight);
  });

  // TC_017
  test('TC_017 - Verify added products are displayed in the shopping cart', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.goToCart();

    const names = await cartPage.getCartItemNames();
    expect(names).toEqual(
      expect.arrayContaining([testData.products.backpack, testData.products.bikeLight])
    );
    expect(await cartPage.getCartItemCount()).toBe(2);
  });

  // TC_018
  test('TC_018 - Verify removing a product from the shopping cart', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.goToCart();
    await cartPage.removeItem(testData.products.backpack);

    const names = await cartPage.getCartItemNames();
    expect(names).not.toContain(testData.products.backpack);
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  // TC_019
  test('TC_019 - Verify "Continue Shopping" button functionality', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.goToCart();
    await cartPage.clickContinueShopping();

    await expect(inventoryPage.page).toHaveURL(/inventory.html/);
    await expect(inventoryPage.pageTitle).toBeVisible();
  });

  // TC_020
  test('TC_020 - Verify "Checkout" button functionality', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();

    await expect(inventoryPage.page).toHaveURL(/checkout-step-one.html/);
  });
});
