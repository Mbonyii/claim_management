import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const BuyerStatsService = {
  // Get comprehensive salvage statistics
  async getSalvageStats(timeframe = 'month') {
    try {
      const response = await axios.get(`${API_URL}/api/stats/buyer/salvage`, {
        params: { timeframe },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch salvage statistics");
    }
  },

  // Get quick overview
  async getOverview() {
    try {
      const response = await axios.get(`${API_URL}/api/stats/buyer/salvage/overview`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch overview");
    }
  },

  // Get bid history with pagination
  async getBidHistory(page = 1, limit = 20) {
    try {
      const response = await axios.get(`${API_URL}/api/stats/buyer/salvage/bid-history`, {
        params: { page, limit },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch bid history");
    }
  },

  // Get purchase history with pagination
  async getPurchaseHistory(page = 1, limit = 20) {
    try {
      const response = await axios.get(`${API_URL}/api/stats/buyer/salvage/purchase-history`, {
        params: { page, limit },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch purchase history");
    }
  },

  // Get personalized recommendations
  async getRecommendations() {
    try {
      const response = await axios.get(`${API_URL}/api/stats/buyer/salvage/recommendations`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch recommendations");
    }
  },

  // Get spending analytics
  async getSpendingAnalytics(timeframe = 'month') {
    try {
      const response = await axios.get(`${API_URL}/api/stats/buyer/salvage/spending`, {
        params: { timeframe },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch spending analytics");
    }
  },

  // Get bidding success rate
  async getBiddingSuccessRate() {
    try {
      const response = await axios.get(`${API_URL}/api/stats/buyer/salvage/success-rate`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch bidding success rate");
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