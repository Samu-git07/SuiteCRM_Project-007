const { BaseModulePage } = require('./BaseModulePage');

class ContactsValidationPage extends BaseModulePage {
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