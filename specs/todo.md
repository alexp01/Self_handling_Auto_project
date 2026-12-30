# ToDo spec

URL: https://www.w3schools.com/playwright/practice/todo.html

## TODO-01: Add items
**Steps:**
1. Add "Milk", then "Bread"

**Expected:**
- Items are listed in creation order, last added is last
- The input is emptied after each add
- The counter shows "2 items left"

## TODO-02: Duplicate names and special characters
**Steps:**
1. Add "Milk" twice
2. Add `<b>é&"☺</b>`

**Expected:**
- All 3 items are listed, with the text exactly as typed

## TODO-03: Mark an item Done and Undone
**Steps:**
1. Add 2 items
2. Tick the first item
3. Untick it

**Expected:**
- After ticking: the item is checked and the counter shows "1 item left"
- After unticking: the item is unchecked and the counter shows "2 items left"

## TODO-04: Filter items
**Steps:**
1. Add 3 items and tick the second
2. Click "Active", then "Done", then "All"

**Expected:**
- Active: only the 2 items not done
- Done: only the ticked item
- All: the 3 items in creation order

## TODO-05: Delete an item
**Steps:**
1. Add 2 items
2. Delete the first

**Expected:**
- Only the second item remains
- The counter shows "1 item left"

## TODO-06: Empty item is not added
**Steps:**
1. Click "Add" with an empty input, then with only spaces

**Expected:**
- The list stays empty and the counter shows "0 items left"
