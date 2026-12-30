# SignUp spec

URL: https://www.w3schools.com/playwright/practice/form.html

## SIGNUP-01: Sign up with required fields only
**Steps:**
1. Enter full name "Ana" and email "ana@example.com"
2. Tick "I accept the terms"
3. Click "Sign up"

**Expected:**
- "Thank you, Ana!" is shown

## SIGNUP-02: Sign up with all fields
**Steps:**
1. Fill in full name "Ana", a valid email, age, start date and "About you"
2. Choose course "JavaScript" and level "Advanced"
3. Upload the profile photo `me.png`
4. Tick "I accept the terms" and click "Sign up"

**Expected:**
- "Thank you, Ana! You signed up for JavaScript. Photo: me.png." is shown

## SIGNUP-03: Terms not accepted
**Steps:**
1. Enter a valid name and email, leave the terms unticked
2. Click "Sign up"

**Expected:**
- "You must accept the terms." is shown

## SIGNUP-04: Missing or invalid fields
**Steps:**
1. Tick "I accept the terms"
2. Click "Sign up" once for each case: empty name, email `ana`, age `121`

**Expected:**
- The browser's validation message appears on the invalid field
- No "Thank you" message is shown

## SIGNUP-05: Photo accepts only pictures
**Known bug (2026-12-30):** the site accepts any file, so this scenario currently fails.

**Steps:**
1. Enter a valid name and email, and tick "I accept the terms"
2. Upload `me.txt` as the profile photo
3. Click "Sign up"

**Expected:**
- The file is refused and no "Thank you" message is shown
