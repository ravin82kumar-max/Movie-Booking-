import React, { useState, useEffect } from "react";
import api from "../api";
import "../App.css";

function Booking() {
  const [userName, setUserName] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [show, setShow] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedShow = sessionStorage.getItem("selectedShow");
    if (storedShow) {
      setShow(JSON.parse(storedShow));
    }
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings");
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const toggleSeat = (seat) => {
    if (show && show.bookedSeats.includes(seat)) {
      alert("Seat already booked!");
      return;
    }
    setSelectedSeats(prev =>
      prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
    );
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!userName.trim()) {
      setMessage("Please enter your name");
      return;
    }
    if (selectedSeats.length === 0) {
      setMessage("Please select at least one seat");
      return;
    }
    if (!show) {
      setMessage("Please select a show first");
      return;
    }

    setLoading(true);
    try {
      await api.post("/bookings", {
        showId: show._id,
        seats: selectedSeats,
        userName: userName
      });
      setMessage("✅ Booking successful!");
      setUserName("");
      setSelectedSeats([]);
      sessionStorage.removeItem("selectedShow");
      setShow(null);
      fetchBookings();
    } catch (err) {
      setMessage(`❌ Error: ${err.response?.data?.message || "Booking failed"}`);
    } finally {
      setLoading(false);
    }
  };

  const seatRows = ["A", "B", "C", "D", "E"];
  const seatsPerRow = 10;

  return (
    <div className="container">
      <h2>Booking System</h2>
      
      {show && (
        <div className="booking-section">
          <div className="booking-card">
            <h3>Select Your Seats</h3>
            <div className="theatre-screen">
              <p className="screen-label">SCREEN</p>
            </div>
            <div className="seats-container">
              {seatRows.map(row => (
                <div key={row} className="seat-row">
                  <span className="row-label">{row}</span>
                  {Array.from({ length: seatsPerRow }).map((_, i) => {
                    const seat = `${row}${i + 1}`;
                    const isBooked = show.bookedSeats.includes(seat);
                    const isSelected = selectedSeats.includes(seat);
                    return (
                      <button
                        key={seat}
                        className={`seat ${isBooked ? "booked" : isSelected ? "selected" : ""}`}
                        onClick={() => toggleSeat(seat)}
                        disabled={isBooked}
                        title={seat}
                      >
                        {seat.substring(1)}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="seat-legend">
              <div className="legend-item">
                <div className="seat available"></div> Available
              </div>
              <div className="legend-item">
                <div className="seat selected"></div> Selected
              </div>
              <div className="legend-item">
                <div className="seat booked"></div> Booked
              </div>
            </div>
          </div>

          <div className="booking-form-card">
            <h3>Booking Details</h3>
            <div className="show-details">
              <p><strong>Theatre:</strong> {show.theatre}</p>
              <p><strong>Time:</strong> {new Date(show.time).toLocaleString()}</p>
              <p><strong>Price per Seat:</strong> ₹{show.price}</p>
              <p><strong>Selected Seats:</strong> {selectedSeats.join(", ") || "None"}</p>
              {selectedSeats.length > 0 && (
                <p className="total-price">
                  <strong>Total Price: ₹{selectedSeats.length * show.price}</strong>
                </p>
              )}
            </div>

            <form onSubmit={handleBooking}>
              <input
                type="text"
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="input-field"
                required
              />
              <button type="submit" className="btn primary" disabled={loading}>
                {loading ? "Booking..." : "Complete Booking"}
              </button>
            </form>

            {message && <div className={message.includes("✅") ? "success-msg" : "error-msg"}>{message}</div>}
          </div>
        </div>
      )}

      {!show && (
        <div className="empty-state">
          <p>Please select a show from the Movies page to book seats.</p>
        </div>
      )}

      <div className="bookings-history">
        <h3>Recent Bookings</h3>
        {bookings.length > 0 ? (
          <div className="bookings-list">
            {bookings.slice(-5).reverse().map(booking => (
              <div key={booking._id} className="booking-item">
                <p><strong>Name:</strong> {booking.userName}</p>
                <p><strong>Seats:</strong> {booking.seats.join(", ")}</p>
                <p><strong>Total:</strong> ₹{booking.totalPrice}</p>
                <p><small>{new Date(booking.createdAt).toLocaleString()}</small></p>
              </div>
            ))}
          </div>
        ) : (
          <p>No bookings yet</p>
        )}
      </div>
    </div>
  );
}

export default Booking;
