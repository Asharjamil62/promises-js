# JavaScript Promises Order Demo

A small practice project that shows how a JavaScript Promise works, using a simple order form.

## How it works

1. Click **CLICK HERE** to show the order form.
2. Enter a quantity and click **PLACE ORDER**.
3. A quantity from 1 to 10 resolves the Promise and shows a success message.
4. Anything else rejects the Promise and shows an error message.

`.then()` handles the success message and `.catch()` handles the error.

## Built with

- HTML
- CSS
- JavaScript (no libraries)

## Run it

Download the project and open `index.html` in a browser.

## Files

- `index.html`: the button and order form
- `style.css`: the styling
- `app.js`: the click events and the Promise
