# Spendwise — Personal Finance and Expense Tracker

A frontend-only React project with simulated registration/login, individual browser-local user data, transaction management, budgets, reports, profile, and settings.

## Requirements
- Node.js 18 or later
- npm

## Run locally
1. Extract the ZIP file.
2. Open the extracted `spendwise-upgraded` folder in VS Code.
3. Open Terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Pages
- Home
- Register / Login
- Overview dashboard
- Transactions (add, edit, delete, search, filter, CSV export)
- Budgets (create and update category limits)
- Reports (monthly and category summaries)
- Profile
- Settings (export and reset local data)

## Demo account behavior
- Create an account using the registration tab.
- Log in using the same email and password.
- Each account gets a separate local-storage key for transactions and budgets.
- Log out and create another account to see a separate dataset in the same browser.

## Important limitations
This is a frontend-only academic/demo implementation. Authentication is simulated and passwords are stored in browser local storage in plain text. Financial data is also stored only in the current browser on the current device. It is **not secure authentication**, does not sync across devices, and does not provide real server-side access control. Do not use real passwords or sensitive financial information. For a production multi-user system, use Firebase Authentication or another trusted backend and enforce user-level database security rules.

## Main structure
```text
src/
  App.jsx
  main.jsx
  data.js
  styles.css
  components/
    Header.jsx
    Sidebar.jsx
    StatCard.jsx
    TransactionModal.jsx
    TransactionTable.jsx
  pages/
    Home.jsx
    Overview.jsx
    Transactions.jsx
    Budgets.jsx
    Reports.jsx
    Profile.jsx
    Settings.jsx
```
