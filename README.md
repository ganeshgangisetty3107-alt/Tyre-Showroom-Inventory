# TyreStock Pro — Tyre Showroom Inventory Management

A responsive HTML/CSS/JavaScript frontend with a Node.js + Express backend and a persistent SQLite database. It manages showroom and store-room stock separately.

## Requirements
- Node.js 20 or newer
- Internet connection during first install (to download npm packages)

## Run locally (Windows)
1. Extract the ZIP folder.
2. Install Node.js from https://nodejs.org/ if it is not installed.
3. Open the extracted `TyreShowroomInventory` folder.
4. Click the address bar in File Explorer, type `cmd`, and press Enter.
5. Run:
   ```bash
   npm install
   npm start
   ```
6. Open http://localhost:3000 in Chrome or Edge.

## Initial login accounts
- Administrator: `admin` / `Admin@123`
- Employee: `staff` / `Staff@123`

Change these passwords / create new accounts after the first login. The demo accounts are seeded only when the database is first created.

## Data storage and backup
- SQLite database: `data/tyre_inventory.sqlite`
- Session database: `data/sessions.sqlite`
- Back up the entire `data` folder while the server is stopped. Do not delete it if you want to retain your stock and transaction history.
- The database is created automatically on first start.

## Included features
- Dashboard with stock cards, daily sales, gross profit estimate, low-stock alerts, recent transactions and a 7-day sales chart.
- Tyre model management with separate showroom and warehouse quantities, purchase/selling prices and minimum stock alert.
- Sales with location-specific stock validation and immediate stock reduction.
- Stock transfers with paired stock movements; total inventory does not change.
- Admin stock adjustments.
- Transaction history and administrator sale cancellation/reversal.
- Date-range reports and Excel/PDF transaction exports.
- Administrator and employee roles with account management.
- SQLite persistence across refreshes and restarts.

## Important notes before production use
- Change `SESSION_SECRET` to a long random secret in your deployment environment.
- Change the initial passwords and use HTTPS in production.
- This is a local single-business starter. For multiple simultaneous remote branches, deploy behind HTTPS with managed backups and operational monitoring.
- The report's gross profit is calculated as sale price minus the tyre model's currently stored purchase price. If purchase prices change over time, add purchase-cost snapshots/batch costing before relying on historical profit for accounting.
- Daily reports are based on recorded stock movement timestamps. Keep the server clock and business timezone correct.
