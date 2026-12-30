import { expect, test } from '@playwright/test';

test('serves the portfolio header, hero, about and experience sections', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Angular Frontend Developer');
  await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
  await expect(
    page.getByRole('region', { name: 'Entender el problema antes de resolverlo' }),
  ).toBeVisible();

  await page.getByRole('link', { name: 'Sobre mí' }).click();
  await expect(page).toHaveURL(/#about$/);

  await expect(page.getByRole('region', { name: 'Trayectoria profesional' })).toBeVisible();
  await page.getByRole('link', { name: 'Experiencia' }).click();
  await expect(page).toHaveURL(/#experience$/);

  const headerPosition = await page
    .getByRole('banner')
    .evaluate((header) => getComputedStyle(header).position);
  expect(headerPosition).toBe('sticky');
});
