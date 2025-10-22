// pages/LoginPage.js
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Username'); // ưu tiên accessible locator
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: /log in|sign in/i });
    this.errorMessage = page.locator('.error'); // ví dụ CSS
  }

  async goto() {
    await this.page.goto('/login'); // dùng baseURL + /login
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }),
      this.loginButton.click()
    ]);
  }

  async getError() {
    return this.errorMessage.textContent();
  }
}

module.exports = { LoginPage };
