const { expect } = require('@playwright/test');
const { Given, When, Then } = require('./fixtures');
require('dotenv').config();

Given('the user opens the SuiteCRM login page', async ({ accountsPage }) => {
  await accountsPage.gotoLogin();
});

Given('the user is logged in with valid credentials from environment variables', async ({ accountsPage }) => {
  const username = process.env.SUITECRM_USERNAME || 'will';
  const password = process.env.SUITECRM_PASSWORD || 'will';
  await accountsPage.login(username, password);
});

When('the user navigates to the Accounts module', async ({ accountsPage }) => {
  await accountsPage.navigateToAccounts();
});

Then('the user should see the Accounts list page', async ({ page }) => {
  await expect(page).toHaveURL(/accounts/i);
});