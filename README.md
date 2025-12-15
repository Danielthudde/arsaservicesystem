# Service System (Prototype)

A simple multi-page service/order system UI inspired by your screenshot.

## Pages
- `index.html` — Dashboard
- `orders.html` — Orders list + create order
- `order-detail.html` — Order detail + update status + work log
- `customers.html` — Customers list + add customer
- `customer-detail.html` — Customer detail + edit/delete
- `search.html` — Global search results
- `contact.html` — Contact/about

## Data
This prototype stores data in **localStorage** (your browser).
- Reset demo data: click **Reset demo data** in the sidebar.

## Run locally
Just open `index.html` in a browser.

If you want a local dev server (recommended):
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Deploy on GitHub Pages
Push this folder to a repo, then enable **GitHub Pages** from the repo settings.

> Note: This is frontend-only. Later you can replace the `updateDB(...)` calls with real API requests.
