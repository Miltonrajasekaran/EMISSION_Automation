import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async enterEmail(email: string) {
    const emailField = this.page.getByRole('textbox', { name: 'Email address' });
    await expect(emailField).toBeVisible({ timeout: 10000 });
    await emailField.fill(email);
  }

  async clickContinue() {
    await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async enterPassword(password: string) {
    const passwordField = this.page.getByRole('textbox', { name: 'Password' });
    await expect(passwordField).toBeVisible({ timeout: 10000 });
    await passwordField.fill(password);
  }

  async submitLogin() {
    await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
    await this.page.waitForURL('**/landing**', { timeout: 30000 });
  }

  async login(email: string, password: string) {
    await this.goto();
    await this.enterEmail(email);
    await this.clickContinue();
    await this.enterPassword(password);
    await this.submitLogin();
  }
}
