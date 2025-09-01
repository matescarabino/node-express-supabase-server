# node-express-supabase-server

Basic template to start backend projects with Node.js, TypeScript, Express, and Supabase.

## What is this project?

This repository is a ready-to-use template to serve as a base for new projects that require:
- Node.js
- TypeScript
- Express
- Supabase (as backend as a service and database)

All data for your application will be stored and managed in Supabase, which provides a PostgreSQL database, authentication, and instant APIs.

It includes initial configuration for linters, formatting, development scripts, and a modular structure for easy scaling.

## Requirements
- Node.js >= 18
- Yarn (or npm)
- Supabase account and project (to get the connection keys)

## Installation and usage
1. Clone this repository:
   ```bash
   git clone <repo-url>
   cd node-express-supabase-server
   ```
2. Install dependencies:
   ```bash
   yarn install
   # or
   npm install
   ```
3. Create a `.env` file at the root with your Supabase environment variables:
   ```env
   PORT=4000
   ENV=local
   
   SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   SUPABASE_KEY=your_supabase_api_key
   ```
4. In your Supabase project, create a `Users` table with:
   - `id` (integer, primary key, required, auto-increment)
   - `name` (text, required)
   - `lastName` (text, required)
   - `email` (text, unique, required)
   - `status` (text, required)

5. Start the server in development mode:

   ```bash
   yarn start
   # or
   npm run start
   ```

## Useful scripts
- `yarn start` — Starts the server with hot reload (nodemon)
- `yarn lint` — Lints the code
- `yarn format` — Formats the code
- `yarn type-check` — Checks TypeScript types


## Folder structure explained

- `src/` — Main source code folder.
   - `modules/` — Contains domain modules. Each module (e.g., `users`) groups its controller, service, repository, routes, and validation logic for better separation and scalability.
      - `controller/` — Request handlers and business logic entry points.
      - `domain/` — Service layer with business logic.
      - `repository/` — Data access logic (e.g., calls to Supabase).
      - `routes/` — Express route definitions for the module.
      - `zod-validations/` — Input validation schemas using Zod.
      - `types.ts` — TypeScript types for the module.
   - `libraries/` — Shared code such as middlewares, loaders (Express, Supabase), and utilities.
      - `middlewares/` — Express middlewares (e.g., error handling, validation).
      - `loaders/` — Initialization logic for libraries (Express, Supabase, etc).
   - `constants/` — Project-wide constants (e.g., paths, table names).
   - `types/` — Global TypeScript types (e.g., request types).

---
# Database

This project uses [Supabase](https://supabase.com/) as its database and backend as a service. All data is stored and managed in Supabase, which provides authentication, storage, and instant RESTful APIs for your tables. You will need to create your tables and manage your schema directly from the Supabase dashboard.

> **Note:** To use the REST API for users, you must create a `Users` table in your Supabase database with the required attributes (columns). Make sure the table structure matches the expected fields used by the API endpoints. Refer to the code in `src/modules/users` for the necessary attributes.

---
Ready to start your next Node + Express + Supabase project!
