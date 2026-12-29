const base = require('playwright-bdd');
const logger = require('../utils/logger');

const test = base.test.extend({
  runLogger: async ({}, use) => {
    await use(logger);
  },
});

module.exports = { test };