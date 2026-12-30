# Student Management REST API

## Technologies
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- bcrypt
- JWT
- Postman (API testing)

## Setup on Windows PowerShell

1. Install Node.js and PostgreSQL.
2. Create a PostgreSQL database named `student_management`.
3. Open this project folder in VS Code.
4. Install packages:

```powershell
npm install
```

5. Create the environment file:

```powershell
Copy-Item .env.example .env
```

6. Edit `.env` and enter your PostgreSQL password and a private JWT secret.
7. Create Prisma Client and database tables:

```powershell
npx prisma generate
npx prisma migrate dev --name init
```

8. Run the API:

```powershell
npm run dev
```

API base URL: `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Login and receive JWT | No |
| POST | `/api/students` | Create student | Yes |
| GET | `/api/students` | Get all own students | Yes |
| GET | `/api/students/:id` | Get student by ID | Yes |
| PUT | `/api/students/:id` | Update student | Yes |
| DELETE | `/api/students/:id` | Delete student | Yes |

For protected endpoints use:

`Authorization: Bearer YOUR_JWT_TOKEN`

## Example request bodies

Register:
```json
{
  "name": "Aarav Patil",
  "email": "aarav@example.com",
  "password": "StrongPass123"
}
```

Login:
```json
{
  "email": "aarav@example.com",
  "password": "StrongPass123"
}
```

Create student:
```json
{
  "name": "Riya Sharma",
  "email": "riya@example.com",
  "age": 21,
  "course": "MCA"
}
```

## Postman testing
Import `postman/Student_Management_API.postman_collection.json`.
Register a user, login, and copy the returned JWT token into the collection variable `token`.
Create a student and copy its returned ID into `studentId` for the Get, Update and Delete requests.

## Security
- Passwords are hashed using bcrypt.
- JWT is required for all student routes.
- Users can access only their own student records.
- Do not upload `.env` or share passwords, tokens or secrets.
