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
      // Handle 401 Unauthorized or Invalid token
      if (
        error.response.status === 401 ||
        error.response.data?.message === "Invalid token" ||
        error.response.data?.message?.toLowerCase().includes("invalid token")
      ) {
        // List of public routes that don't require authentication
        const publicRoutes = ["/", "/presale", "/signup", "/signin", "/forgot", "/forgototp", "/continue", "/cryptopayment"];
        const currentPath = window.location.pathname;
        const isPublicRoute = publicRoutes.includes(currentPath);

        // Clear storage
        localStorage.clear();
        // Clear cookies
        document.cookie.split(";").forEach((c) => {
          document.cookie = c
            .replace(/^ +/, "")
            .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
        });
        // Only redirect to signin if not on a public route and not already on signin/logout
        if (!isPublicRoute && currentPath !== "/signin" && currentPath !== "/logout") {
          window.location.href = "/signin";
        }
      }
      // Server responded with error status
      return Promise.reject(error);
    } else if (error.request) {
      // Request was made but no response received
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
