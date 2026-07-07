# Dear Future Me - Government Arts College Time Capsule

A production-ready full-stack web app for collecting first-year student letters and delivering them during graduation.

## Tech Stack

- Frontend: React (Vite), Tailwind CSS, React Router, Axios, React Hot Toast
- Backend: Node.js, Express.js, MongoDB Atlas, Mongoose
- Auth: JWT, bcrypt-compatible admin password checking
- Email: Nodemailer
- Exports: CSV, Excel, PDF

## Project Structure

- `frontend` - Student and admin web interfaces
- `backend` - Secure API, mail workflows, logs, exports

## Environment Setup

### Backend

Copy `.env.example` to `.env` and configure values:

- MONGODB_URI
- JWT_SECRET
- ADMIN_EMAIL
- ADMIN_PASSWORD
- SMTP_HOST
- SMTP_PORT
- SMTP_EMAIL
- SMTP_PASSWORD
- CORS_ORIGIN

A `.env` file has already been created in this workspace with your provided MongoDB URI.

### Frontend

`.env` is configured with:

- VITE_API_URL=http://localhost:5000

## Run

### Backend

1. Open terminal in `backend`
2. Install: `npm install`
3. Start dev server: `npm run dev`

### Frontend

1. Open terminal in `frontend`
2. Install: `npm install`
3. Start dev server: `npm run dev`

## Core Features Implemented

- Emotional student journey:
  - Landing page
  - Student details page
  - Journal-style letter writing page
  - Confirmation page with Time Capsule ID
  - Closing message page
- Secure student submission with validation and sanitization
- Unique Time Capsule ID generation (`GAC-2026-XXXX`)
- Admin login with JWT
- Admin dashboard with stats, search, filtering, table actions
- View full letter in diary style
- Send single pending letter
- Resend sent/failed letter
- Edit student email before send
- Email preview before sending
- Bulk send all pending letters with confirmation
- Delivery logs per student
- Export letters in CSV, Excel, and PDF
- API rate limiting, protected routes, and centralized error handling
- Responsive design with calm, timeless visual language
- `gack.png` integrated as atmospheric background

## Important Security Note

Since the MongoDB connection string contains credentials, rotate the database password after deployment and keep `.env` out of source control.
