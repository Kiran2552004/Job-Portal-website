# TalentHub – Full-Stack Job Portal (MERN Stack)

A production-ready Job Portal web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Supports two user roles: **Job Seekers** and **Recruiters**, with a complete set of features for managing job listings and applications.

---

## 🚀 Features

### Authentication
- JWT-based register / login / logout
- HTTP-only cookie + Authorization header dual-mode token
- Role-based route protection (Recruiter / Job Seeker)

### Recruiter
- Post, edit, and delete job listings
- Set salary, location type (remote / hybrid / onsite), employment type, experience level
- View all applicants per job with master-detail layout
- Update application status: Pending → Reviewing → Shortlisted → Hired / Rejected
- Dashboard with stats and recent activity

### Job Seeker
- Browse and search jobs with keyword, location, and multi-filter sidebar
- Apply to jobs with a cover letter modal
- Track application status in real time
- Withdraw pending applications

### General
- Responsive UI across mobile, tablet, and desktop
- Dark-mode-first design with glassmorphism, gradient accents, and micro-animations
- Paginated job listings with advanced filters
- Profile management and password change

---

## 🗂 Project Structure

```
Job Portal website/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   └── applicationController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT protect + role authorize
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   └── applicationRoutes.js
│   ├── utils/
│   │   └── sendToken.js
│   ├── server.js               # Express entry point
│   └── .env                    # Environment variables
│
└── frontend/                   # React + Vite app
    ├── src/
    │   ├── api/
    │   │   └── index.js        # Axios instance + API modules
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── JobCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── contexts/
    │   │   └── AuthContext.jsx  # Auth state management
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Jobs.jsx        # Browse with filters
    │   │   ├── JobDetail.jsx   # Apply with cover letter
    │   │   ├── Profile.jsx
    │   │   ├── recruiter/
    │   │   │   ├── RecruiterDashboard.jsx
    │   │   │   ├── PostJob.jsx
    │   │   │   ├── EditJob.jsx
    │   │   │   ├── MyJobs.jsx
    │   │   │   └── Applicants.jsx
    │   │   └── seeker/
    │   │       └── MyApplications.jsx
    │   ├── App.jsx             # Routes + Toaster
    │   ├── main.jsx
    │   └── index.css           # Design system (CSS variables)
    └── index.html
```

---

## ⚙️ Prerequisites

- **Node.js** v18+ and npm v9+
- **MongoDB** (local installation *or* [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier)

---

## 🔧 Setup & Installation

### 1. Clone or open the project

```bash
cd "Job Portal website"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Edit `backend/.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

> **Using MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string:
> `mongodb+srv://<user>:<password>@cluster.mongodb.net/jobportal`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

The frontend `.env` is pre-configured for local development:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## ▶️ Running the Application

Open **two terminals** simultaneously:

**Terminal 1 – Backend:**
```bash
cd backend
npm run dev
```
Server starts at: `http://localhost:5000`

**Terminal 2 – Frontend:**
```bash
cd frontend
npm run dev
```
App starts at: `http://localhost:5173`

---

## 🧪 API Endpoints

### Auth  `/api/auth`
| Method | Endpoint        | Access  | Description                |
|--------|-----------------|---------|----------------------------|
| POST   | `/register`     | Public  | Register new user          |
| POST   | `/login`        | Public  | Login and receive JWT      |
| POST   | `/logout`       | Private | Logout (clears cookie)     |
| GET    | `/me`           | Private | Get current user           |
| PUT    | `/profile`      | Private | Update profile             |
| PUT    | `/password`     | Private | Change password            |

### Jobs  `/api/jobs`
| Method | Endpoint        | Access            | Description                   |
|--------|-----------------|-------------------|-------------------------------|
| GET    | `/`             | Public            | Get all jobs (with filters)   |
| GET    | `/:id`          | Public            | Get single job                |
| GET    | `/my-jobs`      | Recruiter         | Get recruiter's own jobs      |
| POST   | `/`             | Recruiter         | Create job listing            |
| PUT    | `/:id`          | Recruiter (owner) | Update job listing            |
| DELETE | `/:id`          | Recruiter (owner) | Delete job listing            |

### Applications  `/api/applications`
| Method | Endpoint              | Access     | Description                     |
|--------|-----------------------|------------|---------------------------------|
| POST   | `/:jobId/apply`       | Job Seeker | Apply for a job                 |
| GET    | `/my-applications`    | Job Seeker | Get seeker's applications       |
| DELETE | `/:id`                | Job Seeker | Withdraw application            |
| GET    | `/recruiter`          | Recruiter  | All applications for recruiter  |
| GET    | `/job/:jobId`         | Recruiter  | Applicants for specific job     |
| PUT    | `/:id/status`         | Recruiter  | Update application status       |

---

## 🎨 Tech Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React 18, Vite, React Router v6 |
| Styling   | Vanilla CSS (custom design system) |
| Icons     | Lucide React                  |
| Toasts    | React Hot Toast               |
| HTTP      | Axios                         |
| Backend   | Node.js, Express.js           |
| Database  | MongoDB, Mongoose             |
| Auth      | JWT, bcryptjs                 |
| CORS      | cookie-parser, cors           |

---

## 🔑 Test Credentials

After seeding (or registering manually):

| Role         | Email                  | Password  |
|--------------|------------------------|-----------|
| Job Seeker   | seeker@demo.com        | demo123   |
| Recruiter    | recruiter@demo.com     | demo123   |

> Register these accounts yourself through the `/register` page using the role selector.

---

## 🌐 Deployment Notes

**Backend (e.g. Render / Railway):**
- Set all `.env` variables in the hosting dashboard
- Set `NODE_ENV=production`
- Set `FRONTEND_URL` to your Vercel/Netlify domain

**Frontend (e.g. Vercel / Netlify):**
- Set `VITE_API_URL` to your backend URL
- Configure SPA redirect: all routes → `index.html`

---

## 📄 License

MIT – Free to use for portfolio, learning, and commercial projects.
