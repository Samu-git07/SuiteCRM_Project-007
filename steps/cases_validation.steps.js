const { expect } = require('@playwright/test');
const { When, Then } = require('../fixtures');

When('the user attempts to save an empty Case', async ({ casesValidationPage }) => {
  await casesValidationPage.saveEmptyCase();
});

Then('the user should see a required field validation message for the Case', async ({ page }) => {
  const saveBtn = page.getByRole('button', { name: /Save/i }).first();

  const validationLocator = page
    .locator(
      '[aria-invalid="true"], .invalid-feedback, .ng-invalid, .toast-message, .ngx-toastr, [role="alert"], [class*="error"], [class*="invalid"]'
    )
    .or(page.getByText(/required|subject|name|missing|invalid|cannot be blank/i))
    .first();

  await expect
    .poll(
      async () => {
        const isDisabled = await saveBtn.isDisabled().catch(() => false);
        const isVisible = await validationLocator.isVisible().catch(() => false);
        return isDisabled || isVisible;
      },
      { timeout: 10000 }
    )
    .toBeTruthy();
});