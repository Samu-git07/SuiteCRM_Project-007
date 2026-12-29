const { When, Then } = require('../fixtures');
const { loadJson, uniqueName } = require('../utils/testData');

const casesData = loadJson('cases.json');
let lastCreatedCaseSubject = '';

When('the user creates a Case using valid test data', async ({ casesCreatePage }) => {
  lastCreatedCaseSubject = uniqueName(casesData.validCase.subject);
  await casesCreatePage.createCase(lastCreatedCaseSubject, casesData.validCase.accountName);
});

Then('the newly created Case should be visible', async ({ casesCreatePage }) => {
  await casesCreatePage.verifyCaseVisible(lastCreatedCaseSubject);
});