const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class ContactsCreatePage extends BaseModulePage {
  constructor(page) {
    super(page);

    this.firstNameInput = page
      .locator('input[type="text"].form-control.form-control-sm')
      .and(page.locator(':visible'))
      .nth(0);

    this.lastNameInput = page
      .locator('input[type="text"].form-control.form-control-sm')
      .and(page.locator(':visible'))
      .nth(1);

    this.accountField = page
      .locator('input[name*="account" i]')
      .and(page.locator(':visible'))
      .first();
  }

  async createContact(firstName, lastName, accountName) {
    await this.openCreateForm('/#/contacts/create', this.lastNameInput);

    if (firstName) {
      await this.firstNameInput.fill(firstName);
    }
    await this.lastNameInput.fill(lastName);

    if (accountName && (await this.accountField.isVisible().catch(() => false))) {
      await this.accountField.fill(accountName);
    }

    await this.saveButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyContactVisible(fullName) {
    await expect(this.page.getByText(fullName).first()).toBeVisible({ timeout: 15000 });
  }
}

module.exports = { ContactsCreatePage };