const { expect } = require('@playwright/test');

class ContactsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Login selectors
    this.usernameInput = page.locator('input[name="username"], #user_name');
    this.passwordInput = page.locator('input[name="password"], #username_password');
    this.loginButton = page.locator('#login-button, button[type="submit"], input[type="submit"], #bigbutton').first();

    // Navigation selectors
    this.menuToggle = page.locator(
      'button[aria-label*="menu" i], button[aria-label*="toggle" i], .navbar-toggler, .menu-toggle, .toggle-menu'
    ).first();
    this.contactsNav = page.getByRole('link', { name: /Contacts/i }).first();
    this.contactsItem = page.locator('a, button, [role="menuitem"]').filter({ hasText: /^Contacts$/i }).first();

    // Contacts form selectors
    this.createContactBtn = page.getByRole('link', { name: /Create Contact|Create/i }).first();
    this.firstNameInput = page.locator('input[name="first_name"]');
    this.lastNameInput = page.locator('input[name="last_name"]');
    this.saveButton = page.getByRole('button', { name: /Save/i }).first();
  }

  async gotoLogin() {
    await this.page.goto('/');
  }

 async login(username, password) {
  await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
  await this.usernameInput.waitFor({ state: 'hidden', timeout: 15000 });
  await this.page.waitForLoadState('domcontentloaded');
}

  async navigateToContacts() {
    if (!(await this.contactsNav.isVisible().catch(() => false))) {
      if (await this.menuToggle.isVisible().catch(() => false)) {
        await this.menuToggle.click();
      }
    }

    const target = (await this.contactsNav.isVisible().catch(() => false))
      ? this.contactsNav
      : this.contactsItem;

    await target.waitFor({ state: 'visible', timeout: 15000 });
    await target.click();
    await this.page.waitForLoadState('networkidle');
  }

  async createContact(firstName, lastName) {
    await this.createContactBtn.click();
    await this.lastNameInput.waitFor({ state: 'visible' });
    if (firstName) {
      await this.firstNameInput.fill(firstName);
    }
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyContactVisible(fullName) {
    await expect(this.page.getByText(fullName).first()).toBeVisible();
  }
}

module.exports = { ContactsPage };