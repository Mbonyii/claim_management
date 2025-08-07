<template>
  <div class="page-container">
    <!-- Header Section -->
    <div class="header">
      <h1 class="title">Buyer Management</h1>
      <p class="subtitle">Manage registered buyers in the system</p>
    </div>

    <!-- Main Content -->
    <div class="content-container">
      <!-- Search and Action Bar -->
      <div class="action-bar">
        <div class="search-container">
          <div class="search-input-group">
            <i class="ri-search-line search-icon"></i>
            <input
              v-model="searchQuery"
              type="text"
              class="search-input"
              placeholder="Search by name, email, phone..."
              :disabled="isFormDisabled"
            />
          </div>
          <button
            v-if="searchQuery"
            @click="clearSearch"
            class="btn btn-outline-secondary clear-btn"
          >
            <i class="ri-close-line"></i> Clear
          </button>
        </div>
      </div>

      <!-- Desktop Table View -->
      <div class="table-responsive desktop-view">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>TIN Number</th>
              <th>Status</th>
              <th>Registered</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="buyer in currentBuyers" :key="buyer.id">
              <td>{{ buyer.id }}</td>
              <td>{{ buyer.name }}</td>
              <td>{{ buyer.email }}</td>
              <td>{{ formatPhoneNumber(buyer.phoneNumber) }}</td>
              <td>{{ buyer.tinNumber || "-" }}</td>
              <td>
                <span class="status-badge" :class="getStatusClass(buyer)">
                  <i :class="getStatusIcon(buyer)"></i>
                  {{ getStatusText(buyer) }}
                </span>
              </td>
              <td>{{ formatDate(buyer.createdAt) }}</td>
              <td>
                <div class="action-buttons">
                  <button
                    @click="showEditModal(buyer)"
                    class="btn-icon btn-edit"
                    title="Edit"
                  >
                    <i class="ri-pencil-line"></i>
                  </button>
                  <button
                    @click="confirmResetPassword(buyer)"
                    class="btn-icon btn-reset"
                    title="Reset Password"
                  >
                    <i class="ri-key-2-line"></i>
                  </button>
                  <button
                    @click="confirmVerifyBuyer(buyer)"
                    class="btn-icon btn-verify"
                    title="Verify Buyer"
                    v-if="!buyer.isVerified"
                  >
                    <i class="ri-checkbox-circle-line"></i>
                  </button>
                  <button
                    @click="confirmDelete(buyer.id)"
                    class="btn-icon btn-delete"
                    title="Delete"
                  >
                    <i class="ri-delete-bin-line"></i>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="currentBuyers.length === 0">
              <td colspan="8" class="no-data">
                <div class="no-data-content">
                  <i class="ri-user-line"></i>
                  <p>No buyers found</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile Card View -->
      <div class="mobile-view">
        <div v-for="buyer in currentBuyers" :key="buyer.id" class="card-item">
          <div class="card-header">
            <div class="card-title">
              <h4>{{ buyer.name }}</h4>
              <p>{{ buyer.email }}</p>
            </div>
          </div>
          <div class="card-body">
            <div class="info-row">
              <span class="info-label">Phone:</span>
              <span class="info-value">{{
                formatPhoneNumber(buyer.phoneNumber)
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">TIN:</span>
              <span class="info-value">{{ buyer.tinNumber || "-" }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Status:</span>
              <span
                class="info-value status-badge"
                :class="getStatusClass(buyer)"
              >
                {{ getStatusText(buyer) }}
              </span>
            </div>
            <div class="info-row">
              <span class="info-label">Registered:</span>
              <span class="info-value">{{ formatDate(buyer.createdAt) }}</span>
            </div>
          </div>
          <div class="card-footer">
            <button
              @click="showEditModal(buyer)"
              class="btn-icon btn-edit"
              title="Edit"
            >
              <i class="ri-pencil-line"></i> Edit
            </button>
            <button
              @click="confirmResetPassword(buyer)"
              class="btn-icon btn-reset"
              title="Reset Password"
            >
              <i class="ri-key-2-line"></i> Reset
            </button>
            <button
              @click="confirmVerifyBuyer(buyer)"
              class="btn-icon btn-verify"
              title="Verify"
              v-if="!buyer.isVerified"
            >
              <i class="ri-checkbox-circle-line"></i> Verify
            </button>
            <button
              @click="confirmDelete(buyer.id)"
              class="btn-icon btn-delete"
              title="Delete"
            >
              <i class="ri-delete-bin-line"></i> Delete
            </button>
          </div>
        </div>
        <div v-if="currentBuyers.length === 0" class="no-data-mobile">
          <i class="ri-user-line"></i>
          <p>No buyers found</p>
        </div>
      </div>

      <!-- Pagination -->
      <div class="pagination-container">
        <div class="pagination-info">
          Showing {{ pagination.startItem }} to {{ pagination.endItem }} of
          {{ pagination.totalItems }} entries
        </div>
        <div class="pagination-controls">
          <button
            @click="changePage(pagination.currentPage - 1)"
            :disabled="pagination.currentPage === 1 || isFormDisabled"
            class="pagination-btn"
          >
            <i class="ri-arrow-left-s-line"></i>
          </button>
          <button
            v-for="pageNum in visiblePages"
            :key="pageNum"
            @click="changePage(pageNum)"
            :class="[
              'pagination-btn',
              { active: pagination.currentPage === pageNum },
            ]"
            :disabled="isFormDisabled"
          >
            {{ pageNum }}
          </button>
          <button
            @click="changePage(pagination.currentPage + 1)"
            :disabled="
              pagination.currentPage === pagination.totalPages || isFormDisabled
            "
            class="pagination-btn"
          >
            <i class="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Edit Buyer Modal -->
    <div
      id="buyerModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="buyerModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit Buyer</h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              @click="resetForm"
            ></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="handleSubmit">
              <div class="form-grid">
                <div class="form-group">
                  <label for="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    v-model="formData.name"
                    placeholder="Enter full name"
                    :disabled="isFormDisabled"
                  />
                </div>

                <div class="form-group">
                  <label for="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    v-model="formData.email"
                    placeholder="Enter email"
                    disabled
                  />
                </div>

                <div class="form-group">
                  <label for="phoneNumber">Phone Number</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    v-model="formData.phoneNumber"
                    placeholder="Enter phone number"
                    :disabled="isFormDisabled"
                  />
                </div>

                <div class="form-group">
                  <label for="tinNumber">TIN Number</label>
                  <input
                    type="text"
                    id="tinNumber"
                    v-model="formData.tinNumber"
                    placeholder="Enter TIN number"
                    :disabled="isFormDisabled"
                  />
                </div>

                <div class="form-group full-width">
                  <label>Status</label>
                  <div class="status-toggle">
                    <div class="form-check form-switch">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        id="isVerified"
                        v-model="formData.isVerified"
                        :disabled="isFormDisabled"
                      />
                      <label class="form-check-label" for="isVerified">
                        {{ formData.isVerified ? "Verified" : "Not Verified" }}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-outline-secondary"
              data-bs-dismiss="modal"
              @click="resetForm"
            >
              Cancel
            </button>
            <button
              type="button"
              class="btn btn-primary submit-btn"
              @click="handleSubmit"
              :disabled="isSubmitting"
            >
              <span
                v-if="isSubmitting"
                class="spinner-border spinner-border-sm"
              ></span>
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { BuyerService } from "@/services/Buyer/BuyerService";
import Swal from "sweetalert2";

export default {
  name: "BuyerManagement",
  data() {
    return {
      buyers: [],
      formData: {
        id: null,
        name: "",
        email: "",
        phoneNumber: "",
        tinNumber: "",
        isVerified: false,
      },
      searchQuery: "",
      isFormDisabled: false,
      isSubmitting: false,
      pagination: {
        currentPage: 1,
        itemsPerPage: 10,
        totalItems: 0,
        totalPages: 1,
      },
    };
  },
  computed: {
    currentBuyers() {
      const start =
        (this.pagination.currentPage - 1) * this.pagination.itemsPerPage;
      const end = start + this.pagination.itemsPerPage;
      return this.filteredBuyers.slice(start, end);
    },
    filteredBuyers() {
      if (!this.searchQuery) return this.buyers;

      const query = this.searchQuery.toLowerCase();
      return this.buyers.filter(
        (buyer) =>
          buyer.name.toLowerCase().includes(query) ||
          buyer.email.toLowerCase().includes(query) ||
          (buyer.phoneNumber &&
            buyer.phoneNumber.toLowerCase().includes(query)) ||
          (buyer.tinNumber && buyer.tinNumber.toLowerCase().includes(query))
      );
    },
    visiblePages() {
      const range = 2; // Number of pages to show before and after current page
      const start = Math.max(1, this.pagination.currentPage - range);
      const end = Math.min(
        this.pagination.totalPages,
        this.pagination.currentPage + range
      );

      const pages = [];
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      return pages;
    },
  },
  methods: {
    // Buyer CRUD Operations
    async fetchBuyers() {
      try {
        this.isFormDisabled = true;
        const response = await BuyerService.getAllBuyers(
          this.pagination.currentPage,
          this.pagination.itemsPerPage,
          this.searchQuery
        );

        this.buyers = response.data || [];
        this.pagination = {
          currentPage: response.pagination?.currentPage || 1,
          itemsPerPage: response.pagination?.itemsPerPage || 10,
          totalItems: response.pagination?.totalItems || 0,
          totalPages: response.pagination?.totalPages || 1,
        };
      } catch (error) {
        console.error("Error fetching buyers:", error);
        this.showErrorToast("Failed to load buyers. Please try again later.");
      } finally {
        this.isFormDisabled = false;
      }
    },

    async confirmVerifyBuyer(buyer) {
      const result = await Swal.fire({
        title: "Verify Buyer?",
        html: `
      <div class="text-start">
        <p>Are you sure you want to verify:</p>
        <p><strong>${buyer.name}</strong></p>
        <p>Email: <strong>${buyer.email}</strong></p>
      </div>
    `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#2dce89",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Verify Buyer",
      });

      if (result.isConfirmed) {
        try {
          Swal.fire({
            title: "Verifying buyer...",
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading(),
          });

          await BuyerService.adminVerifyBuyer(buyer.id);

          Swal.fire({
            title: "Buyer Verified",
            html: `
          <div class="text-start">
            <p>Buyer has been successfully verified:</p>
            <p><strong>${buyer.name}</strong></p>
          </div>
        `,
            icon: "success",
          });

          this.fetchBuyers(); // Refresh the list
        } catch (error) {
          console.error("Error verifying buyer:", error);
          this.showErrorToast(
            error.response?.data?.message ||
              "Failed to verify buyer. Please try again."
          );
        }
      }
    },
    async handleSubmit() {
      if (!this.validateForm()) return;

      this.isSubmitting = true;

      try {
        await BuyerService.editProfile(this.formData);
        this.showSuccessToast("Buyer updated successfully");
        this.fetchBuyers();
        this.hideModal("buyerModal");
      } catch (error) {
        console.error("Error updating buyer:", error);
        this.showErrorToast(
          error.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      } finally {
        this.isSubmitting = false;
      }
    },

    async confirmDelete(id) {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc3545",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        try {
          await BuyerService.deleteAccount(id);
          this.showSuccessToast("Buyer deleted successfully");
          this.fetchBuyers();
        } catch (error) {
          console.error("Error deleting buyer:", error);
          this.showErrorToast(
            error.response?.data?.message ||
              "Failed to delete buyer. Please try again."
          );
        }
      }
    },

    async confirmResetPassword(buyer) {
      const result = await Swal.fire({
        title: "Reset Password?",
        html: `
          <div class="text-start">
            <p>This will generate a new temporary password for:</p>
            <p><strong>${buyer.name}</strong></p>
            <p>The new password will be emailed to <strong>${buyer.email}</strong>.</p>
          </div>
        `,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#fd7e14",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Reset Password",
      });

      if (result.isConfirmed) {
        try {
          Swal.fire({
            title: "Resetting password...",
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading(),
          });

          const response = await BuyerService.adminResetPassword(buyer.id);

          Swal.fire({
            title: "Password Reset Successful",
            html: `
              <div class="text-start">
                <p>Temporary password has been sent to:</p>
                <p><strong>${buyer.email}</strong></p>
              </div>
            `,
            icon: "success",
          });
        } catch (error) {
          console.error("Error resetting password:", error);
          this.showErrorToast(
            error.response?.data?.message ||
              "Failed to reset password. Please try again."
          );
        }
      }
    },

    // Modal Handling
    showEditModal(buyer) {
      this.formData = {
        id: buyer.id,
        name: buyer.name,
        email: buyer.email,
        phoneNumber: buyer.phoneNumber,
        tinNumber: buyer.tinNumber,
        isVerified: buyer.isVerified,
      };

      this.$nextTick(() => {
        this.buyerModal = new bootstrap.Modal(
          document.getElementById("buyerModal")
        );
        this.buyerModal.show();
      });
    },

    hideModal(modalId) {
      const modalElement = document.getElementById(modalId);
      if (modalElement) {
        const modal =
          bootstrap.Modal.getInstance(modalElement) ||
          new bootstrap.Modal(modalElement);
        modal.hide();
      }
    },

    resetForm() {
      this.formData = {
        id: null,
        name: "",
        email: "",
        phoneNumber: "",
        tinNumber: "",
        isVerified: false,
      };
    },

    // Form Validation
    validateForm() {
      if (!this.formData.name.trim()) {
        this.showErrorToast("Please enter buyer name");
        return false;
      }
      return true;
    },

    // UI Helpers
    formatDate(dateString) {
      if (!dateString) return "-";
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    },

    formatPhoneNumber(phone) {
      if (!phone) return "-";
      // Simple formatting - can be enhanced with libphonenumber
      return phone.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
    },

    getStatusClass(buyer) {
      return {
        "status-verified": buyer.isVerified,
        "status-pending": !buyer.isVerified,
      };
    },

    getStatusIcon(buyer) {
      return buyer.isVerified ? "ri-checkbox-circle-line" : "ri-time-line";
    },

    getStatusText(buyer) {
      return buyer.isVerified ? "Verified" : "Pending";
    },

    // Pagination
    changePage(page) {
      if (page >= 1 && page <= this.pagination.totalPages) {
        this.pagination.currentPage = page;
        this.fetchBuyers();
      }
    },

    clearSearch() {
      this.searchQuery = "";
      this.pagination.currentPage = 1;
      this.fetchBuyers();
    },

    // Notification Helpers
    showSuccessToast(message) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: message,
        showConfirmButton: false,
        timer: 3000,
      });
    },

    showErrorToast(message) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "error",
        title: message,
        showConfirmButton: false,
        timer: 3000,
      });
    },
  },
  mounted() {
    this.fetchBuyers();
  },
  watch: {
    searchQuery() {
      this.pagination.currentPage = 1;
      this.fetchBuyers();
    },
  },
};
</script>

