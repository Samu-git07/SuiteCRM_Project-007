const { When, Then } = require('../fixtures/index');

When('the user navigates to the Contacts module', async ({ contactsNavPage }) => {
  await contactsNavPage.navigateToContacts();
});

Then('the user should see the Contacts list page', async ({ contactsNavPage }) => {
  await contactsNavPage.verifyContactsListVisible();
});