import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const EmployeeService = {
  // Employee Authentication
  async login(credentials) {
    try {
      const response = await axios.post(
        `${API_URL}/api/company/employee/login`,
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
        `${API_URL}/api/company/employee/logout`,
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

  async getProfile() {
    try {
      const response = await axios.get(
        `${API_URL}/api/company/employee/profile`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch profile");
    }
  },

  // Employee CRUD Operations
  async fetchEmployees(page = 1, limit = 10, search = "") {
    try {
      const response = await axios.get(`${API_URL}/api/company/employee`, {
        params: { page, limit, search },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch employees");
    }
  },

  async fetchEmployeesAdmin(page = 1, limit = 10, search = "") {
    try {
      const response = await axios.get(
        `${API_URL}/api/company/employee/admin/all`,
        {
          params: { page, limit, search },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch employees");
    }
  },

  async fetchEmployeeById(id) {
    try {
      const response = await axios.get(
        `${API_URL}/api/company/employee/${id}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to fetch employee");
    }
  },

  async createEmployee(formData) {
    try {
      const response = await axios.post(
        `${API_URL}/api/company/employee/create`,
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
      this.handleError(error, "Failed to create employee");
    }
  },

  async updateEmployee(id, employeeData) {
    try {
      const formData = new FormData();

      // Append all employee data to formData
      Object.keys(employeeData).forEach((key) => {
        if (key === "employeeImage" && employeeData[key] instanceof File) {
          formData.append(key, employeeData[key]);
        } else if (key === "keepExistingImage") {
          formData.append(key, employeeData[key]);
        } else if (
          employeeData[key] !== undefined &&
          employeeData[key] !== null
        ) {
          formData.append(key, employeeData[key]);
        }
      });

      const response = await axios.patch(
        `${API_URL}/api/company/employee/${id}`,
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
      this.handleError(error, "Failed to update employee");
    }
  },

  async deleteEmployee(id) {
    try {
      const response = await axios.delete(
        `${API_URL}/api/company/employee/${id}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to delete employee");
    }
  },

  // Password Management
  async changePassword(currentPassword, newPassword) {
    try {
      const response = await axios.post(
        `${API_URL}/api/company/employee/change-password`,
        { currentPassword, newPassword },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to change password");
    }
  },

  async adminResetPassword(employeeId) {
    try {
      const response = await axios.post(
        `${API_URL}/api/company/employee/${employeeId}/reset-password`,
        {},
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to reset password");
    }
  },

  // Role Management
  async addRole(employeeId, role) {
    try {
      const response = await axios.post(
        `${API_URL}/api/company/employee/${employeeId}/add-role`,
        { role },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to add role");
    }
  },

  async removeRole(employeeId, role) {
    try {
      const response = await axios.post(
        `${API_URL}/api/company/employee/${employeeId}/remove-role`,
        { role },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to remove role");
    }
  },

  async checkRole(employeeId, role) {
    try {
      const response = await axios.get(
        `${API_URL}/api/company/employee/${employeeId}/has-role`,
        {
          params: { role },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      this.handleError(error, "Failed to check role");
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
