const { When, Then } = require('../fixtures/index');
const { loadJson, uniqueName } = require('../utils/testData');

const contactsData = loadJson('contacts.json');
let lastCreatedContactName = '';

When('the user creates a Contact from test data', async ({ contactsCreatePage }) => {
  const base = contactsData.validContact;
  lastCreatedContactName = `${uniqueName(base.firstName)} ${base.lastName}`;
  await contactsCreatePage.createContact({
    ...base,
    firstName: lastCreatedContactName.split(' ')[0],
  });
});

Then('the user should see the created Contact in the list', async ({ contactsCreatePage }) => {
  await contactsCreatePage.verifyContactVisible(lastCreatedContactName);
});