import { test, expect } from '@playwright/test';

// Spec: specs/navigation.md

test.beforeEach(async ({ page }) => {
  await page.goto('navigation.html');
});

test('NAVIGATION-01: Open the ToDo list', {
  annotation: {
    type: 'description',
    description: 'The link opens the ToDo page in the same tab.',
  },
}, async ({ page, context }) => {
  await page.getByRole('link', { name: 'Go to the todo list' }).click();

  await expect(page).toHaveURL(/todo\.html$/);
  await expect(page.getByRole('heading', { name: 'Todo List' })).toBeVisible();
  expect(context.pages()).toHaveLength(1);
});

test('NAVIGATION-02: Open the shop in a new tab', {
  annotation: {
    type: 'description',
    description: 'The link opens the Shop page in a new tab and keeps the original page open.',
  },
}, async ({ page }) => {
  const newTabPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open the shop in a new tab' }).click();
  const newTab = await newTabPromise;

  await expect(newTab).toHaveURL(/shop\.html$/);
  await expect(newTab.getByRole('heading', { name: 'Shop', exact: true })).toBeVisible();
  await expect(page).toHaveURL(/navigation\.html$/);
});

test('NAVIGATION-03: Open the help window', {
  annotation: {
    type: 'description',
    description: 'The button opens the Login page in a smaller new window and keeps the original page open.',
  },
}, async ({ page }) => {
  const helpPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Open help window' }).click();
  const help = await helpPromise;

  await expect(help).toHaveURL(/login\.html$/);
  await expect(help.getByRole('heading', { name: 'Log in' })).toBeVisible();
  const width = await page.evaluate(() => window.innerWidth);
  expect(await help.evaluate(() => window.innerWidth)).toBeLessThan(width);
  await expect(page).toHaveURL(/navigation\.html$/);
});
