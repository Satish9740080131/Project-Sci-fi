# 🚀 Sci-Fi Cinema Browser

An interactive, beautiful web application for browsing the greatest science fiction movies. Built with React and Node.js.

## Features

- 🎬 Browse curated sci-fi movies
- 🔍 Search by title, director, or description
- ⭐ Filter by rating
- 📱 Responsive design
- 🎨 Beautiful gradient UI with glassmorphism effects
- 🚀 Fast and smooth animations

## Tech Stack

**Frontend:**
- React 19
- React Router
- Bootstrap 5
- Vite

**Backend:**
- Node.js
- Express
- CORS

## Getting Started

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Install Frontend Dependencies

```bash
cd my-app
npm install
```

### 3. Start the Backend Server

```bash
cd server
npm start
```

The API will run on `http://localhost:3001`

### 4. Start the Frontend

Open a new terminal:

```bash
cd my-app
npm run dev
```

The app will run on `http://localhost:5173`

## API Endpoints

- `GET /api/movies` - Get all movies (supports query params: search, year, minRating)
- `GET /api/movies/:id` - Get single movie by ID

## Project Structure

```
├── server/
│   ├── server.js          # Express server
│   ├── data/
│   │   └── movies.js      # Movie data
│   └── package.json
│
└── my-app/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── MovieCard.jsx
    │   │   └── SearchBar.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   └── MovieDetail.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── package.json
```

## Enjoy exploring sci-fi cinema! 🌌
