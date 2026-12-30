import { expect, Locator, Page } from '@playwright/test';

export class NamePage {
  private readonly nameInput: Locator;

  constructor(private readonly page: Page) {
    this.nameInput = page.getByRole('textbox', { name: 'Enter Name' });
  }

  async open(): Promise<void> {
    await this.page.goto('https://testautomationpractice.blogspot.com/');
  }

  async enterName(name: string): Promise<void> {
    await this.nameInput.fill(name);
  }

  async expectNameVisible(name: string): Promise<void> {
    await expect(this.nameInput).toBeVisible();
    await expect(this.nameInput).toHaveValue(name);
  }
}
