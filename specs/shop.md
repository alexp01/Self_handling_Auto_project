# Shop spec

URL: https://www.w3schools.com/playwright/practice/shop.html

## SHOP-01: Default products
**Steps:**
1. Open the page

**Expected:**
- "5 products" is shown, with these prices:
  - Laptop Stand $29.99
  - USB-C Cable $9.50
  - Wireless Mouse $19.99
  - Keyboard $49.00
  - Webcam $39.90
- The cart shows 0 items, total $0.00

## SHOP-02: Add products to the cart
**Steps:**
1. Add Laptop Stand, USB-C Cable, then Laptop Stand again

**Expected:**
- The cart shows 3 items, total $69.48

## SHOP-03: Search products
**Steps:**
1. Add a product to the cart
2. Search "USB-C CABLE"

**Expected:**
- Only USB-C Cable is listed, and "1 product" is shown
- The cart does not change

## SHOP-04: Search with no match
**Steps:**
1. Search "zzzz"

**Expected:**
- No product is listed, and "0 products" is shown

## SHOP-05: Products match the API response
**Steps:**
1. Open the page and capture the response of `GET api/products.php`

**Expected:**
- The response status is 200 and its `products` list is not empty
- The page shows exactly the products in the response: same number, same order
- Each product shows the name and price from the response, with the price as `$` and 2 decimals (`9.5` → `$9.50`)
- The number of products shown (e.g. "5 products") matches the response
