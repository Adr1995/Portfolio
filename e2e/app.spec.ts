import { expect, test } from '@playwright/test';

test('serves the initial application shell', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('Base de la aplicación lista.')).toBeVisible();
});
