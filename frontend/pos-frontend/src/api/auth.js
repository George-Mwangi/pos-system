import axios from "axios";

const API_URL = "http://localhost:8000"

export const login = async (username, password) => {
  try {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    const response = await axios.post(`${API_URL}/auth/token`, formData, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    return response.data;
  } catch (error) {
    console.error("Login error:", error);
    throw error.response?.data?.detail || "Login failed";
  }
};