# AI Resume Builder (Full-Stack Project)

This project is a full-stack web application that allows users to upload a resume, process it on the backend, improve the content using AI, and manage multiple improved versions.

It is designed to demonstrate real-world backend–frontend interaction, file handling, authentication, and API-based AI integration.

## Features

User Authentication: Secure Signup & Login flow.

Protected Routes: Backend security using JWT.

Resume Upload: PDF file handling with Multer.

PDF Text Extraction: Automated parsing on the backend.

AI Improvement: Dynamic tone and clarity adjustments via AI APIs.

Version History: Track and manage multiple iterations of a resume.

Dashboard UI: Professional frontend layout built with React & Bootstrap.

REST API: Clean architecture for frontend-backend communication.

## Tech Stack

### Frontend

React.js (Functional Components & Hooks)

Axios (API Requests)

Bootstrap (Responsive UI/UX)

Vite (Build Tool)

### Backend

Node.js & Express

MongoDB Atlas (Cloud Database)

Mongoose (ODM)

JWT (JSON Web Tokens)

Multer (Multipart Form Data)

pdf-parse (Text Extraction)

AI Integration

OpenAI-compatible API (Groq / OpenRouter / HuggingFace)

## Project Architecture

### Backend Structure

backend/
├── controllers/      # Business logic for requests
├── routes/           # API endpoint definitions
├── models/           # Mongoose schemas (User, Resume, Version)
├── middleware/       # Auth guards & file upload config
├── utils/            # Helper functions
├── app.js            # Express app setup
└── server.js         # Entry point (port listener)


### Frontend Structure

frontend/
├── components/       # Reusable UI elements (Widgets, Nav, etc.)
├── pages/            # View logic (Login, Dashboard, Profile)
├── api/              # Global Axios instance & interceptors
└── App.jsx           # Main router & layout provider


## Core Concepts Used

### 1. Authentication (JWT)

Secure password hashing.

Token-based session management.

Authorization headers for sensitive API calls.

### 2. REST API Design

Standardized endpoints for CRUD operations.

Proper HTTP status code usage (200, 401, 404, 500).

### 3. File Processing

Handling binary data (PDFs) through Multer.

Converting PDF buffers into raw text for AI consumption.

### 4. AI Logic

Prompt engineering for resume-specific tasks.

Handling asynchronous AI responses and streaming.

### 5. Database Versioning

Parent-child relationships between a "Master Resume" and its "Improved Versions."

## Application Flow

### Auth: 
User signs up or logs in to receive a JWT.

### Upload: 
User selects a PDF; the backend parses it immediately.

### AI Request: 
User selects a "Tone" (Formal/Modern) and triggers the AI.

### Processing: 
Backend communicates with the AI model.

### Persistence: 
The improved text is saved as a new version in MongoDB.

### Review: 
User views historical changes and selects the best version.

## Local Setup

### Backend

cd backend

npm install

# Add your .env variables (MONGO_URI, JWT_SECRET, AI_API_KEY)

node server.js


### Frontend

cd frontend

npm install

npm run dev


## Challenges Overcome

CORS Configuration: Enabling secure cross-origin resource sharing.

Hook Rules: Managing React state and effects in the correct order.

Real-time Updates: Integrating Socket.io for live market/process feedback.

Error Handling: Building robust try-catch blocks for external API failures.

## Author

Built as a practical learning project focused on real-world full-stack development and interview readiness.
