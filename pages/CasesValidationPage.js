const { BaseModulePage } = require('./BaseModulePage');

class CasesValidationPage extends BaseModulePage {
  constructor(page, log) {
    super(page, log);

    this.subjectInput = page
      .locator('input[name="name"], input[name="subject"], #name, input[formcontrolname="name"]')
      .or(page.getByLabel(/Subject|Name/i))
      .and(page.locator(':visible'))
      .first();
  }

  async saveEmptyCase() {
    await this.openCreateForm('/#/cases/create', this.subjectInput);
    const isSaveDisabled = await this.saveButton.isDisabled().catch(() => false);
    if (!isSaveDisabled) {
      await this.saveButton.click();
    }
  }
}

module.exports = { CasesValidationPage };