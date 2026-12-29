const { mergeTests } = require('@playwright/test');
const base = require('playwright-bdd');
const { test: baseTest } = require('./base.fixture');
const { accountsTest } = require('./accounts.fixture');
const { contactsTest } = require('./contacts.fixture');
const { casesTest } = require('./cases.fixture');

const test = mergeTests(baseTest, accountsTest, contactsTest, casesTest);
const { Given, When, Then } = base.createBdd(test);

module.exports = { test, Given, When, Then };