import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const SoldSalvageService = {
  // Create a new sale record (Employee only)
  async createSaleRecord(saleData) {
    try {
      const response = await axios.post(
        `${API_URL}/api/sold-salvage`,
        saleData,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to create sale record");
    }
  },

  // Get all sales records (Employee, Company, Admin - with different access levels)
  async getAllSalesRecords(page = 1, limit = 10, filters = {}) {
    try {
      const response = await axios.get(
        `${API_URL}/api/sold-salvage/employee/sales`,
        {
          params: {
            page,
            limit,
            ...filters,
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch sales records");
    }
  },

  // Get sales records for company (Company only) - NEW METHOD
  async getCompanySales(page = 1, limit = 10, filters = {}) {
    try {
      const response = await axios.get(
        `${API_URL}/api/sold-salvage/company/my-sales`,
        {
          params: {
            page,
            limit,
            ...filters,
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch company sales records");
    }
  },

  // Get sales records for admin (Admin only)
  async getAdminSales(page = 1, limit = 10, filters = {}) {
    try {
      const response = await axios.get(`${API_URL}/api/sold-salvage/admin`, {
        params: {
          page,
          limit,
          ...filters,
        },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch admin sales records");
    }
  },

  // Get single sale record (Employee only)
  async getSaleRecord(id) {
    try {
      const response = await axios.get(
        `${API_URL}/api/sold-salvage/employee/${id}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch sale record");
    }
  },

  // Update sale record (Employee only)
  async updateSaleRecord(id, updateData) {
    try {
      const response = await axios.put(
        `${API_URL}/api/sold-salvage/employee/${id}`,
        updateData,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to update sale record");
    }
  },

  // Delete sale record (Employee only)
  async deleteSaleRecord(id) {
    try {
      const response = await axios.delete(
        `${API_URL}/api/sold-salvage/employee/${id}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to delete sale record");
    }
  },

  // Get sales by employee (Company only)
  async getSalesByEmployee(employeeId, page = 1, limit = 10) {
    try {
      const response = await axios.get(
        `${API_URL}/api/sold-salvage/company/employee/${employeeId}/sales`,
        {
          params: { page, limit },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch sales by employee");
    }
  },

  // Get sales by buyer (Admin only)
  async getSalesByBuyer(buyerId, page = 1, limit = 10) {
    try {
      const response = await axios.get(
        `${API_URL}/api/sold-salvage/admin/buyer/${buyerId}/sales`,
        {
          params: { page, limit },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch sales by buyer");
    }
  },

  // Get sales by employee for admin (Admin only)
  async getAdminSalesByEmployee(employeeId, page = 1, limit = 10) {
    try {
      const response = await axios.get(
        `${API_URL}/api/sold-salvage/admin/employee/${employeeId}/sales`,
        {
          params: { page, limit },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch admin sales by employee");
    }
  },

  // Update payment status (Admin or Company)
  async updatePaymentStatus(id, paymentData) {
    try {
      const response = await axios.put(
        `${API_URL}/api/sold-salvage/${id}/payment-status`,
        paymentData,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to update payment status");
    }
  },

  // Get buyer purchases (Buyer only)
  async getBuyerPurchases(page = 1, limit = 10, filters = {}) {
    try {
      const response = await axios.get(
        `${API_URL}/api/sold-salvage/buyer/purchases`,
        {
          params: {
            page,
            limit,
            ...filters,
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch buyer purchases");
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
