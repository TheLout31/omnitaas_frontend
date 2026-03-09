// src/services/api.js

// const API_BASE_URL =
//   process.env.REACT_APP_API_URL || "http://localhost:3000/api";
const API_BASE_URL = "http://localhost:3000/api";

class ApiService {
  constructor() {
    this.token = null;
  }

  setToken(token) {
    this.token = token;
  }

  getToken() {
    return this.token;
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem("token");
  }

  async request(method, endpoint, data = null) {
    const headers = {
      "Content-Type": "application/json",
    };

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    const config = {
      method,
      headers,
    };

    if (data) {
      config.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

      if (response.status === 401) {
        this.clearToken();
        throw new Error("Unauthorized: Token expired or invalid");
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  login(username, password) {
    const response = this.request("POST", "/login", { username, password });
    this.setToken(response.token);
    return response;
  }

  getProfile() {
    return this.request("GET", "/profile");
  }

  logout() {
    const response = this.request("POST", "/logout");
    this.clearToken();
    return response;
  }
}

// Export singleton instance
export const apiService = new ApiService();
