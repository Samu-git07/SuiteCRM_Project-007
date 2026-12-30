const { BaseModulePage } = require('./BaseModulePage');

class AccountsValidationPage extends BaseModulePage {
  constructor(page) {
    super(page);
    this.accountNameInput = page
  .locator('scrm-varchar-edit input[type="text"]')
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