# Smart Lock System

A smart lock system for a hotel-style booking and access control application, built as a full-stack project with a Next.js frontend and an Express/MongoDB backend.

## Project Overview

This repository contains:

- `apps/web/smart-hotel-rfid-system/apps/web/smart-lock-system/`: Next.js frontend application for guest, admin, and reception interfaces.
- `apps/web/smart-hotel-rfid-system/apps/server/`: Express.js backend API for authentication, room management, bookings, RFID device access, and reports.
- `iot/`: Placeholder for IoT-related files and device integration (not documented in this README).

## Key Features

- Guest booking flow and room availability.
- Admin dashboard with booking, tags, and report management.
- Reception login and verification screens.
- RFID-based access control and device authentication.
- MongoDB-backed data models for users, bookings, rooms, tags, devices, and logs.

## Folder Structure

```
apps/
  web/
    smart-hotel-rfid-system/
      apps/
        server/             # Backend API server
        web/
          smart-lock-system/ # Frontend Next.js app
iot/                       # IoT-related project files
mongo.png                  # Database connection visualization or architecture image
```

## Backend

Path: `apps/web/smart-hotel-rfid-system/apps/server/`

### Tech stack

- Node.js
- Express.js
- MongoDB / Mongoose
- JWT authentication
- bcryptjs for password hashing
- dotenv for environment configuration

### Main scripts

- `npm install` - install backend dependencies
- `npm run dev` - start backend with `nodemon`
- `npm start` - run backend server

### Important files

- `src/server.js` - Express server entry point
- `src/app.js` - middleware and route registrations
- `src/config/db.js` - MongoDB connection setup
- `src/routes/` - API route definitions
- `src/controllers/` - request handlers
- `src/models/` - Mongoose data models
- `src/middleware/` - authentication and authorization middleware

## Frontend

Path: `apps/web/smart-hotel-rfid-system/apps/web/smart-lock-system/`

### Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- ESLint

### Main scripts

- `npm install` - install frontend dependencies
- `npm run dev` - start Next.js development server
- `npm run build` - build production assets
- `npm run start` - start built production app
- `npm run lint` - run ESLint checks

### Main folders

- `app/` - Next.js app routes and layouts
- `components/` - reusable UI components and guards
- `lib/` - shared fetch helpers and API utilities
- `public/` - static assets

## Setup Instructions

### 1. Backend setup

```powershell
cd "apps/web/smart-hotel-rfid-system/apps/server"
npm install
```

Copy or create a `.env` file with the required environment variables, such as:

```env
MONGODB_URI=<your-mongo-connection-string>
JWT_SECRET=<your-jwt-secret>
PORT=5000
```

Then run:

```powershell
npm run dev
```

### 2. Frontend setup

```powershell
cd "apps/web/smart-hotel-rfid-system/apps/web/smart-lock-system"
npm install
npm run dev
```

### 3. Access the app

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

> Adjust ports in `.env` or server configuration if needed.

## Notes

- The backend is configured as an ES module project (`type: module`).
- The frontend uses the Next.js App Router with multiple layouts and role-specific pages.
- If MongoDB is not available locally, use a hosted MongoDB service and update `MONGODB_URI`.

## Contribution

This repository appears to be a final year project implementation. Contributions should be coordinated with the project owner to preserve intended workflows and access rules.

## License

Add a license here if desired.
