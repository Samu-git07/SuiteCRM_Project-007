const { expect } = require('@playwright/test');
const { When, Then } = require('./fixtures');

When('the user navigates to the Contacts module', async ({ contactsPage }) => {
  await contactsPage.navigateToContacts();
});

Then('the user should see the Contacts list page', async ({ page }) => {
  await expect(page).toHaveURL(/contacts/i);
});