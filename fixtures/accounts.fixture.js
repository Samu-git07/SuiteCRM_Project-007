const { test: baseTest } = require('./base.fixture');
const { AccountsNavigationPage } = require('../pages/AccountsNavigationPage');
const { AccountsCreatePage } = require('../pages/AccountsCreatePage');
const { AccountsValidationPage } = require('../pages/AccountsValidationPage');

const accountsTest = baseTest.extend({
  accountsNavPage: async ({ page, runLogger }, use) =>
    use(new AccountsNavigationPage(page, runLogger)),
  accountsCreatePage: async ({ page, runLogger }, use) =>
    use(new AccountsCreatePage(page, runLogger)),
  accountsValidationPage: async ({ page, runLogger }, use) =>
    use(new AccountsValidationPage(page, runLogger)),
});

module.exports = { accountsTest };