import { test } from '@playwright/test';
import { NamePage } from './pages/name.page';

test('enters and displays a name using the page object', async ({ page }) => {
  const namePage = new NamePage(page);

  await namePage.open();
  await namePage.enterName('prem');
  await namePage.expectNameVisible('prem');
});
