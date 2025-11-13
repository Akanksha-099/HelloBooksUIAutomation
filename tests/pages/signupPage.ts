import { Page, Locator, expect } from '@playwright/test';

export class SignupPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly showPasswordBtn: Locator;
  readonly showConfirmBtn: Locator;
  readonly termsCheckbox: Locator;
  readonly signUpButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.getByPlaceholder('Enter your first name');
    this.lastName = page.getByPlaceholder('Enter your last name');
  this.emailInput = page.getByPlaceholder('Enter your working email address');
  // target password inputs directly to avoid matching associated "show" buttons
  this.passwordInput = page.locator('input[type="password"]').first();
  // confirm password typically is the second password input; fallback to placeholder
  this.confirmPasswordInput = page.getByPlaceholder('Re-enter your password').or(page.locator('input[type="password"]').nth(1));
    this.showPasswordBtn = page.getByRole('button', { name: 'Show password' });
    this.showConfirmBtn = page.getByRole('button', { name: 'Show confirm password' });
    this.termsCheckbox = page.getByRole('checkbox');
    this.signUpButton = page.getByRole('button', { name: 'Sign Up' });
  }

  async goto() {
    await this.page.goto('https://dev.hellobooks.ai/register');
  }

  async fillForm(firstName: string, lastName: string, email: string, password: string, confirm?: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirm ?? password);
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  async submit() {
    await this.signUpButton.click();
  }

  async expectValidation(message: string) {
    // look specifically for inline error elements (they use a red text class in the app)
    const errorLocator = this.page.locator('.text-red-600').filter({ hasText: message });
    await expect(errorLocator.first()).toBeVisible({ timeout: 5000 });
  }
}
