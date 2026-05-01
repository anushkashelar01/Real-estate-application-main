import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getPropertyById,
  addReview,
  getReviews,
  sendMessage,
  getMessages
} from "../services/api";
import API from "../services/api";
import { Pannellum } from "pannellum-react";
import "./PropertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);

  // ⭐ Reviews
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  // 💬 Chat
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // 🏠 Tour
  const [tourDate, setTourDate] = useState("");
  const [tourType, setTourType] = useState("PHYSICAL");

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    fetchProperty();
    fetchReviews();
  }, []);

  // ================= FETCH PROPERTY =================
  const fetchProperty = async () => {
    try {
      const res = await getPropertyById(id);
      setProperty(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= FETCH REVIEWS =================
  const fetchReviews = async () => {
    try {
      const res = await getReviews(id);
      setReviews(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= FETCH CHAT =================
  const fetchMessages = async () => {
    try {
      const res = await getMessages({
        propertyId: property.id,
        senderId: userId,
        receiverId: property.ownerId
      });
      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (property) fetchMessages();
  }, [property]);

  // ================= 💳 PAYMENT =================
  const handlePayment = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/payments/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: property.price
        })
      });

      const order = await res.json();

      const options = {
        key: "rzp_test_SgAfPQSVmVK1OO",
        amount: order.amount,
        currency: order.currency,
        name: "HomeSphere",
        description: "Property Payment",
        order_id: order.id,
        handler: function () {
          alert("Payment Successful 💳✅");
        }
      };

      new window.Razorpay(options).open();

    } catch (error) {
      console.log(error);
      alert("Payment failed ❌");
    }
  };

  // ================= 🏠 TOUR =================
  const handleBookTour = async () => {
    try {
      if (!tourDate) {
        alert("Select date & time ❗");
        return;
      }

      await API.post("/tours", {
        userId,
        propertyId: property.id,
        dateTime: tourDate,
        type: tourType
      });

      alert("Tour booked 🎉");
      setTourDate("");

    } catch (err) {
      console.log(err);
      alert("Booking failed ❌");
    }
  };

  // ================= REVIEW =================
  const handleReview = async () => {
    try {
      await addReview({
        userId,
        propertyId: property.id,
        rating,
        comment
      });

      setComment("");
      setRating(5);
      fetchReviews();

    } catch (err) {
      console.log(err);
    }
  };

  // ================= CHAT =================
  const handleSendMessage = async () => {
    if (!text.trim()) return;

    try {
      await sendMessage({
        senderId: userId,
        receiverId: property.ownerId,
        propertyId: property.id,
        content: text
      });

      setText("");
      fetchMessages();

    } catch (err) {
      console.log(err);
    }
  };

  // ================= REPORT =================
  const handleReport = async () => {
    try {
      await API.post("/reports", {
        userId,
        propertyId: property.id,
        reason: "Fake listing"
      });

      alert("Reported 🚫");
    } catch (err) {
      console.log(err);
    }
  };

  if (!property) return <div style={{ color: "white" }}>Loading...</div>;

  return (
    <div className="details-container">

      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      {/* IMAGE */}
      <div className="hero">
        <img src={property.image} alt="" />
      </div>

      {/* DETAILS */}
      <div className="details-card">
        <h1>{property.title}</h1>
        <p className="city">📍 {property.city}</p>
        <h2>₹{property.price}/month</h2>

        {/* CLEAN DATA (NO EMPTY TEXT) */}
        {property.description && <p>{property.description}</p>}
        {property.address && <p>📍 {property.address}</p>}
        {property.contactNumber && <p>📞 {property.contactNumber}</p>}
        {property.propertyType && <p>🏠 {property.propertyType}</p>}
        {property.bedrooms && <p>🛏 {property.bedrooms} Bedrooms</p>}
        {property.area > 0 && <p>📐 {property.area} sqft</p>}

        <button className="contact-btn">📞 Contact Owner</button>

        <button onClick={handlePayment} className="pay-btn">
          💳 Pay Now
        </button>

        <button onClick={handleReport} className="report-btn">
          🚫 Report Property
        </button>
      </div>

      {/* 🏠 TOUR BOOKING */}
      <div className="tour-box">
        <h3>📅 Schedule Visit</h3>

        <input
          type="datetime-local"
          value={tourDate}
          onChange={(e) => setTourDate(e.target.value)}
        />

        <select value={tourType} onChange={(e) => setTourType(e.target.value)}>
          <option value="PHYSICAL">🏠 Physical</option>
          <option value="VIRTUAL">💻 Virtual</option>
        </select>

        <button onClick={handleBookTour}>Book Tour</button>
      </div>

      {/* 🌐 360 VIEW */}
      {property.panoramaImage && (
        <div style={{ marginTop: "30px" }}>
          <h3>🌐 360° View</h3>
          <Pannellum
            width="100%"
            height="400px"
            image={property.panoramaImage}
            autoLoad
          />
        </div>
      )}

      {/* 💬 CHAT */}
      <div className="chat-box-wrapper">
        <h3>💬 Chat with Owner</h3>

        <div className="chat-messages">
          {messages.map((m) => (
            <div
              key={m.id}
              className={m.senderId === userId ? "message right" : "message left"}
            >
              {m.content}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type message..."
          />
          <button onClick={handleSendMessage}>Send</button>
        </div>
      </div>

      {/* REVIEW */}
      <div className="review-box">
        <h3>⭐ Add Review</h3>

        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button onClick={handleReview}>Submit Review</button>
      </div>

      {/* REVIEWS */}
      <div className="reviews-list">
        <h3>💬 Reviews</h3>

        {reviews.length === 0 ? (
          <p>No reviews yet</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="review-card">
              <p>{"⭐".repeat(r.rating)}</p>
              <p>{r.comment}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default PropertyDetails;