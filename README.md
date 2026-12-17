# Name/Value Manager

A small web application for entering and managing a list of name/value pairs.
Written in plain HTML, CSS and JavaScript, without any third-party libraries.

## How to run

Open `index.html` in any browser. No installation is needed.

## Features

- Add a pair in the format `name = value` (spaces around `=` are ignored).
- Names and values may contain only Latin letters (a-z, A-Z) and digits (0-9).
  Invalid pairs are not added.
- **Sort by Name** and **Sort by Value** sort the list in ascending order.
- **Delete** removes all selected items (use `Ctrl` or `Shift` for multiple selection).
- Responsive layout: the page adapts to phones, tablets and resized desktop windows.

## Usability improvements

- A pair can be added by pressing **Enter**, not only with the Add button.
- Errors are shown under the input field instead of blocking `alert` windows,
  and the input is highlighted in red. The message disappears when the user starts typing.
- The text stays in the field after an error, so it can be corrected without retyping.
- After a pair is added, the input is cleared and keeps the focus for the next entry.
- Exact duplicates (the same name and value) are not added to the list.

## Notes

- Sorting treats digits as numbers: `2` goes before `10`, and `item2` before `item10`.
  Numbers go before text.
- The duplicate check is case-sensitive: `Hello=World` and `hello=world` are different pairs.

## Project structure

- `index.html` - page markup
- `script.js` - application logic
- `reset.css` - CSS reset
- `style.css` - main styles
- `media.css` - styles for small screens
