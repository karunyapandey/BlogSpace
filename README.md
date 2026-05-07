# BlogSpace

BlogSpace is a full-stack blogging platform with a React frontend and an Express backend.

## Project structure

- `backend/` - Express API, MongoDB models, authentication, and post endpoints
- `frontend/` - React app built with Create React App, Tailwind CSS, and client-side routing
- `start.ps1` / `start.bat` - scripts to start both backend and frontend together locally

## Getting started

### Install dependencies

From the root folder:

```powershell
cd d:\blog-project
cd backend
npm install
cd ..\frontend
npm install
```

### Run the app

Start backend and frontend separately:

- Backend: `cd backend && npm start`
- Frontend: `cd frontend && npm start`

Or use the provided root runners:

- Windows PowerShell: `.
un.ps1` (if configured)
- Windows CMD: `.
un.bat` (if configured)

### Notes

- Frontend runs on `http://localhost:3000`
- Backend runs on `http://localhost:5000`
- Make sure MongoDB is running and backend config is set correctly before using the app

## Repository

This repository is a single monorepo containing both backend and frontend code.

## Additional info

The frontend still contains its own `frontend/README.md` from Create React App. The file at this root path is the one shown on the GitHub repository homepage.
