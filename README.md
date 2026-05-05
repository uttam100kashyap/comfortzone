# ComfortZone

ComfortZone is a full-stack hotel discovery and booking platform built with React, Node.js, Express, and MongoDB.

The project includes:
- a React frontend for hotel search and booking
- a Node.js/Express backend API
- MongoDB Atlas for users, hotels, and bookings
- a working local setup for VS Code

## Stack

- Frontend: React 18, React Router, Axios, React Hot Toast
- Backend: Node.js, Express, Mongoose, JWT
- Database: MongoDB Atlas

## Project Layout

```text
comfortzone/
|-- package.json              # root helper scripts
|-- README.md
|-- server/                   # Express API
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- .env.example
|   `-- package.json
`-- src/                      # React frontend package
|   |-- package.json
|   |-- public/
|   |-- src/                  # active React source code
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- utils/
|   |   |-- App.js
|   |   `-- index.js
|   `-- .env.example
```

Note: the outer `src/` folder is the frontend project folder. The inner `src/src/`
folder is the normal React source folder used by Create React App.

## Local Setup

1. Clone the repo and open it in VS Code.
2. Install dependencies from the project root:

```bash
npm run install-all
```

3. Create your backend env file:

```bash
copy server\.env.example server\.env
```

4. Add your MongoDB URI and JWT secret in `server/.env`.
5. Start the backend:

```bash
cd server
npm start
```

6. In a second terminal, start the frontend:

```bash
cd src
npm start
```

## Local URLs

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- API health: `http://localhost:5000/api/health`

The frontend package proxies `/api` requests to the backend during development.

## Notes

- The active frontend source lives in `src/src`.
- The backend source lives in `server`.
- Never commit real credentials. Use `server/.env.example` and `src/.env.example` as templates.

## Suggested Next Steps

- Clean remaining lint warnings in the legacy pages
- Add stronger hotel image management for host listings
- Prepare a production deploy target such as Cloud Run + Firebase Hosting
