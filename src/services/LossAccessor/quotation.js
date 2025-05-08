import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const QuotationService = {
  // Fetch all quotations
  async fetchQuotations() {
    try {
      const response = await axios.get(
        `${API_URL}/api/LossAccessor/quotation`,
        { withCredentials: true }
      );
      return response; // Success response
    } catch (error) {
      if (error.response && error.response.data) {
        throw new Error(
          error.response.data.message || "Failed to fetch quotations"
        );
      } else {
        throw new Error("Failed to fetch quotations");
      }
    }
  },

  // Create a new quotation
  async createQuotation(quotationData) {
    try {
      const response = await axios.post(
        `${API_URL}/api/LossAccessor/quotation`,
        quotationData,
        { withCredentials: true }
      );
      return response; // Success response
    } catch (error) {
      if (error.response && error.response.data) {
        throw new Error(
          error.response.data.message || "Failed to create quotation"
        );
      } else {
        throw new Error("Failed to create quotation");
      }
    }
  },
  // Fetch a single loss accessor by ID
  async fetchQuotationById(id) {
    try {
      const response = await axios.get(
        `${API_URL}/api/LossAccessor/quotation/${id}`,
        { withCredentials: true }
      );
      return response;
    } catch (error) {
      throw new Error("Failed to fetch quotation by ID");
    }
  },
  async fetchQuotationReport(id) {
    try {
      const response = await axios.get(
        `${API_URL}/api/LossAccessor/quotation/report/${id}`,
        {
          withCredentials: true, // Enable sending cookies with the request
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching quotation report:", error);
      throw error;
    }
  },
  async fetchSuggestions(keyword) {
    try {
      const response = await axios.get(`${API_URL}/api/catalogy`, {
        params: { keyword },
      });
      return Array.isArray(response.data) ? response.data : [response.data];
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      throw error; // Let the caller handle the error
    }
  },

  async ChartCount() {
    try {
      const response = await axios.get(`${API_URL}/api/lossAccessor/chart`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      throw new Error("failed to fetch`");
    }
  },
  async CompanyCount() {
    try {
      const response = await axios.get(`${API_URL}/api/lossAccessor/counts`, {
        withCredentials: true,
      });
      return response;
    } catch (error) {
      throw new Error("failed to fetch`");
    }
  },
  async changeQuotationStatus(id) {
    try {
      const response = await axios.post(
        `${API_URL}/api/company/quotation/change-status`,
        { id },
        { withCredentials: true }
      );
      return response;
    } catch (error) {
      if (error.response && error.response.data) {
        throw new Error(
          error.response.data.message || "Failed to change quotation status"
        );
      } else {
        throw new Error("Failed to change quotation status");
      }
    }
  },
};
