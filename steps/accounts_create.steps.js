const { When, Then } = require('../fixtures/index');
const { loadJson, uniqueName } = require('../utils/testData');

let lastCreatedAccountName = '';

When('the user creates an Account from test data', async ({ accountsCreatePage }) => {
  const data = loadJson('data/accounts.json').validAccount;
  const accountName = uniqueName(data.name);
  lastCreatedAccountName = accountName;
  await accountsCreatePage.createAccount(accountName, { website: data.website });
});

Then('the user should see the created Account in the list', async ({ accountsCreatePage }) => {
  await accountsCreatePage.verifyAccountVisible(lastCreatedAccountName);
});