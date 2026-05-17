import axios from "axios";

const apiBaseURL = process.env.NEXT_PUBLIC_API_URL;

if (!apiBaseURL) {
  throw new Error("NEXT_PUBLIC_API_URL environment variable is required");
}

export const baseURL = apiBaseURL;

const api = axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
})

api.interceptors.request.use(
  (config) => {
    const token = typeof window !== "undefined"
      ? window.localStorage.getItem("access_token")
      : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
export default api
