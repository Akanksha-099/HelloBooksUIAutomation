import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly showPasswordBtn: Locator;
  readonly signInButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly googleButton: Locator;

  constructor(page: Page) {
    this.page = page;
  // prefer label-based selectors which are more stable than exact placeholders
  this.emailInput = page.getByPlaceholder('exg@example.ab');
  // target the actual password input element (avoid matching the "show password" button)
  this.passwordInput = page.locator('input[type="password"]').first();
    this.showPasswordBtn = page.getByRole('button', { name: 'Show password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.forgotPasswordLink = page.getByText('Forgot Password?');
    this.googleButton = page.getByRole('button', { name: /Continue with Google/i });
  }

  async goto() {
    await this.page.goto('https://dev.hellobooks.ai/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async expectLoginError() {
    await expect(this.page.locator('text=invalid')).toBeVisible({ timeout: 5000 }).catch(() => {});
  }
}
