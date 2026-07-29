const { test, expect, testData } = require('../fixtures/pageFixtures');

test.describe('Module: Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  // TC_001
  test('TC_001 - Verify login with valid username and password', async ({
    loginPage,
    inventoryPage,
  }) => {
    const { username, password } = testData.users.standard;
    await loginPage.login(username, password);

    await expect(inventoryPage.page).toHaveURL(/inventory.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  // TC_002
  test('TC_002 - Verify login with an invalid username', async ({ loginPage }) => {
    const { password } = testData.users.invalidPassword; // reuse valid password
    await loginPage.login('invalid_user_xyz', password);

    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.invalidCredentialsError);
  });

  // TC_003
  test('TC_003 - Verify login with an invalid password', async ({ loginPage }) => {
    const { username, password } = testData.users.invalidPassword;
    await loginPage.login(username, password);

    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.invalidCredentialsError);
  });

  // TC_004
  test('TC_004 - Verify login with empty username', async ({ loginPage }) => {
    await loginPage.login('', testData.users.standard.password);

    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.usernameRequired);
  });

  // TC_005
  test('TC_005 - Verify login with empty password', async ({ loginPage }) => {
    await loginPage.login(testData.users.standard.username, '');

    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.passwordRequired);
  });

  // TC_006
  test('TC_006 - Verify login with both username and password empty', async ({ loginPage }) => {
    await loginPage.login('', '');

    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.usernameRequired);
  });

  // TC_007
  test('TC_007 - Verify login using locked_out_user', async ({ loginPage }) => {
    const { username, password } = testData.users.lockedOut;
    await loginPage.login(username, password);

    await expect(loginPage.errorMessage).toBeVisible();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(testData.expectedMessages.lockedOutError);
  });

  // TC_008
  test('TC_008 - Verify login using problem_user', async ({ loginPage, inventoryPage }) => {
    const { username, password } = testData.users.problem;
    await loginPage.login(username, password);

    await expect(inventoryPage.page).toHaveURL(/inventory.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });
});
