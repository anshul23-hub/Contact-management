# Contacts Manager - MERN Stack

A modern, minimalistic, and scalable full-stack MERN application for managing contacts.

## Features
- Complete CRUD functionality for Contacts
- Search by Name and Email with regex (Case-insensitive)
- Server-side Pagination
- Clean, dark-mode inspired minimal UI design
- Form Validations and Centralized Error Handling

## Tech Stack
- Frontend: React.js (Vite), Axios, Lucide React, Custom CSS
- Backend: Node.js, Express.js, MongoDB + Mongoose

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- MongoDB installed locally or MongoDB Atlas URI

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (already included) or ensure it has:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/contact-manager
   ```
4. Start the server:
   ```bash
   node server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

## Deployment

### Backend (Render or similar)
1. Push your repository to GitHub.
2. Go to [Render](https://render.com/), create a new "Web Service", and select your repo.
3. Build Command: `npm install` (make sure your Render root directory is set to `backend/`)
4. Start Command: `node server.js`
5. Add Environment Variables: `MONGODB_URI` (your production DB URL) and `NODE_ENV=production`.

### Frontend (Netlify or Vercel)
1. Set the root directory to `frontend/`.
2. Build Command: `npm run build`
3. Publish directory: `dist/`
4. Make sure to add the Environment Variable `VITE_API_URL` with your Render backend URL (e.g., `https://my-backend.onrender.com/api/contacts`).

Enjoy your Contact Manager!
