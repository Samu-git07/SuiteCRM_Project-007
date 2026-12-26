// Generated from: features\07_accounts\accounts.feature
import { test } from "../../../steps/fixtures.js";

test.describe('SuiteCRM 8 Accounts Module', () => {

  test('User logs in and navigates to the Accounts module', async ({ Given, When, Then, accountsPage, page }) => { 
    await Given('the user opens the SuiteCRM login page', null, { accountsPage }); 
    await Given('the user is logged in with valid credentials from environment variables', null, { accountsPage }); 
    await When('the user navigates to the Accounts module', null, { accountsPage }); 
    await Then('the user should see the Accounts list page', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\07_accounts\\accounts.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given the user opens the SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given the user is logged in with valid credentials from environment variables","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When the user navigates to the Accounts module","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then the user should see the Accounts list page","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 29891720