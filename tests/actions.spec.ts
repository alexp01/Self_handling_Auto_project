import { test, expect, type Locator, type Page } from '@playwright/test';

// Spec: specs/actions.md

// Playwright's dragTo() moves the wrong card on this page, so the mouse is moved step by step
async function drag(page: Page, source: Locator, target: Locator) {
  await source.hover();
  await page.mouse.down();
  const box = (await target.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 10 });
  await page.mouse.up();
}

test.beforeEach(async ({ page }) => {
  await page.goto('actions.html');
});

test('ACTIONS-01: Click types', {
  annotation: {
    type: 'description',
    description: 'Click, double-click and right-click are each recognised by the button.',
  },
}, async ({ page }) => {
  const button = page.getByRole('button', { name: 'Click me' });
  const result = page.getByTestId('click-result');

  await button.click();
  await expect(result).toHaveText('Clicked');

  await button.dblclick();
  await expect(result).toHaveText('Double-clicked');

  await button.click({ button: 'right' });
  await expect(result).toHaveText('Right-clicked');
});

test('ACTIONS-02: Hover', {
  annotation: {
    type: 'description',
    description: 'The tooltip is shown only while the mouse is over the text.',
  },
}, async ({ page }) => {
  const tooltip = page.getByText('Tooltips appear when you hover.');
  await expect(tooltip).toBeHidden();

  await page.getByText('Hover over me').hover();
  await expect(tooltip).toBeVisible();

  await page.getByRole('heading', { name: 'Actions' }).hover();
  await expect(tooltip).toBeHidden();
});

test('ACTIONS-03: Save a note', {
  annotation: {
    type: 'description',
    description: 'A note can be saved with the button or with Ctrl+Enter, and the saved notes are counted.',
  },
}, async ({ page }) => {
  const notes = page.getByRole('textbox', { name: 'Notes' });
  const status = page.getByTestId('note-status');
  const total = page.getByTestId('saved-total');

  await notes.fill('Hello');
  await page.getByRole('button', { name: 'Save note' }).click();
  await expect(status).toHaveText('Note saved: Hello');
  await expect(notes).toHaveValue('');
  await expect(total).toHaveText('1');

  await notes.fill('Two');
  await notes.press('Control+Enter');
  await expect(status).toHaveText('Note saved: Two');
  await expect(notes).toHaveValue('');
  await expect(total).toHaveText('2');
});

test('ACTIONS-04: Empty note cannot be saved', {
  annotation: {
    type: 'description',
    description: 'The save button stays disabled when the note is empty or has only spaces.',
  },
}, async ({ page }) => {
  const save = page.getByRole('button', { name: 'Save note' });
  await expect(save).toBeDisabled();

  await page.getByRole('textbox', { name: 'Notes' }).fill('   ');
  await expect(save).toBeDisabled();
});

test('ACTIONS-05: Drag and drop', {
  annotation: {
    type: 'description',
    description: 'A card can be dragged from "To do" to "Done", and the done counter is updated.',
  },
}, async ({ page }) => {
  const toDo = page.getByLabel('To do', { exact: true });
  const done = page.getByLabel('Done', { exact: true });

  await drag(page, toDo.getByText('Write tests'), done);

  await expect(done.getByText('Write tests')).toBeVisible();
  await expect(toDo.getByText('Run tests')).toBeVisible();
  await expect(page.getByTestId('done-count')).toHaveText('1 card done');
});
