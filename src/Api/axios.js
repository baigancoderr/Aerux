import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api/", 
  baseURL: "https://backendapi.aerux.io/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Request interceptor (token auto attach)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      return Promise.reject(error);
    } else if (error.request) {
      // Request was made but no response received
      console.error("Network error - Backend server may be down");
      return Promise.reject({
        response: {
          data: { message: "Network error. Please check if backend server is running." },
        },
      });
    } else {
      // Something else happened
      return Promise.reject(error);
    }
  }
);

export default api;
