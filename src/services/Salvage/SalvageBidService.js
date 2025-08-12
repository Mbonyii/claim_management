import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const SalvageBidService = {
  // Create a new bid
  async createBid(salvageItemId, bidAmount, notes = "") {
    try {
      const response = await axios.post(
        `${API_URL}/api/bids`,
        {
          salvageItemId,
          bidAmount,
          notes,
        },
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to create bid");
    }
  },

  // Get buyer's bids
  async getBuyerBids(page = 1, limit = 10, status = null) {
    try {
      const response = await axios.get(`${API_URL}/api/bids/buyer`, {
        params: {
          page,
          limit,
          status,
        },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch buyer bids");
    }
  },

  // Get employee's bidded items
  async getEmployeeBiddedItems(page = 1, limit = 10) {
    try {
      const response = await axios.get(`${API_URL}/api/bids/employee/items`, {
        params: { page, limit },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch employee bidded items");
    }
  },

  // Get company's bidded items
  async getCompanyBiddedItems(page = 1, limit = 10) {
    try {
      const response = await axios.get(`${API_URL}/api/bids/company/items`, {
        params: { page, limit },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch company bidded items");
    }
  },

  // Cancel/withdraw a bid
  async cancelBid(bidId) {
    try {
      const response = await axios.put(
        `${API_URL}/api/bids/${bidId}/cancel`,
        {},
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to cancel bid");
    }
  },

  // Accept a bid (for employees/companies)
  async acceptBid(bidId) {
    try {
      const response = await axios.put(
        `${API_URL}/api/bids/${bidId}/accept`,
        {},
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to accept bid");
    }
  },

  // Reject a bid (for employees/companies)
  async rejectBid(bidId, reason = "") {
    try {
      const response = await axios.put(
        `${API_URL}/api/bids/${bidId}/reject`,
        { reason },
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to reject bid");
    }
  },

  // Get bids for a specific item
  async getBidsForItem(itemId, page = 1, limit = 10, status = null) {
    try {
      const response = await axios.get(`${API_URL}/api/bids/item/${itemId}`, {
        params: {
          page,
          limit,
          status,
        },
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch bids for item");
    }
  },

  async getAllBids(page = 1, limit = 10, status = null) {
    try {
      const response = await axios.get(`${API_URL}/api/bids/all`, {
        params: {
          page,
          limit,
          status,
        },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch all bids");
    }
  },

  // Error handling utility (same as SalvageItemService)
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
