import { test, expect, type Page } from '@playwright/test';

// Spec: specs/login.md

// Public demo credentials of the practice site
const USER = 'student';
const PASSWORD = 'w3schools';

const loginButton = (page: Page) => page.getByRole('button', { name: 'Log in' });
const myAccount = (page: Page) => page.getByRole('heading', { name: 'My account' });

async function login(page: Page, username: string, password: string) {
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await loginButton(page).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('login.html');
});

test('LOGIN-01: Log in with valid credentials', {
  annotation: {
    type: 'description',
    description: 'A user with valid credentials can log in and sees the account page.',
  },
}, async ({ page }) => {
  await login(page, USER, PASSWORD);

  await expect(myAccount(page)).toBeVisible();
  await expect(page.getByText('Welcome, student!')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Go to the shop' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Log out' })).toBeVisible();
});

test('LOGIN-02: User stays logged in', {
  annotation: {
    type: 'description',
    description: 'The login is kept after going Back in the browser and after a reload.',
  },
}, async ({ page }) => {
  await login(page, USER, PASSWORD);
  await page.getByRole('link', { name: 'Go to the shop' }).click();
  await expect(page).toHaveURL(/shop\.html$/);

  await page.goBack();
  await expect(myAccount(page)).toBeVisible();

  await page.reload();
  await expect(myAccount(page)).toBeVisible();
});

test('LOGIN-03: Log out', {
  annotation: {
    type: 'description',
    description: 'Logging out shows the login form again, and the user stays logged out after a reload.',
  },
}, async ({ page }) => {
  await login(page, USER, PASSWORD);
  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(loginButton(page)).toBeVisible();

  await page.reload();
  await expect(loginButton(page)).toBeVisible();
});

test('LOGIN-04: Spaces around the username are ignored', {
  annotation: {
    type: 'description',
    description: 'Spaces before and after the username do not prevent the login.',
  },
}, async ({ page }) => {
  await login(page, `  ${USER}  `, PASSWORD);

  await expect(myAccount(page)).toBeVisible();
});

test('LOGIN-05: Wrong credentials', {
  annotation: {
    type: 'description',
    description: 'A wrong password shows an error and the user stays on the login form.',
  },
}, async ({ page }) => {
  await login(page, USER, 'wrong-password');

  await expect(page.getByRole('alert')).toHaveText('Wrong username or password.');
  await expect(loginButton(page)).toBeVisible();
});

test('LOGIN-06: Empty fields', {
  annotation: {
    type: 'description',
    description: 'Submitting the form without username and password shows an error.',
  },
}, async ({ page }) => {
  await login(page, '', '');

  await expect(page.getByRole('alert')).toHaveText('Please enter username and password.');
});
