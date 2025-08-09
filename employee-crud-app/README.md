# Employee CRUD App (React + ag-Grid, Node/Express, PostgreSQL)

## Overview
This project contains:
- **frontend/** — React app using **ag-grid-react** to display employee data, with an external input to filter via Grid API.
- **backend/** — Node.js + Express REST API that connects to PostgreSQL using `pg`.
- **sql/create_table.sql** — SQL to create the `employees` table.

## Quick start

### Backend
1. Ensure PostgreSQL is running and create a database (example: `employee_db`).
2. Run the SQL in `sql/create_table.sql`.
3. Copy `.env.example` to `.env` and update DB connection values.
4. From `backend/`:
   ```bash
   npm install
   npm start
   ```
   Backend will run on port 4000 by default.

### Frontend
From `frontend/`:
```bash
npm install
npm start
```
Frontend will run on port 3000 by default and expects the backend at `http://localhost:4000`.

## Notes
- The ag-Grid instance is referenced using `useRef` and filters are applied programmatically using `gridRef.current.api.setFilterModel(...)` and `gridRef.current.api.onFilterChanged()`.
- This is a minimal starter — add validation, authentication, and production readiness where necessary.
