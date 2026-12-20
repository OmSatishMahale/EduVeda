# EduVeda – Educational Learning Platform

EduVeda is a full-stack educational platform built using the MERN stack. It provides user authentication, role-based access control, and a centralized platform for managing and accessing educational resources.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Role-based access control (USER and ADMIN)
- Protected frontend routes
- User profile management
- Admin dashboard
- Create, view, and delete educational resources
- Resource filtering by subject and difficulty through resource information
- Input validation and structured API error responses

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API communication | Axios |
| Routing | React Router DOM |
| Development tools | VS Code, Postman, Git, GitHub |

## Project Architecture

```text
EduVeda/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## User Roles

### USER
- Register and log in.
- Access the user dashboard.
- View educational resources.
- Access their protected profile.

### ADMIN
- Access the administrator dashboard.
- Create educational resources.
- View available resources.
- Delete resources.

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Community Server or a MongoDB Atlas database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/OmSatishMahale/EduVeda.git
cd EduVeda
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/eduv_eda
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d
```

Use a strong private JWT secret. Never commit your actual `.env` file.

### 3. Start the backend

```bash
npm run dev
```

The backend API will run at:

`http://localhost:5000`

### 4. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a user | Public |
| POST | `/auth/login` | Authenticate a user | Public |
| GET | `/users/profile` | Get user profile | Authenticated |
| GET | `/users/admin` | Get admin dashboard data | Admin |
| GET | `/resources` | Retrieve resources | Authenticated |
| POST | `/resources` | Create a resource | Admin |
| DELETE | `/resources/:id` | Delete a resource | Admin |

Protected endpoints require a valid JWT in the Authorization header:

```text
Authorization: Bearer <your_token>
```

## Security and Validation

- Passwords are hashed before storage.
- JWT tokens are used to authenticate protected requests.
- Role-based middleware restricts administrator operations.
- Registration validates user input and prevents duplicate email registration.
- Public registration cannot assign the ADMIN role.
- Resource creation validates required fields, difficulty levels, and URLs.
- Sensitive environment variables are excluded from Git.

## Testing

API functionality has been tested using Postman, including:

- User registration and login
- Invalid email and input validation
- Duplicate email handling
- Password verification
- Role-based access control
- Resource creation and deletion
- Invalid resource IDs and URLs

## Future Improvements

- Learning progress tracking
- Resource search and filtering
- Educational content categorization
- File and document uploads
- Improved responsive user experience
- Automated backend testing

## Author

Developed as a full-stack MERN application.

## License

This project is currently intended for educational and assessment purposes.

## Application Screenshots

### Login Page
![Login Page](screenshots/image.png)

### Registration Page
![Registration Page](screenshots/CreateAccount.png)

### User Dashboard
![User Dashboard](screenshots/User_Dashboard.png.png)

### Learning Resources
![Learning Resources](screenshots/Learning_Resource.png.png)

### Admin Dashboard
![Admin Dashboard](screenshots/Admin_Dashboard1.png.png)
![Admin Dashboard - Additional View](screenshots/Admin_Dashboard2.png.png)