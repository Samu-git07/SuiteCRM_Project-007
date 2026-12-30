const { expect } = require('@playwright/test');
const { BaseModulePage } = require('./BaseModulePage');

class CasesCreatePage extends BaseModulePage {
  constructor(page, log) {
    super(page, log);

    this.accountContainer = page
      .locator('scrm-dynamic-field.dynamic-field-name-account_name')
      .first();

    this.accountCombobox = this.accountContainer
      .locator('[role="combobox"]')
      .first();

    this.subjectInput = page
      .locator('strong', { hasText: /SUBJECT/i })
      .locator('xpath=following::input[1] | following::textarea[1]')
      .first();
  }

  async createCase(subject, accountName) {
    await this.openCreateForm('/#/cases/edit', this.saveButton);
    await this.page.keyboard.press('Escape');

    // 1. Fill Subject
    await this.subjectInput.fill(subject);

    // 2. Select Account Name from the PrimeNG relate dropdown
    await this.accountCombobox.click();

    const overlay = this.page
      .locator('p-overlay:visible, .p-dropdown-panel:visible')
      .last();
    await overlay.waitFor({ state: 'visible', timeout: 8000 });

    const filterInput = overlay
      .locator('input.p-dropdown-filter, input[type="text"], input')
      .first();
    await filterInput.waitFor({ state: 'visible', timeout: 5000 });

    const realOptions = overlay
      .locator('li.p-dropdown-item:visible, [role="option"]:visible')
      .filter({ hasNotText: /No results|Select an item/i });

    // Type character-by-character so PrimeNG's remote search triggers
    await filterInput.fill('');
    await filterInput.pressSequentially(accountName || 'a', { delay: 100 });
    await this.page.waitForTimeout(800);

    // Fallback to broad search ('a') if specific accountName has no results
    if (!(await realOptions.first().isVisible({ timeout: 5000 }).catch(() => false))) {
      await filterInput.fill('');
      await filterInput.pressSequentially('a', { delay: 100 });
      await this.page.waitForTimeout(800);
      await realOptions.first().waitFor({ state: 'visible', timeout: 8000 });
    }

    const candidate = accountName
      ? realOptions.filter({ hasText: new RegExp(accountName, 'i') }).first()
      : realOptions.first();

    const targetOption = (await candidate.count()) ? candidate : realOptions.first();
    await targetOption.waitFor({ state: 'visible', timeout: 5000 });
    await targetOption.click();

    // Confirm Account Name actually updated before saving
    await expect(this.accountCombobox).not.toHaveText(/Select an item/i, {
      timeout: 8000,
    });

    // 3. Dismiss any lingering overlay and save
    await this.page.keyboard.press('Escape');
    await this.saveButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyCaseVisible(subject) {
    await this.page
      .waitForURL((url) => !url.hash.includes('/edit'), { timeout: 15000 })
      .catch(() => {});

    const locator = this.page.getByText(new RegExp(subject, 'i')).first();
    if (!(await locator.isVisible({ timeout: 5000 }).catch(() => false))) {
      await this.page.reload({ waitUntil: 'domcontentloaded' });
    }

    await expect(locator).toBeVisible({ timeout: 20000 });
  }
}

module.exports = { CasesCreatePage };