import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./BookATable.css";

const BookATable = () => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    comment: "",
    privacy: false,
  });

  // Obtener la fecha de hoy el input de tipo date
  const todayStr = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    
    // Limpiamos el mensaje de error cuando el usuario empiece a corregir los campos
    if (name === "date" || name === "time") {
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(""); // Resetear error anterior

    // Validación de fecha y hora en el pasado
    const selectedDateTime = new Date(`${formData.date}T${formData.time}`);
    const now = new Date();

    if (selectedDateTime < now) {
      setErrorMessage(
        "The selected date and time have already passed. Please choose a time in the future."
      );
      return; 
    }

    const API_BASE = import.meta.env.VITE_API_URL || "/api-cocktails";

    try {
      const response = await fetch(`${API_BASE}/api/forms/reserve`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          date: formData.date,
          time: formData.time,
          comment: formData.comment,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);

        setTimeout(() => {
          navigate("/");
        }, 4000);
      } else {
        const errorData = await response.json();
        alert(`Failed to process reservation: ${errorData.message || 'Please try again.'}`);
      }
    } catch (error) {
      console.error("Network error connecting to the server:", error);
      alert("A connection error occurred with the reservation server.");
    }
  };

  return (
    <section className="reservation-section">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          /* --- FORMULARIO DE RESERVA  --- */
          <motion.div
            key="form"
            className="reservation-wrapper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="hero-title">Make a reservation</h1>

            <form onSubmit={handleSubmit} className="reservation-form">
              <div className="form-group">
                <label>Your Name*</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Your Phone*</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date*</label>
                  <input
                    type="date"
                    name="date"
                    min={todayStr} // Evita visualmente seleccionar días pasados
                    required
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Time*</label>
                  <input
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Comment</label>
                <textarea
                  name="comment"
                  placeholder="Special requests, seating preferences, or notes."
                  rows="5"
                  value={formData.comment}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="form-privacy">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  required
                  checked={formData.privacy}
                  onChange={handleChange}
                />
                <label htmlFor="privacy">
                  By submitting this form, you agree to our{" "}
                  <strong>Privacy Policy</strong>
                </label>
              </div>

              {/* Mensaje de error visible si la fecha/hora es inválida */}
              {errorMessage && (
                <div className="reservation-error-message" style={{ color: "#ff4d4d", marginBottom: "15px", fontSize: "0.95rem", fontWeight: "bold" }}>
                  {errorMessage}
                </div>
              )}

              <button type="submit" className="reservation-submit-btn">
                Reserve a Table
              </button>
            </form>
          </motion.div>
        ) : (
          /* --- PANTALLA DE ÉXITO  --- */
          <motion.div
            key="success"
            className="reservation-success-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="success-title">Reservation received</h1>
            <p className="success-subtitle">
              We’ve received your request and will contact <br />
              you shortly to confirm the details.
            </p>
            <button className="success-home-btn" onClick={() => navigate("/")}>
              Back Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BookATable;
