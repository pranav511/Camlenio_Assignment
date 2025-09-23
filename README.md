# Assignment Workflow Portal (Backend)

## Overview
Workflow-driven Assignment Management Portal with role-based access (Teacher / Student).  
Backend built with **Node.js + Express + MongoDB + JWT + bcrypt**.  
Focus: Backend APIs for managing assignments and submissions with authentication and role-based authorization.


## Folder Structure

assignment-portal/
│
├─ src/
│ ├─ controllers/
│ │ ├─ authController.js
│ │ ├─ assignmentController.js
│ │ └─ submissionController.js
│ │
│ ├─ middlewares/
│ │ └─ auth.js
│ │
│ ├─ models/
│ │ ├─ User.js
│ │ ├─ Assignment.js
│ │ └─ Submission.js
│ │
│ ├─ routes/
│ │ ├─ authRoutes.js
│ │ ├─ assignmentRoutes.js
│ │ └─ submissionRoutes.js
│ │
│ └─ server.js
│
├─ .env
├─ package.json
└─ README.md


## Setup & Run Locally

1. Clone repository:
```bash
git clone <repo-url>
cd assignment-portal-backend


2. Install dependencies:

npm install

3. Create .env file:

PORT=5000
MONGO_URI=mongodb://localhost:27017/camlenio
JWT_SECRET=yourStrongSecretKey

4. Start server (development):

npm run dev

Server runs on http://localhost:5000


API Documentation (Postman)
1. Authentication

Signup (Teacher/Student):

POST /api/auth/signup
Body: { name, email, password, role }


2. Login:

POST /api/auth/login
Body: { email, password }
Response: { token, role, name }

Assignment APIs (Teacher)

3. Create Assignment:

POST /api/assignments
Headers: Authorization: Bearer <token>
Body: { title, description, dueDate }


4. Get Assignments (Filter + Pagination):

GET /api/assignments?status=Draft&page=1&limit=5


5. Update Assignment:

PUT /api/assignments/:id
Body: { title?, description?, dueDate?, status? }


6. Delete Assignment (Draft only):

DELETE /api/assignments/:id

Submission APIs

7. Student submit assignment:

POST /api/submissions
Body: { assignmentId, answer }
Headers: Authorization: Bearer <student_token>


8. Student view own submissions:

GET /api/submissions/me


9. Teacher view submissions for an assignment:

GET /api/submissions/assignment/:assignmentId


10. Teacher mark submission as reviewed:

PUT /api/submissions/review/:submissionId




System Design Notes

Scalability

Use indexes for frequent queries (status, dueDate, assignment/student)

Separate read-heavy APIs via MongoDB replica sets for horizontal scaling

Caching

Cache Published assignments for students in Redis

Cache teacher dashboards if frequently accessed

Failure Handling

Atomic submission creation + unique index → prevents duplicate submissions

Near deadline → server-side validation + DB constraints

Schema Design

User: role-based (teacher/student), password hashed using bcrypt

Assignment: linked to teacher, status rules (Draft → Published → Completed)

Submission: unique per (assignment, student), can be marked reviewed

Postman / Testing Flow

Signup/Login teacher and student accounts

Teacher APIs: Create, update, delete assignments, filter by status, pagination

Student APIs: View only Published assignments, submit, view own submissions

Teacher review: View all submissions, mark as reviewed

Tips: Include JWT token in Authorization header for all protected APIs.

Video Demonstration

Record screen showing all features working:

Teacher dashboard (CRUD + filter + pagination)

Student dashboard (view Published + submit)

Teacher reviewing submissions

Authorization checks (student cannot delete assignments etc.)

Upload video to Google Drive / Dropbox and share link

Notes

Backend only (React frontend optional for extra points)

Proper error handling with HTTP status codes

Modular code structure (routes, controllers, models, middlewares)