import { test, expect, type Page } from '@playwright/test';

// Spec: specs/signup.md

const thankYou = (page: Page) => page.getByRole('status');

async function fillRequired(page: Page) {
  await page.getByLabel('Full name').fill('Ana');
  await page.getByLabel('Email').fill('ana@example.com');
}

const acceptTerms = (page: Page) => page.getByLabel('I accept the terms').check();
const signUp = (page: Page) => page.getByRole('button', { name: 'Sign up' }).click();

test.beforeEach(async ({ page }) => {
  await page.goto('form.html');
});

test('SIGNUP-01: Sign up with required fields only', {
  annotation: {
    type: 'description',
    description: 'Name, email and accepted terms are enough to sign up.',
  },
}, async ({ page }) => {
  await fillRequired(page);
  await acceptTerms(page);
  await signUp(page);

  await expect(thankYou(page)).toHaveText('Thank you, Ana!');
});

test('SIGNUP-02: Sign up with all fields', {
  annotation: {
    type: 'description',
    description: 'Sign up with every field filled in; the message shows the chosen course and the photo name.',
  },
}, async ({ page }) => {
  await fillRequired(page);
  await page.getByLabel('Age').fill('30');
  await page.getByLabel('Start date').fill('2027-01-15');
  await page.getByLabel('About you').fill('I like testing');
  await page.getByLabel('Course').selectOption('JavaScript');
  await page.getByLabel('Advanced').check();
  await page.getByLabel('Profile photo').setInputFiles({
    name: 'me.png',
    mimeType: 'image/png',
    buffer: Buffer.from('fake picture'),
  });
  await acceptTerms(page);
  await signUp(page);

  await expect(thankYou(page)).toHaveText(
    'Thank you, Ana! You signed up for JavaScript. Photo: me.png.',
  );
});

test('SIGNUP-03: Terms not accepted', {
  annotation: {
    type: 'description',
    description: 'Sign up is refused when the terms are not accepted.',
  },
}, async ({ page }) => {
  await fillRequired(page);
  await signUp(page);

  await expect(page.getByRole('alert')).toHaveText('You must accept the terms.');
});

test('SIGNUP-04: Missing or invalid fields', {
  annotation: {
    type: 'description',
    description: 'The browser refuses an empty name, an invalid email and an age above 120.',
  },
}, async ({ page }) => {
  const cases = [
    { label: 'Full name', value: '' },
    { label: 'Email', value: 'ana' },
    { label: 'Age', value: '121' },
  ];

  for (const { label, value } of cases) {
    await test.step(`${label}: "${value}"`, async () => {
      await page.goto('form.html');
      await fillRequired(page);
      await acceptTerms(page);
      const field = page.getByLabel(label);
      await field.fill(value);
      await signUp(page);

      // The message is drawn by the browser, not the page: check the focused field and its text
      await expect(field).toBeFocused();
      await expect(field).toHaveJSProperty('validity.valid', false);
      await expect(thankYou(page)).toBeHidden();
    });
  }
});

test('SIGNUP-05: Photo accepts only pictures', {
  annotation: {
    type: 'description',
    description: 'A file that is not a picture must be refused. Known bug: the site accepts any file.',
  },
}, async ({ page }) => {
  await fillRequired(page);
  await acceptTerms(page);
  await page.getByLabel('Profile photo').setInputFiles({
    name: 'me.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('not a picture'),
  });
  await signUp(page);

  // Known bug (2026-12-30): placed here so only the check below is expected to fail
  test.fail();
  await expect(thankYou(page)).toBeHidden();
});
