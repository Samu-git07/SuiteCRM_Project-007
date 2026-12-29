const { BaseModulePage } = require('./BaseModulePage');

class AccountsValidationPage extends BaseModulePage {
  constructor(page) {
    super(page);
    this.accountNameInput = page
      .locator('input[name="name"], #name, input[formcontrolname="name"]')
      .or(page.getByLabel(/^Name$/i))
      .or(page.locator('xpath=//label[contains(normalize-space(),"Name")]/following::input[1]'))
      .and(page.locator(':visible'))
      .first();
  }

  async saveEmptyAccount() {
    await this.openCreateForm('/#/accounts/create', this.accountNameInput);

    const isSaveDisabled = await this.saveButton.isDisabled().catch(() => false);
    if (!isSaveDisabled) {
      await this.saveButton.click();
    }
  }
}

module.exports = { AccountsValidationPage };