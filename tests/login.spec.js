// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login flows', () => {
  test('successful login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.login('validUser', 'validPass');

    // ví dụ: trang dashboard có header "Welcome"
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByText(/welcome/i)).toBeVisible();
  });

  test('invalid login shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.login('badUser', 'badPass');

    await expect(login.errorMessage).toBeVisible();
    await expect(login.errorMessage).toContainText(/invalid|incorrect/i);
  });
});
