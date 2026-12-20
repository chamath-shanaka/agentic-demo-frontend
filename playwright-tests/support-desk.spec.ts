
import { test, expect } from '@playwright/test';

// Test 1: submit a ticket and wait for investigation
test('submit ticket and complete investigation', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  // Fill in ticket details
  await page.getByRole('textbox', { name: 'Title' }).fill('Login issue');
  await page.getByRole('textbox', { name: 'Description' })
    .fill(
      "I'm getting logged out every time I refresh the page. It started after the last update. I'm using Chrome."
    );
  await page.getByRole('button', { name: 'Submit ticket' }).click();

  // Wait until investigation is ready for approval
  await expect(
    page.getByRole('heading', { name: 'Investigation agent' })
  ).toBeVisible({ timeout: 10000 });

  // await expect(
  //   page.getByRole('button', { name: 'Approve' })
  // ).toBeVisible();
});


// Test 2: Approve the investigation and get resolution
test('approve investigation and get resolution', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  // Fill in ticket details
  await page.getByRole('textbox', { name: 'Title' }).fill('Login issue');
  await page.getByRole('textbox', { name: 'Description' })
    .fill(
      "I'm getting logged out every time I refresh the page. It started after the last update. I'm using Chrome."
    );
  await page.getByRole('button', { name: 'Submit ticket' }).click();

  // Wait until investigation is ready for approval
  await expect(
    page.getByRole('heading', { name: 'Investigation agent' })
  ).toBeVisible({ timeout: 10000 });

  // approve the investigation
  await page.getByRole('button', { name: 'Approve' }).click();

  // verify that Agent 3 has completed its work
  await expect(
    page.getByRole('heading', { name: 'Resolution agent' })
  ).toBeVisible({ timeout: 10000 });
});
