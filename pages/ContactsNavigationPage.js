const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class ContactsNavigationPage extends BaseModulePage {
  async navigateToContacts() {
    await this.navigateToModule('Contacts', '/#/contacts');
  }

  async verifyContactsListVisible() {
    await expect(this.page).toHaveURL(/contacts/i);
  }
}

module.exports = { ContactsNavigationPage };