<style scoped>
/* Base Styles */
.page-container {
  padding: 24px;
  max-width: 1600px;
  margin: 0 auto;
}

.header {
  margin-bottom: 32px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 14px;
  color: #7d879c;
  margin: 0;
}

/* Action Bar */
.action-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.search-container {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-grow: 1;
}

.search-input-group {
  position: relative;
  flex: 1;
  min-width: 200px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #7d879c;
}

.search-input {
  width: 100%;
  padding: 10px 16px 10px 40px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #6259ca;
  box-shadow: 0 0 0 2px rgba(98, 89, 202, 0.1);
}

.clear-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  font-size: 14px;
  white-space: nowrap;
}

/* Table Styles */
.desktop-view {
  display: block;
}

.data-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.data-table thead {
  background-color: #f8f9fa;
}

.data-table th {
  padding: 16px;
  font-size: 13px;
  font-weight: 600;
  color: #4a4a4a;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.data-table td {
  padding: 16px;
  font-size: 14px;
  color: #4a4a4a;
  border-top: 1px solid #f0f0f0;
}

.data-table tbody tr:hover {
  background-color: #f8f9fa;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.btn-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit {
  color: #6259ca;
  background-color: rgba(98, 89, 202, 0.1);
}

.btn-edit:hover {
  background-color: rgba(98, 89, 202, 0.2);
}

