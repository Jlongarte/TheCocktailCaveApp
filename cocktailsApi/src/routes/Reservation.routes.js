const express = require("express");
const router = express.Router();
const { createReservation } = require("../controllers/Reservation.controller");


router.post("/reserve", createReservation);

module.exports = router;