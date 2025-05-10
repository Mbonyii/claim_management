import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

class LossAccessorService {
  static async fetchLossAccessor() {
    try {
      const response = await axios.get(`${API_URL}/api/admin/loss-accessors`, {
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  static async createLossAccessor(formData) {
    try {
      const response = await axios.post(`${API_URL}/api/admin/loss-accessors`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  static async updateLossAccessor(id, formData) {
    try {
      const response = await axios.patch(`${API_URL}/api/admin/loss-accessors/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  static async deleteLossAccessor(id) {
    try {
      const response = await axios.delete(`${API_URL}/api/admin/loss-accessors/${id}`, {
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  static async resetAccessorPassword(id) {
    try {
      const response = await axios.post(`${API_URL}/api/admin/loss-accessors/${id}/reset-password`, {}, {
        withCredentials: true
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
}

export default LossAccessorService;