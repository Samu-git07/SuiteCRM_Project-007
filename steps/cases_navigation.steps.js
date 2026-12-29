const { When, Then } = require('../fixtures');

When('the user navigates to the Cases module', async ({ casesNavPage }) => {
  await casesNavPage.navigateToCases();
});

Then('the user should see the Cases list page', async ({ casesNavPage }) => {
  await casesNavPage.verifyCasesListVisible();
});