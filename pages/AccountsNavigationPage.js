const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class AccountsNavigationPage extends BaseModulePage {
  async navigateToAccounts() {
    await this.navigateToModule('Accounts', '/#/accounts');
  }

  async verifyAccountsListVisible() {
    await expect(this.page).toHaveURL(/accounts/i);
  }
}

module.exports = { AccountsNavigationPage };