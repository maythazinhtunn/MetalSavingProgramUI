import axios from "axios";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const axiosInstance = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true" 
      }
});

// Request interceptor to add token
axiosInstance.interceptors.request.use(
    (config) => {
        // Skip adding token for these endpoints
        const publicEndpoints = [
            "/api/auth/login",
            "/api/auth/register",
            "/api/auth/resend-otp",
            "/api/auth/register/verify-otp",
            "/api/auth/login/verify-otp"
        ];

        if (publicEndpoints.some(endpoint => config.url?.includes(endpoint))) {
            return config;
        }

        const token = localStorage.getItem("authToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle token expiration
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("authToken");
            localStorage.removeItem("isAuthenticated");
            window.location.href = "/sign-in"; // Full page reload to clear state
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;