const { test: setup, expect } = require('@playwright/test');
const path = require('path');
const { AccountsNavigationPage } = require('../pages/AccountsNavigationPage'); // match exact filename in pages/

const authFile = path.join(process.cwd(), '.auth', 'user.json');

setup('authenticate SuiteCRM session', async ({ page }) => {
  const accountsNavPage = new AccountsNavigationPage(page);
 const username = process.env.SUITECRM_USERNAME || 'will';
const password = process.env.SUITECRM_PASSWORD || 'will';

 await accountsNavPage.gotoLogin();
await accountsNavPage.login(username, password);
await expect(
  page.locator('scrm-navbar-ui a, scrm-navbar-ui button, [role="navigation"]').first()
).toBeVisible({ timeout: 30000 });

await page.context().storageState({ path: authFile });
});