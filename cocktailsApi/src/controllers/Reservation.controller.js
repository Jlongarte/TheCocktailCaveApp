const Reservation = require("../models/Reservation.model");

const createReservation = async (req, res, next) => {
  try {
    const { name, phone, date, time, comment } = req.body;

    
    const newReservation = new Reservation({
      name,
      phone,
      date,
      time,
      comment
    });

    const savedReservation = await newReservation.save();
    return res.status(201).json(savedReservation);
  } catch (error) {
    return next(error); 
  }
};

module.exports = { createReservation };