const { expect } = require('@playwright/test');
const { When, Then } = require('../fixtures');

When('the user attempts to save an empty Case', async ({ casesValidationPage }) => {
  await casesValidationPage.saveEmptyCase();
});

Then('the user should see a required field validation message for the Case', async ({ page }) => {
  const saveDisabled = await page.getByRole('button', { name: /Save/i }).first().isDisabled().catch(() => false);
  const validationVisible = await page
    .locator('[class*="error"], [class*="invalid"], [role="alert"]')
    .filter({ hasText: /required|subject|name/i })
    .first()
    .isVisible()
    .catch(() => false);

  expect(saveDisabled || validationVisible).toBeTruthy();
});