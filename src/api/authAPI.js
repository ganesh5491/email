// client/src/api/authAPI.js
const API_BASE_URL = "http://localhost:5000/api";

// Store token in localStorage
export const setAuthToken = (token) => {
  localStorage.setItem("authToken", token);
};

export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

export const removeAuthToken = () => {
  localStorage.removeItem("authToken");
};

// Check if token exists and is valid
export const isAuthenticated = () => {
  const token = getAuthToken();
  if (!token) return false;

  // Basic check for JWT format (3 parts separated by dots)
  const parts = token.split(".");
  return parts.length === 3;
};

// Enhanced API call function with auth handling
const apiCall = async (url, options = {}) => {
  const token = getAuthToken();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Add authorization header if token exists
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      // Token is invalid or expired
      removeAuthToken();
      throw new Error("Your session has expired. Please log in again.");
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

// Signup
export const signup = async (userData) => {
  const data = await apiCall(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    body: JSON.stringify(userData),
  });

  if (data.token) {
    setAuthToken(data.token);
  }

  return data;
};

// Login
export const login = async (credentials) => {
  const data = await apiCall(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  if (data.token) {
    setAuthToken(data.token);
  }

  return data;
};

// Get current user
export const getCurrentUser = async () => {
  if (!isAuthenticated()) {
    throw new Error("No valid authentication token found");
  }

  return apiCall(`${API_BASE_URL}/auth/me`);
};

// Test protected route
export const testProtectedRoute = async () => {
  return apiCall(`${API_BASE_URL}/auth/test-protected`);
};

// Logout
export const logout = () => {
  removeAuthToken();
};

// Health check
export const healthCheck = async () => {
  return apiCall(`${API_BASE_URL}/health`);
};
