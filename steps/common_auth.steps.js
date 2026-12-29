const { Given, When } = require('../fixtures');

Given('the user opens the SuiteCRM login page', async ({ accountsNavPage }) => {
  await accountsNavPage.gotoLogin();
});


Given('the user is logged in with valid credentials from environment variables', async ({ accountsNavPage }) => {
  const username = process.env.SUITECRM_USERNAME || 'admin';
  const password = process.env.SUITECRM_PASSWORD || 'admin';
  await accountsNavPage.gotoLogin();
  await accountsNavPage.login(username, password);
});


When('the user logs in with valid credentials', async ({ accountsNavPage }) => {
  const username = process.env.SUITECRM_USERNAME || 'admin';
  const password = process.env.SUITECRM_PASSWORD || 'admin';
  await accountsNavPage.login(username, password);
});