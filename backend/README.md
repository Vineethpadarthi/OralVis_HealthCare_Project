# OralVis Healthcare Backend

Express.js backend for OralVis Healthcare web app.

## Features
- JWT authentication (Technician & Dentist roles)
- SQLite database (via Prisma ORM)
- Cloudinary image uploads
- REST API for login, upload, view scans
- PDF report generation

## Setup
1. Install dependencies:
   ```sh
   npm install
   ```
2. Set up environment variables (see `.env.example`).
3. Run migrations:
   ```sh
   npx prisma migrate dev --name init
   ```
4. Start server:
   ```sh
   npm run dev
   ```

## Endpoints
- POST /api/auth/login
- POST /api/scans/upload (Technician)
- GET /api/scans (Dentist)
- GET /api/scans/:id/pdf (Dentist)
