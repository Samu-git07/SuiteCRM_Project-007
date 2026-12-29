const { expect } = require('@playwright/test');
const { Given, When, Then } = require('../fixtures/index');
require('dotenv').config();


When('the user navigates to the Accounts module', async ({ accountsNavPage }) => {
  await accountsNavPage.navigateToAccounts();
});

Then('the user should see the Accounts list page', async ({ page }) => {
  await expect(page).toHaveURL(/accounts/i);
});