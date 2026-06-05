import axios from "axios";

const API_URL = "https://bookingapp-production-8c6c.up.railway.app";

export const login = async (email, password) => {
  const res = await axios.post(`${API_URL}/login`, {
    email,
    password,
  });

  return res.data;
};

export const register = async (data) => {
  const res = await axios.post(`${API_URL}/register`, data);

  return res.data;
};

export const getBookedDates = async () => {
  const res = await axios.get(`${API_URL}/dates`);

  return res.data.bookedDates;
};

export const bookRange = async (email, startDate, endDate) => {
  const res = await axios.post(`${API_URL}/book`, {
    email,
    startDate,
    endDate,
  });

  return res.data;
};

export const getMyBookings = async (email) => {
  const res = await axios.get(`${API_URL}/my-bookings/${email}`);

  return res.data;
};

export const deleteBooking = async (bookingId) => {
  const res = await axios.delete(`${API_URL}/booking/${bookingId}`);

  return res.data;
};
