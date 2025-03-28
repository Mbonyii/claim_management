import axios from 'axios';
const API_URL =
    import.meta.env.VITE_API_URL;


const apiClient = axios.create({
    baseURL: API_URL,
    withCredentials: true, // Ensures credentials are sent with requests
});

export const CompanyService = {
    // Fetch all companies
    async fetchCompany() {
        try {
            const response = await apiClient.get(`${API_URL}/api/admin/company`);
            return response; // Success response
        } catch (error) {
            if (error.response && error.response.data) {
                throw new Error(error.response.data.message || 'Failed to fetch companies');
            } else {
                throw new Error('Failed to fetch companies');
            }
        }
    },

    // Create a new company
    async createCompany(companyData) {
        try {
            const response = await apiClient.post(`${API_URL}/api/admin/company`, companyData);
            return response; // Success response
        } catch (error) {
            if (error.response && error.response.data) {
                throw new Error(error.response.data.message || 'Failed to create company');
            } else {
                throw new Error('Failed to create company');
            }
        }
    },

    // Fetch a single company by ID
    async fetchCompanyById(id) {
        try {
            const response = await apiClient.get(`${API_URL}/api/admin/company/${id}`);
            return response;
        } catch (error) {
            throw new Error(error.response?.data?.message  || 'Failed to fetch company by ID');
        }
    },


    resetCompanyPassword: async (companyId) => {
        return await apiClient.post(`${API_URL}/api/company/auth/reset-password-admin`, { companyId });
      },

    // Update a company
    async updateCompany(id, companyData) {
        try {
            const response = await apiClient.put(`${API_URL}/api/admin/company/${id}`, companyData);
            return response.data;
        } catch (error) {
            throw new Error('Failed to update company');
        }
    },

    // Delete a company
    async deleteCompany(id) {
        try {
            const response = await apiClient.delete(`${API_URL}/api/admin/company/${id}`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to delete company');
        }
    },

};