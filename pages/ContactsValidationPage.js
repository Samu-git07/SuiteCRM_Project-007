const { BaseModulePage } = require('./BaseModulePage');

class ContactsValidationPage extends BaseModulePage {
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
  }

  async saveContactWithoutLastName(firstName) {
    await this.openCreateForm('/#/contacts/create', this.lastNameInput);

    if (firstName) {
      await this.firstNameInput.fill(firstName);
    }

    const isSaveDisabled = await this.saveButton.isDisabled().catch(() => false);
    if (!isSaveDisabled) {
      await this.saveButton.click();
    }
  }
}

module.exports = { ContactsValidationPage };