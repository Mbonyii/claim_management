import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const EmployeeStatsService = {
  // Get comprehensive salvage statistics
  async getSalvageStats(timeframe = 'month', startDate = null, endDate = null) {
    try {
      const params = { timeframe };
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const response = await axios.get(`${API_URL}/api/stats/employee/salvage`, {
        params,
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch salvage statistics");
    }
  },

  // Get quick dashboard summary
  async getSalvageSummary() {
    try {
      const response = await axios.get(`${API_URL}/api/stats/employee/salvage/summary`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch summary statistics");
    }
  },

  // Get bid analytics
  async getBidStats() {
    try {
      const response = await axios.get(`${API_URL}/api/stats/employee/salvage/bids`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch bid statistics");
    }
  },

  // Get sales performance by time period
  async getSalesPerformance(timeframe = 'month') {
    try {
      const response = await axios.get(`${API_URL}/api/stats/employee/salvage/performance`, {
        params: { timeframe },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch sales performance");
    }
  },

  // Get inventory analytics
  async getInventoryStats() {
    try {
      const response = await axios.get(`${API_URL}/api/stats/employee/salvage/inventory`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch inventory statistics");
    }
  },

  // Get revenue analytics
  async getRevenueStats(timeframe = 'month') {
    try {
      const response = await axios.get(`${API_URL}/api/stats/employee/salvage/revenue`, {
        params: { timeframe },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch revenue statistics");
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