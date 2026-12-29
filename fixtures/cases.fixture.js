const { test: baseTest } = require('./base.fixture');
const { CasesNavigationPage } = require('../pages/CasesNavigationPage');
const { CasesCreatePage } = require('../pages/CasesCreatePage');
const { CasesValidationPage } = require('../pages/CasesValidationPage');

const casesTest = baseTest.extend({
  casesNavPage: async ({ page, runLogger }, use) =>
    use(new CasesNavigationPage(page, runLogger)),
  casesCreatePage: async ({ page, runLogger }, use) =>
    use(new CasesCreatePage(page, runLogger)),
  casesValidationPage: async ({ page, runLogger }, use) =>
    use(new CasesValidationPage(page, runLogger)),
});

module.exports = { casesTest };