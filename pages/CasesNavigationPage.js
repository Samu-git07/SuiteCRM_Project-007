const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class CasesNavigationPage extends BaseModulePage {
  async navigateToCases() {
    await this.navigateToModule('Cases', '/#/cases');
  }

  async verifyCasesListVisible() {
    await expect(this.page).toHaveURL(/cases/i);
  }
}

module.exports = { CasesNavigationPage };