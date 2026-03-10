// src/services/api.js

// const API_BASE_URL =
//   process.env.REACT_APP_API_URL || "http://localhost:3000/api";
const API_BASE_URL = "http://localhost:3000/api";
const token = localStorage.getItem("token") || null;

class ApiService {
  constructor() {
    this.token = token;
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

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        if (response.status === 401) {
          this.clearToken();
        }

        throw new Error(
          errorData.message ||
            `Error ${response.status}: ${response.statusText}`,
        );
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async login(username, password) {
    const response = await this.request("POST", "/login", {
      username,
      password,
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  }

  getProfile() {
    return this.request("GET", "/profile");
  }

  async logout() {
    try {
      await this.request("POST", "/logout");
    } finally {
      this.clearToken();
    }
  }
}

// Export singleton instance
export const apiService = new ApiService();
