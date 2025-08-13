import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const SalvageItemService = {
  // Create a new salvage item
  async createCompanySalvageItem(formData) {
    try {
      const response = await axios.post(
        `${API_URL}/api/salvage-items/company`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to create salvage item as company");
    }
  },

  // Create a new salvage item as employee
  async createEmployeeSalvageItem(formData) {
    try {
      const response = await axios.post(
        `${API_URL}/api/salvage-items/employee`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to create salvage item as employee");
    }
  },

  // Get all salvage items with pagination and filters
  async getAllSalvageItems(page = 1, limit = 10, filters = {}) {
    try {
      const response = await axios.get(`${API_URL}/api/salvage-items/`, {
        params: {
          page,
          limit,
          ...filters,
        },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch salvage items");
    }
  },

  // Get a single salvage item by ID
  async getSalvageItem(id) {
    try {
      const response = await axios.get(`${API_URL}/api/salvage-items/${id}`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch salvage item");
    }
  },

  // Update a salvage item
  async updateSalvageItem(id, formData) {
    try {
      const response = await axios.put(
        `${API_URL}/api/salvage-items/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to update salvage item");
    }
  },

  // Delete a salvage item
  async deleteSalvageItem(id) {
    try {
      const response = await axios.delete(
        `${API_URL}/api/salvage-items/${id}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to delete salvage item");
    }
  },

  // Get items by company
  async getItemsByCompany(companyId, page = 1, limit = 10) {
    try {
      const response = await axios.get(
        `${API_URL}/api/salvage-items/company/items`,
        {
          params: { page, limit },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch company items");
    }
  },

  // Get items by employee
  async getItemsByEmployee(employeeId, page = 1, limit = 10) {
    try {
      const response = await axios.get(
        `${API_URL}/api/salvage-items/employee/items`,
        {
          params: { page, limit },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch employee items");
    }
  },

  // Get sold items
  async getSoldItems(page = 1, limit = 10) {
    try {
      const response = await axios.get(
        `${API_URL}/api/salvage-items/company/sold-items`,
        {
          params: { page, limit },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch sold items");
    }
  },

  // Get items open to bid
  async getOpenToBidItems(page = 1, limit = 10) {
    try {
      const response = await axios.get(
        `${API_URL}/api/salvage-items/open-to-bid`,
        {
          params: { page, limit },
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch open to bid items");
    }
  },

  // Mark item as sold
  async markAsSold(id, salePrice, buyerId) {
    try {
      const response = await axios.put(
        `${API_URL}/api/salvage-items/${id}/mark-sold`,
        {
          salePrice,
          buyerId,
        },
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to mark item as sold");
    }
  },

  // Toggle bid status
  async toggleBidStatus(id, isOpenToBid, reservePrice) {
    try {
      const response = await axios.put(
        `${API_URL}/api/salvage-items/${id}/toggle-bid`,
        {
          isOpenToBid,
          reservePrice,
        },
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to toggle bid status");
    }
  },

  // Get a single open to bid item by ID
  async getOpenToBidItem(id) {
    try {
      const response = await axios.get(
        `${API_URL}/api/salvage-items/open-to-bid/${id}`
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch open to bid item");
    }
  },

  async getItemBids(itemId) {
    try {
      const response = await axios.get(
        `${API_URL}/api/salvage-items/${itemId}/bids`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch item bids");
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
