const { Given, When } = require('../fixtures');


const getCredentials = () => ({
  username: process.env.SUITECRM_USERNAME || 'will',
  password: process.env.SUITECRM_PASSWORD || 'will',
});

Given('the user opens the SuiteCRM login page', async ({ accountsNavPage }) => {
  await accountsNavPage.gotoLogin();
});

Given(
  'the user is logged in with valid credentials from environment variables',
  async ({ page, accountsNavPage }) => {
    await page.goto('/#/home', { waitUntil: 'domcontentloaded', timeout: 40000 });

    if (/#\/login/i.test(page.url())) {
      const { username, password } = getCredentials();
      await accountsNavPage.gotoLogin();
      await accountsNavPage.login(username, password);
    }
  }
);

When('the user logs in with valid credentials', async ({ page, accountsNavPage }) => {
  if (!/#\/login/i.test(page.url())) {
    return;
  }

  const { username, password } = getCredentials();
  await accountsNavPage.login(username, password);
});