# Actions spec

URL: https://www.w3schools.com/playwright/practice/actions.html

## ACTIONS-01: Click types
**Steps:**
1. Click, double-click, then right-click "Click me"

**Expected:**
- The text changes to "Clicked", "Double-clicked", then "Right-clicked"

## ACTIONS-02: Hover
**Steps:**
1. Hover over "Hover over me", then move the mouse away

**Expected:**
- "Tooltips appear when you hover." is shown on hover, then hidden

## ACTIONS-03: Save a note
**Steps:**
1. Type "Hello" in Notes and click "Save note"
2. Type "Two" and press Ctrl+Enter

**Expected:**
- "Note saved: Hello", then "Note saved: Two" is shown
- The input is emptied after each save
- The number of notes saved today is 1, then 2

## ACTIONS-04: Empty note cannot be saved
**Steps:**
1. Leave Notes empty, then type only spaces

**Expected:**
- "Save note" stays disabled

## ACTIONS-05: Drag and drop
**Steps:**
1. Drag "Write tests" from "To do" to "Done"

**Expected:**
- "Write tests" is in "Done", "Run tests" stays in "To do"
- "1 card done" is shown
