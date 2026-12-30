import { test, expect, type Page } from '@playwright/test';

// Spec: specs/shop.md

const products = (page: Page) => page.getByTestId('product');
const status = (page: Page) => page.getByRole('status');

async function addToCart(page: Page, name: string) {
  await products(page).filter({ hasText: name }).getByRole('button', { name: 'Add to cart' }).click();
}

async function expectProducts(page: Page, expected: { name: string; price: string }[]) {
  await expect(products(page).getByRole('heading')).toHaveText(expected.map((p) => p.name));
  await expect(products(page).getByText('$')).toHaveText(expected.map((p) => p.price));
}

async function expectCart(page: Page, count: string, total: string) {
  await expect(page.getByTestId('cart-count')).toHaveText(count);
  await expect(page.getByTestId('cart-total')).toHaveText(total);
}

test('SHOP-01: Default products', {
  annotation: {
    type: 'description',
    description: 'The 5 default products are shown with their prices, and the cart is empty.',
  },
}, async ({ page }) => {
  await page.goto('shop.html');

  await expect(status(page)).toHaveText('5 products');
  await expectProducts(page, [
    { name: 'Laptop Stand', price: '$29.99' },
    { name: 'USB-C Cable', price: '$9.50' },
    { name: 'Wireless Mouse', price: '$19.99' },
    { name: 'Keyboard', price: '$49.00' },
    { name: 'Webcam', price: '$39.90' },
  ]);
  await expectCart(page, '0', '$0.00');
});

test('SHOP-02: Add products to the cart', {
  annotation: {
    type: 'description',
    description: 'The cart counts the added products, including the same one twice, and shows the right total.',
  },
}, async ({ page }) => {
  await page.goto('shop.html');
  await addToCart(page, 'Laptop Stand');
  await addToCart(page, 'USB-C Cable');
  await addToCart(page, 'Laptop Stand');

  await expectCart(page, '3', '$69.48');
});

test('SHOP-03: Search products', {
  annotation: {
    type: 'description',
    description: 'Search ignores upper/lower case, shows only the matching product and does not change the cart.',
  },
}, async ({ page }) => {
  await page.goto('shop.html');
  await addToCart(page, 'Laptop Stand');
  await page.getByLabel('Search products').fill('USB-C CABLE');

  await expectProducts(page, [{ name: 'USB-C Cable', price: '$9.50' }]);
  await expect(status(page)).toHaveText('1 product');
  await expectCart(page, '1', '$29.99');
});

test('SHOP-04: Search with no match', {
  annotation: {
    type: 'description',
    description: 'A search without any match shows an empty list and "0 products".',
  },
}, async ({ page }) => {
  await page.goto('shop.html');
  await expect(status(page)).toHaveText('5 products');
  await page.getByLabel('Search products').fill('zzzz');

  await expect(products(page)).toHaveCount(0);
  await expect(status(page)).toHaveText('0 products');
});

test('SHOP-05: Products match the API response', {
  annotation: {
    type: 'description',
    description: 'Every product returned by api/products.php is shown on the page with the right name, price and order.',
  },
}, async ({ page }) => {
  const responsePromise = page.waitForResponse('**/api/products.php');
  await page.goto('shop.html');
  const response = await responsePromise;

  expect(response.status()).toBe(200);
  const body: { products: { name: string; price: number }[] } = await response.json();
  expect(body.products.length).toBeGreaterThan(0);

  await expectProducts(
    page,
    body.products.map((p) => ({ name: p.name, price: `$${p.price.toFixed(2)}` })),
  );
  const count = body.products.length;
  await expect(status(page)).toHaveText(`${count} ${count === 1 ? 'product' : 'products'}`);
});
