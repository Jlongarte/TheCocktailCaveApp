const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    date: { type: String, required: true },  
    time: { type: String, required: true },  
    comment: { type: String, default: "" }   
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model("reservation", reservationSchema);