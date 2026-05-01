import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api"
});

// ================= AUTH =================
export const loginUser = (data) => API.post("/auth/login", data);
export const registerUser = (data) => API.post("/auth/register", data);

// ================= PROPERTIES =================
export const getProperties = () => API.get("/properties");
export const getPropertyById = (id) => API.get(`/properties/${id}`);
export const filterProperties = (params) =>
  API.get("/properties/filter", { params });

// ================= WISHLIST =================
export const addWishlist = (userId, propertyId) =>
  API.post("/wishlist", { userId, propertyId });

export const removeWishlist = (userId, propertyId) =>
  API.delete(`/wishlist/${userId}/${propertyId}`);

export const getWishlist = (userId) =>
  API.get(`/wishlist/${userId}`);

// ================= PAYMENT =================
export const makePayment = (data) =>
  API.post("/payments", data);

// ================= USER =================
export const getUserProfile = (id) =>
  API.get(`/users/${id}`);

// ================= ANALYTICS =================
export const getAnalytics = () =>
  API.get("/analytics");

export const addReview = (data) =>
  API.post("/reviews", data);

export const getReviews = (propertyId) =>
  API.get(`/reviews/${propertyId}`);
// ================= REPORT APIs =================

// 🔴 Create Report
export const createReport = (data) => {
  return API.post("/reports", data);
};

// 📋 Get All Reports
export const getReports = () => {
  return API.get("/reports");
};

// ✅ Resolve Report
export const resolveReport = (id) => {
  return API.put(`/reports/${id}/resolve`);
};

// ================= MESSAGES =================
export const sendMessage = (data) =>
  API.post("/messages", data);

export const getMessages = (params) =>
  API.get("/messages", { params });


// ================= NOTIFICATIONS =================
export const getNotifications = (userId) =>
  API.get(`/notifications/${userId}`);

export const markAsRead = (id) =>
  API.put(`/notifications/read/${id}`);
export const bookTour = (data) => API.post("/tours", data);
export default API;