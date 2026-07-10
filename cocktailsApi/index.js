require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");
const cors = require("cors");
const cocktailsRouter = require("./src/routes/Cocktail.routes");
const ingredientsRouter = require("./src/routes/Ingredients.routes");
const reservationRouter = require("./src/routes/Reservation.routes");
const userRoutes = require("./src/routes/User.routes");

const server = express();

// Middlewares para procesar JSON y datos de formularios
server.use(express.urlencoded({ extended: true }));
server.use(express.json());

// Conexión a la Base de Datos
connectDB();

const PORT = process.env.PORT || 3000;

// Configuración limpia de CORS para Producción y Local
server.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// Enrutadores (Rutas de la API)
server.use("/", cocktailsRouter);
server.use("/ingredients", ingredientsRouter);
server.use("/user", userRoutes);
server.use("/api/forms", reservationRouter);

// Manejador de rutas no encontradas (404) - ¡Debe ir después de las rutas reales!
server.use((req, res) => {
  return res.status(404).json("Route not found");
});

// Manejador de errores global (500)
server.use((err, req, res, next) => {
  console.error("🔥GLOBAL ERROR :", err);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message,
    stack: err.stack,
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port: ${PORT} 💖💖💖`);
});
