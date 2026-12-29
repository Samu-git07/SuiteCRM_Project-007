const { When, Then } = require('../fixtures/index');

When('the user attempts to save an Account without a name', async ({ accountsValidationPage }) => {
  await accountsValidationPage.saveEmptyAccount();
});

Then('the user should see an Account required field validation message', async ({ accountsValidationPage }) => {
  await accountsValidationPage.verifyRequiredFieldValidation();
});