const { When, Then } = require('../fixtures/index');
const { loadJson } = require('../utils/testData');

When('the user attempts to save a Contact without a last name', async ({ contactsValidationPage }) => {
  const data = loadJson('data/contacts.json').validContact;
  await contactsValidationPage.saveContactWithoutLastName(data.firstName);
});

Then('the user should see a Contact required field validation message', async ({ contactsValidationPage }) => {
  await contactsValidationPage.verifyRequiredFieldValidation();
});