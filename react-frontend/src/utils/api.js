// src/utils/api.js
import axios from "axios";

function resolveBaseURL() {
  // when user runs app in browser (localhost:3000) we want localhost backend
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return "http://localhost:5001"; // host machine dev
    }
  }
  // default for container-to-container communication (docker network)
  return "http://swiggy-auth:5001";
}

const API = axios.create({
  baseURL: resolveBaseURL(),
  headers: { "Content-Type": "application/json" },
});

// attach JWT
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const setToken = (token) => {
  if (token) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
};

export default API;