.btn-reset {
  color: #fd7e14;
  background-color: rgba(253, 126, 20, 0.1);
}

.btn-reset:hover {
  background-color: rgba(253, 126, 20, 0.2);
}

.btn-delete {
  color: #f46a6a;
  background-color: rgba(244, 106, 106, 0.1);
}

.btn-delete:hover {
  background-color: rgba(244, 106, 106, 0.2);
}

.no-data {
  text-align: center;
  padding: 40px;
}

.no-data-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: #7d879c;
}

.no-data-content i {
  font-size: 40px;
  opacity: 0.5;
}

/* Mobile Card View */
.mobile-view {
  display: none;
}

.card-item {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.card-title h4 {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  color: #2c3e50;
}

.card-title p {
  font-size: 14px;
  color: #7d879c;
  margin: 4px 0 0;
}

.card-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 12px;
  color: #7d879c;
  margin-bottom: 4px;
}

.info-value {
  font-size: 14px;
  color: #4a4a4a;
  font-weight: 500;
}

.card-footer {
  display: flex;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.card-footer .btn-icon {
  flex: 1;
  width: auto;
  padding: 8px;
  font-size: 14px;
}

.no-data-mobile {
  text-align: center;
  padding: 40px;
  color: #7d879c;
}

.no-data-mobile i {
  font-size: 40px;
  opacity: 0.5;
  margin-bottom: 12px;
}

/* Status Badges */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}

