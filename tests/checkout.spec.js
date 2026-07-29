const { test, expect, testData } = require('../fixtures/pageFixtures');

test.describe('Module: Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    const { username, password } = testData.users.standard;
    await loginPage.login(username, password);

    await inventoryPage.addProductToCart(testData.products.backpack);
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();
  });

  // TC_021
  test('TC_021 - Verify checkout with valid customer information', async ({
    checkoutPage,
    inventoryPage,
  }) => {
    await checkoutPage.fillInformation(testData.checkoutInfo.valid);
    await checkoutPage.clickContinue();

    await expect(inventoryPage.page).toHaveURL(/checkout-step-two.html/);
  });

  // TC_022
  test('TC_022 - Verify checkout with missing First Name', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(testData.checkoutInfo.missingFirstName);
    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage).toBeVisible();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.firstNameRequired);
  });

  // TC_023
  test('TC_023 - Verify checkout with missing Last Name', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(testData.checkoutInfo.missingLastName);
    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage).toBeVisible();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.lastNameRequired);
  });

  // TC_024
  test('TC_024 - Verify checkout with missing Postal Code', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(testData.checkoutInfo.missingPostalCode);
    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage).toBeVisible();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.postalCodeRequired);
  });

  // TC_025
  test('TC_025 - Verify successful order completion', async ({
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await checkoutPage.fillInformation(testData.checkoutInfo.valid);
    await checkoutPage.clickContinue();

    await expect(checkoutOverviewPage.finishButton).toBeVisible();
    await checkoutOverviewPage.clickFinish();

    await expect(checkoutCompletePage.completeHeader).toBeVisible();
    const confirmation = await checkoutCompletePage.getConfirmationMessage();
    expect(confirmation).toBe(testData.expectedMessages.orderCompleteHeader);
  });
});
