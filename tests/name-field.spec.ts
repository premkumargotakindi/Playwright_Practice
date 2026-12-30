import { test, expect } from '@playwright/test';

test('enters and displays a name', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const nameInput = page.getByRole('textbox', { name: 'Enter Name' });
  await nameInput.fill('prem');

  await expect(nameInput).toBeVisible();
  await expect(nameInput).toHaveValue('prem');

  await page.waitForTimeout(5000); // Wait for 5 seconds to observe the result
});

