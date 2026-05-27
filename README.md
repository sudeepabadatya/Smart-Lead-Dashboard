# Smart Leads Dashboard

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

# Smart Leads Dashboard

A scalable full-stack Lead Management platform built with the MERN stack, designed with production-grade architecture, secure authentication, advanced analytics, and a modern SaaS-inspired user experience.

The project goes beyond traditional CRUD applications by implementing activity diff tracking, MongoDB aggregation pipelines, role-based access control, dynamic filtering, and Docker-based deployment workflows.

---

# Screenshots

## Dashboard

![Dashboard](./assets/dashboard.png)

## Leads

![Leads](./assets/leads.png)

## Analytics

![Analytics](./assets/analytics.png)

## Settings

![Settings](./assets/settings.png)

---

# Features

## Core Features

- 🔐 JWT Authentication with bcrypt password hashing
- 👥 Role-based access control (Admin / Sales)
- 📋 Full Lead CRUD operations
- 🔎 Advanced filtering by status, source, search, and sorting
- ⚡ Debounced search for optimized API calls
- 📄 Backend pagination using skip/limit
- 📤 CSV export functionality
- 🌙 Global dark mode support
- 📱 Fully responsive dashboard UI
- 📊 Analytics dashboard with charts
- 🧩 Reusable component architecture
- 🛡️ Centralized API error handling

---

## Standout Features

- 🧠 Activity log system with field-level diff tracking
- 📈 MongoDB aggregation pipelines for analytics
- 🏗️ Service-layer architecture separated from controllers
- 🧪 Generic ApiResponse<T> TypeScript pattern
- ⚙️ Dynamic MongoDB filter builder
- 🚦 API rate limiting against brute-force attacks
- 🧼 NoSQL injection prevention using mongo-sanitize
- 🐳 Full Docker Compose setup
- 🔄 Optimistic UI updates
- 📦 Strict TypeScript architecture

---

# Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, TypeScript, TailwindCSS, Zustand, Recharts |
| Backend | Node.js, Express.js, TypeScript, MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| DevOps | Docker, Docker Compose |
| State Management | Zustand |
| Charts | Recharts |

---

# Project Structure

```bash
smart-leads-dashboard/
│
├── frontend/                 # React frontend application
│
│   ├── src/
│   │
│   ├── api/                  # Axios API layer
│   ├── components/           # Reusable UI components
│   ├── charts/               # Analytics charts
│   ├── context/              # Zustand stores
│   ├── hooks/                # Custom reusable hooks
│   ├── layouts/              # Shared layouts
│   ├── pages/                # Route pages
│   ├── routes/               # Protected routes
│   ├── types/                # Shared TypeScript interfaces
│   └── utils/                # Utility functions
│
├── backend/                  # Express backend application
│
│   ├── src/
│   │
│   ├── controllers/          # HTTP handlers
│   ├── services/             # Business logic layer
│   ├── routes/               # API routes
│   ├── middleware/           # Auth & validation middleware
│   ├── models/               # MongoDB models
│   ├── validators/           # Request validators
│   ├── types/                # Shared backend types
│   └── utils/                # Helper functions
│
├── docker-compose.yml
├── README.md
└── .env
```

---

# Getting Started

# Option 1 — Docker (Recommended)

## Prerequisites

- Docker
- Docker Compose

## Run Project

```bash
docker compose up --build
```

Frontend:

```bash
http://localhost:5173
```

Backend:

```bash
http://localhost:5000
```

---

# Option 2 — Manual Setup

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## MongoDB

Ensure MongoDB is running locally or use MongoDB Atlas.

---

# Environment Variables

## Backend `.env`

| Variable | Description | Example |
|---|---|---|
| PORT | Backend server port | `5000` |
| MONGO_URI | MongoDB connection string | `mongodb://localhost:27017/smartcrm` |
| JWT_SECRET | JWT signing secret | `supersecretjwtkey` |
| NODE_ENV | Runtime environment | `development` |

---

## Frontend `.env`

| Variable | Description | Example |
|---|---|---|
| VITE_API_URL | Backend API URL | `http://localhost:5000/api` |

---

# API Documentation

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/leads` | Get paginated leads | Admin / Sales |
| POST | `/api/leads` | Create lead | Admin / Sales |
| PUT | `/api/leads/:id` | Update lead | Admin / Sales |
| DELETE | `/api/leads/:id` | Delete lead | Admin |
| GET | `/api/leads/:id` | Get single lead | Admin / Sales |
| GET | `/api/analytics` | Analytics dashboard data | Admin / Sales |
| GET | `/api/activities` | Activity logs | Admin / Sales |
| GET | `/api/settings/profile` | Get user profile | Admin / Sales |
| PUT | `/api/settings/profile` | Update profile | Admin / Sales |
| PUT | `/api/settings/password` | Change password | Admin / Sales |

---

# Example API Response

## Request

```http
GET /api/leads?page=1&limit=10&status=Qualified&source=Instagram&search=rahul
```

---

## Response

```json
{
  "success": true,
  "data": [
    {
      "_id": "684f92a4d12ab21e7b1f0012",
      "name": "Rahul Sharma",
      "email": "rahul@gmail.com",
      "status": "Qualified",
      "source": "Instagram",
      "createdAt": "2026-05-12T10:20:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 24,
    "totalPages": 3
  }
}
```

---

# Architecture Decisions

## Why Service Layer?

Business logic is separated from controllers to keep controllers lightweight and scalable.

---

## Why Zustand?

Zustand provides lightweight global state management with minimal boilerplate compared to Redux.

---

## Why Aggregation Pipelines?

MongoDB aggregation pipelines efficiently generate analytics directly from the database layer.

---

## Why Denormalized Activity Logs?

Activity logs preserve historical field changes even if original lead data changes later.

---

## Why Promise.all for Pagination?

Lead fetching and total document count run concurrently for better API performance.

---

# Security Measures

| Security Layer | Protection |
|---|---|
| JWT Authentication | Secure stateless authentication |
| bcrypt | Password hashing |
| Helmet | Secure HTTP headers |
| Rate Limiting | Prevent brute-force attacks |
| mongo-sanitize | Prevent NoSQL injection |
| Role Middleware | RBAC protection |
| Validation Middleware | Input validation |

---

# Git Commit Convention

```bash
feat: add analytics aggregation
fix: resolve JWT auth bug
refactor: move logic to service layer
style: improve dashboard spacing
docs: update README
```

---

# Future Improvements

- Real-time notifications
- Email automation workflows
- Team collaboration features
- AI lead scoring
- WebSocket live analytics

---

# Author

Sudeepa Badatya

Full Stack Developer | MERN Stack | TypeScript

```