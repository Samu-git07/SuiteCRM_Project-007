const { test: baseTest } = require('./base.fixture');
const { ContactsNavigationPage } = require('../pages/ContactsNavigationPage');
const { ContactsCreatePage } = require('../pages/ContactsCreatePage');
const { ContactsValidationPage } = require('../pages/ContactsValidationPage');

const contactsTest = baseTest.extend({
  contactsNavPage: async ({ page, runLogger }, use) =>
    use(new ContactsNavigationPage(page, runLogger)),
  contactsCreatePage: async ({ page, runLogger }, use) =>
    use(new ContactsCreatePage(page, runLogger)),
  contactsValidationPage: async ({ page, runLogger }, use) =>
    use(new ContactsValidationPage(page, runLogger)),
});

module.exports = { contactsTest };