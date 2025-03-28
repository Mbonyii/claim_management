import axios from 'axios';


const API_URL =
    import.meta.env.VITE_API_URL;
export const EmployeeService = {
    // Fetch all loss employee
    async fetchEmployee() {
        try {
            const response = await axios.get(`${API_URL}/api/company/employee`, { withCredentials: true });
            return response; // Success response
        } catch (error) {
            if (error.response && error.response.data) {
                throw new Error(error.response.data.message || 'Failed to fetch loss accessors');
            } else {
                throw new Error('Failed to fetch loss accessors');
            }
        }
    },

    // Create a new employee
    async createEmployee(EmployeeData) {
        try {
            const response = await axios.post(`${API_URL}/api/company/employee/create`, EmployeeData, { withCredentials: true });
            return response; // Success response
        } catch (error) {
            if (error.response && error.response.data) {
                throw new Error(error.response.data.message || 'Failed to create loss accessor');
            } else {
                throw new Error('Failed to create loss accessor');
            }
        }
    },

    // Fetch a single employee by ID
    async fetchEmployeeById(id) {
        try {
            const response = await axios.get(`${API_URL}/api/company/employee/${id}`, { withCredentials: true });
            return response;
        } catch (error) {
            throw new Error('Failed to fetch loss accessor by ID');
        }
    },

    // Update a loss accessor
    async updateEmployee(id, EmployeeData) {
        try {
            const response = await axios.patch(`${API_URL}/api/company/employee/${id}`, EmployeeData, { withCredentials: true });
            return response.data;
        } catch (error) {
            throw new Error('Failed to update loss accessor');
        }
    },

    // Delete a loss accessor
    async deleteEmployee(id) {
        try {
            const response = await axios.delete(`${API_URL}/api/company/employee/${id}`, { withCredentials: true });
            return response.data;
        } catch (error) {
            throw new Error('Failed to delete loss accessor');
        }
    }
};