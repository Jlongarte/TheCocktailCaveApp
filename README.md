# 🍹 The Cocktail Cave

The Cocktail Cave is a full-stack web application designed for a premium cocktail bar. Users can explore an exquisite catalog of 
cocktails filtered by their primary alcohol base and seamlessly book a table through an integrated online reservation system.

## 🌐 Live Demo
- **Frontend (Netlify):** [https://thecocktailcave.netlify.app](https://thecocktailcave.netlify.app)
- **Backend API (Render):** [https://cocktailsapi-1.onrender.com](https://cocktailsapi-1.onrender.com)

---

## 🛠️ Tech Stack & Architecture

The project is built using a modern **MERN** decoupled architecture:

- **Frontend:** React, React Router, Vite, Framer Motion (for smooth animations), and pure CSS modules.
- **Backend:** Node.js, Express.js, Mongoose.
- **Database:** MongoDB Atlas (Cloud Database).
- **Media Storage:** Cloudinary (Dynamic static delivery for optimal performance).
- **Hosting:** - Frontend hosted on **Netlify** with proxy rewrites.
  - Backend hosted on **Render** (Linux environment).

---

## 📁 Repository Structure (Decoupled Monorepo)

```text
theCocktailCave-main/
│
├── theCocktailCave/               # FRONTEND (React App)
│   ├── src/
│   │   ├── components/            # Reusable UI parts (Forms, Cards, etc.)
│   │   ├── pages/                 # Main Views (Home, Menu, BookATable)
│   │   └── App.jsx
│   ├── netlify.toml               # Deployment & Proxy configuration
│   └── package.json
│
└── cocktailsApi/                  # BACKEND (Express API)
    ├── src/
    │   ├── config/                # Database configuration (db.js)
    │   ├── controllers/           # Request handlers (Reservation.controller.js)
    │   ├── models/                # Mongoose Schemas (Cocktail, Reservation, User)
    │   ├── routes/                # Express Routers (Cocktail.routes, Reservation.routes)
    │   └── seed/                  # Database population scripts
    ├── index.js                   # Application entry point
    └── package.json

## 🚀 Key Features & Implementation Details

### 📅 Online Reservations Schema
Reservations are stored permanently in cloud clusters via a robust backend endpoint checking field completeness against a Mongoose Schema:
- **Model Properties:** `name` (String), `phone` (String), `date` (String/Date Format), `time` (String), and optional `comment` string tags.

### 🖼️ Cloudinary CDN Strategy
Images are served directly as absolute URLs linked to a dedicated Cloudinary bucket storage ecosystem (`https://res.cloudinary.com/dzo0dufcr/image/upload/`), reducing load times on the server instance.

---

## License
This project was developed as an academic web application for educational purposes. Feel free to use the source code to learn or improve your development skills.
