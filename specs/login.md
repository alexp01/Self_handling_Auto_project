# Login spec

URL: https://www.w3schools.com/playwright/practice/login.html

## LOGIN-01: Log in with valid credentials
**Steps:**
1. Enter username `student` and password `w3schools`
2. Click "Log in"

**Expected:**
- The heading is "My account"
- "Welcome, student!" is shown, with "Go to the shop" and "Log out"

## LOGIN-02: User stays logged in
**Steps:**
1. Log in
2. Click "Go to the shop", then go Back in the browser
3. Reload the page

**Expected:**
- "My account" is shown after Back and after the reload

## LOGIN-03: Log out
**Steps:**
1. Log in
2. Click "Log out"
3. Reload the page

**Expected:**
- The login form is shown after logging out and after the reload

## LOGIN-04: Spaces around the username are ignored
**Steps:**
1. Enter username `  student  ` and password `w3schools`
2. Click "Log in"

**Expected:**
- The user is logged in

## LOGIN-05: Wrong credentials
**Steps:**
1. Enter username `student` and a wrong password
2. Click "Log in"

**Expected:**
- "Wrong username or password." is shown
- The login form stays visible

## LOGIN-06: Empty fields
**Steps:**
1. Leave both fields empty
2. Click "Log in"

**Expected:**
- "Please enter username and password." is shown
