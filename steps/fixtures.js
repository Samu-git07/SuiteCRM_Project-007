const { test: base, createBdd } = require('playwright-bdd');
const { AccountsPage } = require('../pages/AccountsPage');

exports.test = base.extend({
  accountsPage: async ({ page }, use) => {
    await use(new AccountsPage(page));
  },
});

exports.Given = createBdd(exports.test).Given;
exports.When = createBdd(exports.test).When;
exports.Then = createBdd(exports.test).Then;