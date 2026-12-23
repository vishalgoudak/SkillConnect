# SkillConnect

A beginner-friendly full-stack SkillConnect starter project.

## Stack
- Frontend: HTML, CSS, vanilla JavaScript
- Backend: Node.js and Express
- Database: MySQL

## 1. Requirements
Install Node.js (LTS) and MySQL Server. MySQL Workbench is used to run the SQL script.

## 2. Create the database
1. Open MySQL Workbench and connect to your local MySQL server.
2. Open `database/schema.sql`.
3. Execute the script (lightning button).
4. Confirm that `skillconnect_db` and its tables appear in Schemas.

## 3. Configure environment
1. In the project root, copy `.env.example` and name the copy `.env`.
2. Set `DB_PASSWORD` to your own MySQL password.
3. Set a long, private `JWT_SECRET`.
4. Set `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD`.
5. Never upload `.env` to GitHub.

## 4. Install packages
Open the VS Code terminal in the SkillConnect folder:

```bash
npm install
```

## 5. Create the first admin
Run this once after the database is created and `.env` is configured:

```bash
npm run create-admin
```

The admin password is stored as a bcrypt hash, not plain text.

## 6. Start the website
```bash
npm run dev
```
Open `http://localhost:3000`.

## 7. Main API endpoints
- `GET /api/health` - checks API and MySQL connection
- `POST /api/auth/register` - create learner account
- `POST /api/auth/login` - log in
- `GET /api/auth/me` - current signed-in user
- `GET /api/resources?type=skill&search=web` - list/search opportunities
- `POST /api/resources` - admin creates a resource
- `POST /api/applications` - logged-in learner applies to a job/internship
- `GET /api/applications/mine` - learner views own applications
- `GET /api/applications` - admin views all applications
- `POST /api/contacts` - send a contact message

## Important notes
- Internship and job records in the starter database are examples, not verified vacancies.
- This is a learning starter, not a production-ready service. Before public deployment, add stronger validation, CSRF-safe session handling or secure cookie authentication, email verification, password reset, audit logging, and production security review.
- The login demo stores a bearer token in browser localStorage for simplicity. Do not treat this as the preferred production authentication design.
