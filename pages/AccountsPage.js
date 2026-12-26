const { expect } = require('@playwright/test');

class AccountsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Login selectors

      this.usernameInput = page.locator('input[name="username"], #user_name');
      this.passwordInput = page.locator('input[name="password"], #username_password');
      this.loginButton = page.locator('#login-button, button[type="submit"], input[type="submit"], #bigbutton').first();
      // Accounts selectors
      this.accountsNav = page.getByRole('link', { name: /Accounts/i }).first();
      this.createAccountBtn = page.getByRole('link', { name: /Create Account|Create/i }).first();
      this.accountNameInput = page.locator('input[name="name"]');
      this.saveButton = page.getByRole('button', { name: /Save/i }).first();
      this.pageHeading = page.locator('h1, .module-title-text, .scrm-page-header');
      this.menuToggle = page.locator(
          'button[aria-label*="menu" i], button[aria-label*="toggle" i], .navbar-toggler, .menu-toggle, .toggle-menu'
      ).first();
      this.accountsItem = page.locator('a, button, [role="menuitem"]').filter({ hasText: /^Accounts$/i }).first();
  }

  async gotoLogin() {
    await this.page.goto('/');
  }

  async login(username, password) {
  await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
  await this.usernameInput.waitFor({ state: 'hidden', timeout: 15000 });
  await this.page.waitForLoadState('domcontentloaded');
}

// Replace navigateToAccounts() with:
async navigateToAccounts() {
  if (!(await this.accountsNav.isVisible().catch(() => false))) {
    if (await this.menuToggle.isVisible().catch(() => false)) {
      await this.menuToggle.click();
    }
  }

  const target = (await this.accountsNav.isVisible().catch(() => false))
    ? this.accountsNav
    : this.accountsItem;

  await target.waitFor({ state: 'visible', timeout: 15000 });
  await target.click();
  await this.page.waitForLoadState('networkidle');
}
  


  async createAccount(accountName) {
    await this.createAccountBtn.click();
    await this.accountNameInput.waitFor({ state: 'visible' });
    await this.accountNameInput.fill(accountName);
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyAccountVisible(accountName) {
    await expect(this.page.getByText(accountName).first()).toBeVisible();
  }
}

module.exports = { AccountsPage };