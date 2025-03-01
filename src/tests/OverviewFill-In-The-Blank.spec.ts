import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test('simple test to verify Playwright setup', async ({ page }) => {
  await page.goto('http://ec2-18-209-57-71.compute-1.amazonaws.com');
  await expect(page).toHaveTitle("Runestone Academy");
});

