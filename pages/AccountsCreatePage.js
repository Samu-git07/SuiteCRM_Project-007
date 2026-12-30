const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class AccountsCreatePage extends BaseModulePage {
  constructor(page) {
    super(page);
    this.accountNameInput = page
  .locator('scrm-varchar-edit input[type="text"]')
  .and(page.locator(':visible'))
  .first();

    this.websiteInput = page
      .locator('input[name="website"], #website, input[formcontrolname="website"]')
      .and(page.locator(':visible'))
      .first();
  }

  async createAccount(accountName, options = {}) {

    await this.openCreateForm('/#/accounts/create', this.accountNameInput);

    if (accountName) {
      await this.accountNameInput.fill(accountName);
    }
    if (options.website && (await this.websiteInput.isVisible().catch(() => false))) {
      await this.websiteInput.fill(options.website);
    }

    await this.saveButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyAccountVisible(accountName) {
    await expect(this.page.getByText(accountName).first()).toBeVisible({ timeout: 15000 });
  }
}

module.exports = { AccountsCreatePage };