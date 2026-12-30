const { expect } = require('@playwright/test');
const { logger } = require('../utils/logger');

class BaseModulePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"], #user_name');
    this.passwordInput = page.locator('input[name="password"], #username_password');
    this.loginButton = page
      .locator('#login-button, button[type="submit"], input[type="submit"], #bigbutton')
      .first();
    this.saveButton = page.getByRole('button', { name: /Save/i }).first();
  }

  async login(username, password) {
  await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
  await this.page.waitForLoadState('domcontentloaded');
}

async gotoLogin() {
  logger.info('Opening SuiteCRM login page');
  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await this.page.goto('/', { waitUntil: 'domcontentloaded', timeout: 40000 });
      return;
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      await this.page.waitForTimeout(2000);
    }
  }
}

  async navigateToModule(moduleName, fallbackHashRoute) {
    const visibleLink = this.page
      .locator('a, button, [role="menuitem"]')
      .filter({ hasText: new RegExp(`^${moduleName}$`, 'i') })
      .and(this.page.locator(':visible'))
      .first();

    if (await visibleLink.isVisible().catch(() => false)) {
      await visibleLink.click();
    } else {
      await this.page.goto(fallbackHashRoute, { waitUntil: 'domcontentloaded' });
    }

    await this.page.waitForLoadState('domcontentloaded');
  }

  async openCreateForm(fallbackHashRoute, readyLocator) {
    const createBtn = this.page
      .locator('a, button, [role="menuitem"]')
      .filter({ hasText: /^(Create|Create [A-Za-z]+|\+)$/i })
      .and(this.page.locator(':visible'))
      .first();

    if (await createBtn.isVisible().catch(() => false)) {
      await createBtn.click();
    } else {
      await this.page.goto(fallbackHashRoute, { waitUntil: 'domcontentloaded' });
    }

    await this.page.waitForLoadState('domcontentloaded');
   await readyLocator.waitFor({ state: 'visible', timeout: 30000 });
  }

  async verifyRequiredFieldValidation() {
    const isSaveDisabled = await this.saveButton.isDisabled().catch(() => false);
    if (isSaveDisabled) {
      await expect(this.saveButton).toBeDisabled();
      return;
    }

    const validation = this.page
      .locator('[aria-invalid="true"], .invalid-feedback, .ng-invalid, [role="alert"], [class*="error"]')
      .first();
    await expect(validation).toBeVisible({ timeout: 10000 });
  }
}

module.exports = { BaseModulePage };