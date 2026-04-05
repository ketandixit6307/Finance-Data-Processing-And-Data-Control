# FinanceFlow - Structured Data Management System

FinanceFlow is a full-stack financial record management system built with Node.js, Express, and SQLite. It features a robust layered architecture, Role-Based Access Control (RBAC), and database-level aggregations for financial analytics.

## Tech Stack
- **Backend:** Node.js, Express
- **Database:** SQLite with Sequelize ORM
- **Authentication:** JSON Web Tokens (JWT)
- **Validation:** Joi
- **Frontend:** Vanilla JavaScript, CSS (Glassmorphism), HTML5

## Directory Structure
```text
/src
 ├── controllers/    # Request handling and response formatting
 ├── services/       # Business logic and database interactions
 ├── models/         # Sequelize schemas (User, Record)
 ├── routes/         # API endpoint definitions
 ├── middleware/     # Auth, RBAC, Validation, Error handling
 ├── utils/          # Helper functions
 ├── config/         # Database and env setup
 └── app.js          # Express app configuration
```

## Role Permissions
| Role | Permissions |
| :--- | :--- |
| **Viewer** | Read only access to records. |
| **Analyst** | Read access + Analytics/Dashboard summary. |
| **Admin** | Full CRUD access (Create, Read, Update, Delete) + Analytics. |

## API Endpoints
### Authentication
- `POST /api/auth/users/register`: Create a new user (admin/analyst/viewer).
- `POST /api/auth/users/login`: Authenticate and receive JWT.
- `GET /api/auth/users/profile`: Get current logged-in user details.

### Records
- `GET /api/records`: Fetch all user records.
- `POST /api/records`: Create a new record (Admin only).
- `PUT /api/records/:id`: Update a record (Admin only).
- `DELETE /api/records/:id`: Delete a record (Admin only).
- `GET /api/records/summary`: Get financial aggregations (Admin/Analyst only).

## How to Run
1. Clone the repository.
2. Run `npm install`.
3. Create a `.env` file with `JWT_SECRET` and `PORT` (defaults are provided).
4. Run `npm start` or `npm run dev` (for nodemon).
5. Open `http://localhost:5000` in your browser.

## Assumptions & Design Choices
- **Persistence:** SQLite was chosen for its simplicity and zero-configuration requirement for local development.
- **Aggregation:** Used Sequelize `fn` and `group` to perform calculations on the database level for efficiency.
- **Styling:** Vanilla CSS with custom glassmorphism effects to provide a premium feel without external UI frameworks.
- **Validation:** Joi is used to ensure data integrity and provide clear error messages to the client.