.status-verified {
  background-color: rgba(45, 206, 137, 0.1);
  color: #2dce89;
  border: 1px solid rgba(45, 206, 137, 0.3);
}

.status-pending {
  background-color: rgba(252, 185, 44, 0.1);
  color: #fcb92c;
  border: 1px solid rgba(252, 185, 44, 0.3);
}

/* Pagination */
.pagination-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  gap: 16px;
}

.pagination-info {
  font-size: 14px;
  color: #7d879c;
}

.pagination-controls {
  display: flex;
  gap: 8px;
}

.pagination-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
  background: white;
  color: #4a4a4a;
  cursor: pointer;
  transition: all 0.2s;
}

.pagination-btn:hover:not(:disabled) {
  border-color: #6259ca;
  color: #6259ca;
}

.pagination-btn.active {
  background-color: #6259ca;
  border-color: #6259ca;
  color: white;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Modal Styles */
.modal-content {
  border-radius: 12px;
  overflow: hidden;
}

.modal-header {
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.submit-btn {
  min-width: 120px;
}

/* Form Grid */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group.full-width {
  grid-column: span 2;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: #4a4a4a;
}

.form-group input {
  width: 100%;
  padding: 10px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #6259ca;
  box-shadow: 0 0 0 2px rgba(98, 89, 202, 0.1);
}

.form-group input:disabled {
  background-color: #f8f9fa;
  opacity: 0.7;
}

.status-toggle {
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #f8f9fa;
}

/* Responsive Adjustments */
@media (max-width: 992px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-group.full-width {
    grid-column: span 1;
  }
}

@media (max-width: 768px) {
  .desktop-view {
    display: none;
  }

  .mobile-view {
    display: block;
  }

  .action-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-container {
    flex-direction: column;
    gap: 12px;
  }

  .search-input-group {
    width: 100%;
  }

  .clear-btn {
    width: 100%;
    justify-content: center;
  }

  .card-body {
    grid-template-columns: 1fr;
  }

  .pagination-container {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 576px) {
  .page-container {
    padding: 16px;
  }

  .modal-dialog {
    margin: 16px;
  }
}
.btn-verify {
  color: #2dce89;
  background-color: rgba(45, 206, 137, 0.1);
}

.btn-verify:hover {
  background-color: rgba(45, 206, 137, 0.2);
}
</style>
