const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class ContactsCreatePage extends BaseModulePage {
  constructor(page) {
    super(page);

    this.firstNameInput = page
      .locator('input[name="first_name"], #first_name, input[formcontrolname="first_name"]')
      .or(page.getByLabel(/First Name/i))
      .or(page.locator('xpath=//label[contains(normalize-space(),"First Name")]/following::input[1]'))
      .and(page.locator(':visible'))
      .first();

    this.lastNameInput = page
      .locator('input[name="last_name"], #last_name, input[formcontrolname="last_name"]')
      .or(page.getByLabel(/Last Name/i))
      .or(page.locator('xpath=//label[contains(normalize-space(),"Last Name")]/following::input[1]'))
      .and(page.locator(':visible'))
      .first();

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