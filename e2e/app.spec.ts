import { expect, test } from '@playwright/test';

test('serves the portfolio header and hero', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Angular Frontend Developer',
  );
  await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
});
