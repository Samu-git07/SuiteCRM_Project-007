const { When, Then } = require('../fixtures/index');
const { loadJson, uniqueName } = require('../utils/testData');

const contactsData = loadJson('contacts.json');
let lastCreatedContactName = '';

When('the user creates a Contact from test data', async ({ contactsCreatePage }) => {
  const base = contactsData.validContact;
  const firstName = uniqueName(base.firstName);
  lastCreatedContactName = `${firstName} ${base.lastName}`;
  await contactsCreatePage.createContact(
    firstName,
    base.lastName,
    base.accountName
  );
});

Then('the user should see the created Contact in the list', async ({ contactsCreatePage }) => {
  await contactsCreatePage.verifyContactVisible(lastCreatedContactName);
});