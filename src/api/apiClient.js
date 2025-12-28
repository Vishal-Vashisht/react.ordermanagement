// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Flag to prevent infinite refresh loops
let isRefreshing = false;
let failedQueue = [];

// Create headers with auth token if available
const getHeaders = () => {
  const token = localStorage.getItem("authToken");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Utility function to get cookie value by name
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

// Process queued requests after token refresh
const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Refresh the auth token
const refreshToken = async () => {
  try {
    // Refresh token is stored in cookies (HttpOnly cookie from backend)
    // The cookie will be automatically sent with the request
    const response = await fetch(`${API_BASE_URL}accounts/v1/auth/refresh/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Include cookies in the request
    });

    if (!response.ok) {
      throw new Error("Token refresh failed");
    }

    const data = await response.json();
    localStorage.setItem("authToken", data.access);
    // Refresh token is set by backend as HttpOnly cookie, no need to store it
    return data.access;
  } catch (err) {
    // Clear auth data on refresh failure
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    // Redirect to login
    window.location.href = "/";
    throw err;
  }
};

// Generic API request handler
export const apiCall = async (endpoint, options = {}) => {
  const { method = "GET", body = null, params = null, ...rest } = options;

  const config = {
    method,
    headers: getHeaders(),
    credentials: "include", // Include cookies in all requests
    ...rest,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  // Build URL with query parameters
  let url = `${API_BASE_URL}${endpoint}`;
  if (params) {
    const queryString = new URLSearchParams(params).toString();
    url += `?${queryString}`;
  }

  try {
    let response = await fetch(url, config);

    // Handle 401 Unauthorized - attempt to refresh token
    if (response.status === 401) {
      if (isRefreshing) {
        // If already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            config.headers = getHeaders();
            return fetch(url, config);
          })
          .then((res) => {
            if (!res.ok) {
              throw new Error(`HTTP ${res.status}`);
            }
            return res.json();
          });
      }

      // Start refresh process
      isRefreshing = true;

      try {
        const newToken = await refreshToken();
        processQueue(null, newToken);

        // Retry original request with new token
        config.headers = getHeaders();
        response = await fetch(url, config);
      } catch (refreshError) {
        processQueue(refreshError, null);
        throw new Error("Authentication failed. Please login again.");
      } finally {
        isRefreshing = false;
      }
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  } catch (error) {
    throw error;
  }
};

// Auth endpoints
export const authAPI = {
  login: (credentials) =>
    apiCall("accounts/v1/auth/login/", {
      method: "POST",
      body: credentials,
    }),

  logout: () =>
    apiCall("accounts/v1/auth/logout/", {
      method: "POST",
    }),

  refresh: () => refreshToken(),

  //   getCurrentUser: () => apiCall("/auth/me"),
};
