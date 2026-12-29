const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class CasesCreatePage extends BaseModulePage {
  constructor(page, log) {
    super(page, log);

    this.subjectInput = page
      .locator('input[name="name"], input[name="subject"], #name, input[formcontrolname="name"]')
      .or(page.getByLabel(/Subject|Name/i))
      .and(page.locator(':visible'))
      .first();

    this.accountField = page
      .locator('input[name*="account" i]')
      .and(page.locator(':visible'))
      .first();
  }

  async createCase(subject, accountName) {
    await this.openCreateForm('/#/cases/create', this.subjectInput);
    await this.subjectInput.fill(subject);

    if (accountName && (await this.accountField.isVisible().catch(() => false))) {
      await this.accountField.fill(accountName);
    }

    await this.saveButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyCaseVisible(subject) {
    await expect(this.page.getByText(subject).first()).toBeVisible({ timeout: 15000 });
  }
}

module.exports = { CasesCreatePage };