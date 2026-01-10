🚀 Task Tracker

A full-stack task management web application with JWT-based authentication and a protected user dashboard. Built as part of a Frontend Developer Intern assignment to demonstrate frontend-backend integration, authentication, and scalable architecture.

✨ Features
- User authentication using JWT (Register & Login)
- Protected dashboard routes
- User profile fetched from backend
- Create, update, delete tasks (CRUD)
- Task status and priority management
- Search and filter tasks
- Real-time task progress tracking
- Secure APIs with auth middleware

🛠 Tech Stack
Frontend
1. React (Vite)
2. TypeScript
3. Tailwind CSS
4. Axios
5. React Router
Backend
1. Node.js
2. Express.js
3. MongoDB (Mongoose)
4. JWT Authentication
5. bcrypt for password hashing

🏗 Architecture Overview

        React Frontend  →  Express REST API  →  MongoDB

                ↑                |

                └── JWT Auth ────┘

- Frontend communicates with backend using REST APIs
- JWT tokens are stored in localStorage and sent via Authorization headers
- Backend APIs are protected using authentication middleware
- MongoDB stores user and task data

🔐 API Endpoints
Auth
- POST /auth/register — Register new user
- POST /auth/login — Login user
- GET /auth/profile — Get logged-in user profile
Tasks (Protected)
- GET /tasks — Fetch all tasks
- POST /tasks — Create task
- PUT /tasks/:id — Update task
- DELETE /tasks/:id — Delete task

📈 Scalability Considerations
- Stateless JWT-based authentication allows horizontal scaling
- APIs can be containerized and deployed behind load balancers
- MongoDB indexing can improve query performance
- Redis can be added for caching frequently accessed data
- Separate services can be created for auth and task management in production

⚙️ Setup Instructions
Backend
>>cd backend

>>npm install

>>npx nodemon server.js

Create .env file:
>>MONGO_URI=your_mongodb_connection_string

>>JWT_SECRET=your_secret_key

Frontend
>>cd frontend

>>npm install

>>npm run dev

📦 Postman Collection

All APIs were tested using Postman.
Requests include JWT token in Authorization header for protected routes.

📦 API Testing & Logs

Postman collection and backend runtime logs are available in the `docs/` folder:

- `docs/Task-Tracker-API.postman_collection.json`
- `docs/backend-logs.txt`

All protected APIs use JWT token via Authorization header.


👩‍💻 Author
Keerthi
Frontend Developer Intern Applicant