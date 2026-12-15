# CampusEase

A campus-services application prototype with an Expo mobile frontend and a Node.js backend.

## Application modules

- Classroom booking and classroom information.
- Timetable and faculty locator screens.
- Notifications, authentication and student profile interface.

The source contains corresponding screens, API routes and database models; runtime behavior has not been independently verified.

## Technology stack

- Mobile: React Native, Expo, React Navigation, Axios and AsyncStorage.
- Backend: Node.js, Express, Mongoose, MongoDB, JWT and bcryptjs.

## Repository structure

| Directory | Purpose |
| --- | --- |
| `campusease-frontend/` | Mobile application and navigation |
| `campusease-backend/` | API server, routes, models and middleware |

## Local development

Use a separate local MongoDB database and newly generated development credentials. Do not reuse configuration from the repository history.

Backend:

```bash
cd campusease-backend
npm ci
npm start
```

Frontend (separate terminal):

```bash
cd campusease-frontend
npm ci
npm start
```

Copy `campusease-backend/.env.example` to `campusease-backend/.env`, then configure the backend environment and frontend API address for your own development environment before running. Expo provides local device and emulator development options.

## Status and security

This is a development prototype. End-to-end behavior and production readiness have not been independently verified. Repository hygiene and credential review are required before public deployment. Keep environment files, generated dependencies and local IDE files out of version control. Rotate any previously committed active credentials.
