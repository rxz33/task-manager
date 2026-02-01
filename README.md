# Task Management System  
**Full Stack Development Internship – Skill Assessment (Global Trend)**

---

## Project Overview

This project is a **Task Management Web Application** developed as part of the Full Stack Development Internship skill assessment for **Global Trend**.

The application demonstrates core full stack development fundamentals, including **RESTful API design, MVC-style backend architecture, database persistence, and frontend–backend integration**. 

---

## Tech Stack

### Frontend
- React  
- JavaScript
- HTML5  
- CSS  
- Axios  

### Backend
- Node.js  
- Express.js  
- RESTful APIs  
- MVC-style architecture (Controllers, Routes, Models)  

### Database
- MongoDB (Mongoose ODM)

### Tools & Practices
- Git & GitHub  
- Environment variables using dotenv    

---

## Architecture & Design

The backend follows a **clear separation of concerns**, inspired by **MVC architecture commonly used in Laravel-based applications**:

- **Models** manage database schemas and data logic  
- **Controllers** handle business logic and request processing  
- **Routes** define REST API endpoints  

This structure ensures scalability, readability, and ease of maintenance, and allows smooth adaptability to backend frameworks such as **Laravel**.

---

## Features

- Create tasks with title, description, and status  
- View all tasks in a structured list  
- Update task details and status  
- Delete tasks  
- Persistent data storage  
- Clean and minimal UI suitable for internal/admin use  

---

## API Endpoints

| Method | Endpoint       | Description          |
|------|----------------|----------------------|
| POST | `/tasks`       | Create a new task    |
| GET  | `/tasks`       | Fetch all tasks      |
| PUT  | `/tasks/:id`   | Update a task        |
| DELETE | `/tasks/:id` | Delete a task        |

---

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)  
- MongoDB (local or cloud)  
- Git  

---

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

## Environment Configuration

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
PORT=5000
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Developer
Rashi Gupta  github@rxz33


