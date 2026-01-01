import axios from "axios";
import type { TranslationResponse, ApiError } from "./types";
export type { TranslationResponse, ApiError };

const openaiInstance = axios.create({
  baseURL:
    import.meta.env.VITE_CF_WORKER_URL ||
    "https://pollyglot.mohitmdhule.workers.dev/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
openaiInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
openaiInstance.interceptors.response.use(
  (response) => {
    // Return just the data part of the response
    return response.data;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      console.error("API Error:", error.response.data);
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error("Network Error:", error.message);
      return Promise.reject({
        error: "Network error. Please check your connection.",
      });
    } else {
      // Something else happened
      console.error("Error:", error.message);
      return Promise.reject({ error: "An unexpected error occurred." });
    }
  }
);

export default openaiInstance;
