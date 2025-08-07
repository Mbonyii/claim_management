import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const BuyerService = {
  // Buyer Authentication
  async register(buyerData) {
    try {
      const response = await axios.post(
        `${API_URL}/api/buyer/register`,
        buyerData
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Registration failed");
    }
  },

  async login(credentials) {
    try {
      const response = await axios.post(
        `${API_URL}/api/buyer/login`,
        credentials,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Login failed");
    }
  },

  async logout() {
    try {
      const response = await axios.post(
        `${API_URL}/api/buyer/logout`,
        {},
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Logout failed");
    }
  },

  async verifyBuyer(token) {
    try {
      const response = await axios.post(`${API_URL}/api/buyer/verify`, {
        token,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Verification failed");
    }
  },

  // Buyer Profile Management
  async getProfile() {
    try {
      const response = await axios.get(`${API_URL}/api/buyer/profile`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch profile");
    }
  },

  async editProfile(profileData) {
    try {
      const response = await axios.put(
        `${API_URL}/api/buyer/profile`,
        profileData,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to update profile");
    }
  },

  async deleteAccount(password) {
    try {
      const response = await axios.delete(`${API_URL}/api/buyer/account`, {
        data: { password },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to delete account");
    }
  },

  // Password Management
  async changePassword(currentPassword, newPassword) {
    try {
      const response = await axios.put(
        `${API_URL}/api/buyer/change-password`,
        { currentPassword, newPassword },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to change password");
    }
  },

  // Admin Functions
  async getAllBuyers(
    page = 1,
    limit = 10,
    search = "",
    sortBy = "createdAt",
    sortOrder = "DESC"
  ) {
    try {
      const response = await axios.get(`${API_URL}/api/buyer/admin/buyers`, {
        params: { page, limit, search, sortBy, sortOrder },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch buyers");
    }
  },

  async adminResetPassword(buyerId) {
    try {
      const response = await axios.post(
        `${API_URL}/api/buyer/admin/reset-password/${buyerId}`,
        {},
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to reset password");
    }
  },

  async adminVerifyBuyer(buyerId) {
    try {
      const response = await axios.post(
        `${API_URL}/api/buyer/admin/verify-buyer/${buyerId}`,
        {},
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to verify buyer");
    }
  },
  // Error handling utility
  handleError(error, defaultMessage) {
    if (error.response) {
      throw new Error(error.response.data.message || defaultMessage);
    } else if (error.request) {
      throw new Error("No response from server. Please check your connection.");
    } else {
      throw new Error(error.message || defaultMessage);
    }
  },
};
