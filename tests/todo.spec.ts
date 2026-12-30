import { test, expect, type Page } from '@playwright/test';

// Spec: specs/todo.md

const items = (page: Page) => page.getByRole('list', { name: 'Todos' }).locator('span');
const counter = (page: Page) => page.getByTestId('todo-count');

async function addItems(page: Page, ...names: string[]) {
  for (const name of names) {
    await page.getByLabel('New todo').fill(name);
    await page.getByRole('button', { name: 'Add', exact: true }).click();
    await expect(page.getByLabel('New todo')).toHaveValue('');
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('todo.html');
});

test('TODO-01: Add items', {
  annotation: {
    type: 'description',
    description: 'New items are added at the end of the list, and the counter is updated.',
  },
}, async ({ page }) => {
  await addItems(page, 'Milk', 'Bread');

  await expect(items(page)).toHaveText(['Milk', 'Bread']);
  await expect(counter(page)).toHaveText('2 items left');
});

test('TODO-02: Duplicate names and special characters', {
  annotation: {
    type: 'description',
    description: 'Items with the same name or with special characters are accepted and shown as typed.',
  },
}, async ({ page }) => {
  await addItems(page, 'Milk', 'Milk', '<b>é&"☺</b>');

  await expect(items(page)).toHaveText(['Milk', 'Milk', '<b>é&"☺</b>']);
});

test('TODO-03: Mark an item Done and Undone', {
  annotation: {
    type: 'description',
    description: 'An item can be marked Done and Undone, and the counter follows (it counts only items not done).',
  },
}, async ({ page }) => {
  await addItems(page, 'Milk', 'Bread');
  const milk = page.getByRole('checkbox', { name: 'Complete Milk' });

  await milk.check();
  await expect(milk).toBeChecked();
  await expect(counter(page)).toHaveText('1 item left');

  await milk.uncheck();
  await expect(milk).not.toBeChecked();
  await expect(counter(page)).toHaveText('2 items left');
});

test('TODO-04: Filter items', {
  annotation: {
    type: 'description',
    description: 'The Active, Done and All filters show only the matching items.',
  },
}, async ({ page }) => {
  await addItems(page, 'Milk', 'Bread', 'Eggs');
  await page.getByRole('checkbox', { name: 'Complete Bread' }).check();

  await page.getByRole('button', { name: 'Active', exact: true }).click();
  await expect(items(page)).toHaveText(['Milk', 'Eggs']);

  await page.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(items(page)).toHaveText(['Bread']);

  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(items(page)).toHaveText(['Milk', 'Bread', 'Eggs']);
});

test('TODO-05: Delete an item', {
  annotation: {
    type: 'description',
    description: 'Deleting an item removes only that item and updates the counter.',
  },
}, async ({ page }) => {
  await addItems(page, 'Milk', 'Bread');
  await page.getByRole('button', { name: 'Delete Milk' }).click();

  await expect(items(page)).toHaveText(['Bread']);
  await expect(counter(page)).toHaveText('1 item left');
});

test('TODO-06: Empty item is not added', {
  annotation: {
    type: 'description',
    description: 'An empty name, or one with only spaces, does not add an item.',
  },
}, async ({ page }) => {
  for (const text of ['', '   ']) {
    await page.getByLabel('New todo').fill(text);
    await page.getByRole('button', { name: 'Add', exact: true }).click();

    await expect(items(page)).toHaveCount(0);
    await expect(counter(page)).toHaveText('0 items left');
  }
});
