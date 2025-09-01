<template>
  <div class="page-container">
    <!-- Header Section -->
    <div class="header">
      <h1 class="title">Loss Accessor Management</h1>
      <p class="subtitle">Manage Loss Accessor details</p>
    </div>

    <!-- Main Content -->
    <div class="content-container">
      <!-- Search and Action Bar -->
      <div class="action-bar">
        <div class="search-container">
          <div class="search-input-group">
            <i class="ri-search-line search-icon"></i>
            <input
              v-model="searchName"
              type="text"
              class="search-input"
              placeholder="Search by name, email..."
              :disabled="isFormDisabled"
            />
          </div>
          <!-- <div class="search-input-group">
            <i class="ri-calendar-line search-icon"></i>
            <input
              v-model="searchDate"
              type="date"
              class="search-input"
              placeholder="Search by date"
              :disabled="isFormDisabled"
            />
          </div> -->
          <button
            v-if="searchName || searchDate"
            @click="clearSearch"
            class="btn btn-outline-secondary clear-btn"
          >
            <i class="ri-close-line"></i> Clear
          </button>
        </div>
        <!-- <button
          @click="showModal('add')"
          class="btn btn-primary add-btn"
          :disabled="isFormDisabled"
        >
          <i class="ri-add-line"></i> Add New Loss Accessor
        </button> -->
      </div>

      <!-- Desktop Table View -->
      <div class="table-responsive desktop-view">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Contract Code</th>
              <th>Address</th>
              <th>Joining Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="accessor in currentLossAccessors" :key="accessor.id">
              <td>{{ accessor.id }}</td>
              <td>
                <div class="avatar-container">
                  <img
                    :src="getAvatarUrl(accessor)"
                    alt="Loss Accessor"
                    class="avatar-img"
                    @error="handleImageError"
                  />
                </div>
              </td>
              <td>{{ accessor.lossAccessorName }}</td>
              <td>{{ accessor.email }}</td>
              <td>{{ formatPhoneNumber(accessor.phoneNumber) }}</td>
              <td>{{ accessor.contactCode || "-" }}</td>
              <td>{{ truncateText(accessor.address, 20) }}</td>
              <td>{{ formatDate(accessor.createdAt) }}</td>
              <td>
                <div class="action-buttons">
                  <button
                    @click="showModal('update', accessor)"
                    class="btn-icon btn-edit"
                    title="Edit"
                  >
                    <i class="ri-pencil-line"></i>
                  </button>
                  <button
                    @click="confirmDelete(accessor.id)"
                    class="btn-icon btn-delete"
                    title="Delete"
                  >
                    <i class="ri-delete-bin-line"></i>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="currentLossAccessors.length === 0">
              <td colspan="9" class="no-data">
                <div class="no-data-content">
                  <i class="ri-database-2-line"></i>
                  <p>No loss accessors found</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile Card View -->
      <div class="mobile-view">
        <div
          v-for="accessor in currentLossAccessors"
          :key="accessor.id"
          class="card-item"
        >
          <div class="card-header">
            <div class="avatar-container">
              <img
                :src="getAvatarUrl(accessor)"
                alt="Loss Accessor"
                class="avatar-img"
                @error="handleImageError"
              />
            </div>
            <div class="card-title">
              <h4>{{ accessor.lossAccessorName }}</h4>
              <p>{{ accessor.email }}</p>
            </div>
          </div>
          <div class="card-body">
            <div class="info-row">
              <span class="info-label">Phone:</span>
              <span class="info-value">{{
                formatPhoneNumber(accessor.phoneNumber)
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Contract:</span>
              <span class="info-value">{{ accessor.contactCode || "-" }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Joined:</span>
              <span class="info-value">{{
                formatDate(accessor.createdAt)
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Address:</span>
              <span class="info-value">{{
                truncateText(accessor.address, 30)
              }}</span>
            </div>
          </div>
          <div class="card-footer">
            <button
              @click="showModal('update', accessor)"
              class="btn-icon btn-edit"
              title="Edit"
            >
              <i class="ri-pencil-line"></i> Edit
            </button>
            <button
              @click="confirmDelete(accessor.id)"
              class="btn-icon btn-delete"
              title="Delete"
            >
              <i class="ri-delete-bin-line"></i> Delete
            </button>
          </div>
        </div>
        <div v-if="currentLossAccessors.length === 0" class="no-data-mobile">
          <i class="ri-database-2-line"></i>
          <p>No loss accessors found</p>
        </div>
      </div>

      <!-- Pagination -->
      <div class="pagination-container">
        <div class="pagination-info">
          Showing {{ page * itemsPerPage + 1 }} to
          {{
            Math.min((page + 1) * itemsPerPage, filteredLossAccessors.length)
          }}
          of {{ filteredLossAccessors.length }} entries
        </div>
        <div class="pagination-controls">
          <button
            @click="changePage(page - 1)"
            :disabled="page === 0 || isFormDisabled"
            class="pagination-btn"
          >
            <i class="ri-arrow-left-s-line"></i>
          </button>
          <button
            v-for="pageNum in visiblePages"
            :key="pageNum"
            @click="changePage(pageNum - 1)"
            :class="['pagination-btn', { active: page === pageNum - 1 }]"
            :disabled="isFormDisabled"
          >
            {{ pageNum }}
          </button>
          <button
            @click="changePage(page + 1)"
            :disabled="page === maxPage || isFormDisabled"
            class="pagination-btn"
          >
            <i class="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Dialog -->
    <div
      id="accessorModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="accessorModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              {{
                isUpdating ? "Update Loss Accessor" : "Add New Loss Accessor"
              }}
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitForm" enctype="multipart/form-data">
              <div class="avatar-upload-container">
                <div
                  class="avatar-preview"
                  @click="triggerLogoInput"
                  :style="{
                    backgroundImage: `url(${
                      previewImage ||
                      (formData.lossAccessorLogo
                        ? `${apiUrl}/uploads/${formData.lossAccessorLogo}`
                        : require('../../../assets/images/users/avatar-1.jpg'))
                    })`,
                  }"
                >
                  <div class="avatar-overlay">
                    <i class="ri-camera-line"></i>
                    <span>Change Photo</span>
                  </div>
                </div>
                <input
                  type="file"
                  ref="logoInput"
                  id="lossAccessorLogo"
                  accept="image/*"
                  style="display: none"
                  @change="handleFileChange"
                />
              </div>

              <div class="form-grid">
                <div class="form-group">
                  <label for="lossAccessorName">Name</label>
                  <input
                    type="text"
                    id="lossAccessorName"
                    v-model="formData.lossAccessorName"
                    placeholder="Enter name"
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
                    :disabled="isFormDisabled"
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
                  <label for="contactCode">Contract Code</label>
                  <input
                    type="text"
                    id="contactCode"
                    v-model="formData.contactCode"
                    placeholder="Enter contract code"
                    :disabled="isFormDisabled"
                  />
                </div>

                <div class="form-group full-width">
                  <label for="address">Address</label>
                  <input
                    type="text"
                    id="address"
                    v-model="formData.address"
                    placeholder="Enter address"
                    :disabled="isFormDisabled"
                  />
                </div>

                <div v-if="isUpdating" class="form-group full-width">
                  <label>Password Reset</label>
                  <div class="password-reset-container">
                    <button
                      type="button"
                      @click="confirmResetPassword"
                      class="btn btn-warning reset-btn"
                    >
                      <i class="ri-key-2-line"></i> Reset Password
                    </button>
                    <p class="reset-hint">
                      This will generate a new temporary password and email it
                      to the user.
                    </p>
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
            >
              Cancel
            </button>
            <button
              @click="handleSubmit"
              type="button"
              class="btn btn-primary submit-btn"
              :disabled="isSubmitting"
            >
              <span
                v-if="isSubmitting"
                class="spinner-border spinner-border-sm"
              ></span>
              {{ isUpdating ? "Update" : "Create" }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LossAccessorService from "../../../services/Admin/Loss_accessor";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      lossAccessors: [],
      formData: {
        lossAccessorName: "",
        email: "",
        phoneNumber: "",
        password: "",
        contactCode: "",
        address: "",
        lossAccessorLogo: null,
      },
      isUpdating: false,
      isFormDisabled: false,
      isSubmitting: false,
      searchName: "",
      searchDate: "",
      page: 0,
      itemsPerPage: 10,
      previewImage: null,
      selectedLossAccessorId: null,
      maxVisiblePages: 5,
    };
  },
  computed: {
    apiUrl() {
      return import.meta.env.VITE_API_URL;
    },
    filteredLossAccessors() {
      const searchTerm = this.searchName.toLowerCase();
      const searchDate = this.searchDate;

      return this.lossAccessors.filter((accessor) => {
        // Search by text fields
        const matchesText =
          accessor.lossAccessorName?.toLowerCase().includes(searchTerm) ||
          accessor.email?.toLowerCase().includes(searchTerm) ||
          accessor.phoneNumber?.toLowerCase().includes(searchTerm) ||
          accessor.contactCode?.toLowerCase().includes(searchTerm) ||
          accessor.address?.toLowerCase().includes(searchTerm);

        // Search by date if provided
        if (searchDate) {
          const accessorDate = new Date(accessor.createdAt)
            .toISOString()
            .split("T")[0];
          return matchesText && accessorDate === searchDate;
        }

        return matchesText;
      });
    },
    currentLossAccessors() {
      const startIndex = this.page * this.itemsPerPage;
      return this.filteredLossAccessors.slice(
        startIndex,
        startIndex + this.itemsPerPage
      );
    },
    maxPage() {
      return Math.max(
        0,
        Math.ceil(this.filteredLossAccessors.length / this.itemsPerPage) - 1
      );
    },
    visiblePages() {
      const totalPages = this.maxPage + 1;
      const half = Math.floor(this.maxVisiblePages / 2);
      let start = Math.max(0, this.page - half);
      let end = Math.min(totalPages, start + this.maxVisiblePages);

      if (end - start < this.maxVisiblePages) {
        start = Math.max(0, end - this.maxVisiblePages);
      }

      return Array.from({ length: end - start }, (_, i) => start + i + 1);
    },
  },
  methods: {
    async fetchLossAccessors() {
      try {
        this.isFormDisabled = true;
        const response = await LossAccessorService.fetchLossAccessor();

        // Debug log to verify response structure
        console.log("API Response:", response);

        // Handle different response structures
        if (response && Array.isArray(response)) {
          // Case 1: Response is directly the array
          this.lossAccessors = response;
        } else if (response && response.data && Array.isArray(response.data)) {
          // Case 2: Response has data property with array
          this.lossAccessors = response.data;
        } else if (response && response.data) {
          // Case 3: Single object in data property
          this.lossAccessors = [response.data];
        } else {
          this.lossAccessors = [];
        }

        console.log("Processed Data:", this.lossAccessors); // Verify processed data
      } catch (error) {
        console.error("Error fetching loss accessors:", error);
        this.showErrorToast(
          "Failed to load loss accessors. Please try again later."
        );
        this.lossAccessors = [];
      } finally {
        this.isFormDisabled = false;
      }
    },
    async handleSubmit() {
      if (!this.validateForm()) return;

      this.isSubmitting = true;

      try {
        const formData = new FormData();
        Object.keys(this.formData).forEach((key) => {
          if (key === "lossAccessorLogo" && this.formData[key]) {
            formData.append(key, this.formData[key]);
          } else if (
            this.formData[key] !== null &&
            this.formData[key] !== undefined
          ) {
            formData.append(key, this.formData[key]);
          }
        });

        if (this.isUpdating) {
          await LossAccessorService.updateLossAccessor(
            this.selectedLossAccessorId,
            formData
          );
          this.showSuccessToast("Loss Accessor updated successfully");
        } else {
          await LossAccessorService.createLossAccessor(formData);
          this.showSuccessToast("Loss Accessor created successfully");
        }

        this.fetchLossAccessors();
        this.hideModal();
      } catch (error) {
        console.error("Error submitting form:", error);
        this.showErrorToast(
          error.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      } finally {
        this.isSubmitting = false;
      }
    },
    validateForm() {
      if (!this.formData.lossAccessorName.trim()) {
        this.showErrorToast("Please enter a name");
        return false;
      }
      if (!this.formData.email.trim()) {
        this.showErrorToast("Please enter an email");
        return false;
      }
      if (!this.validateEmail(this.formData.email)) {
        this.showErrorToast("Please enter a valid email address");
        return false;
      }
      if (!this.formData.phoneNumber.trim()) {
        this.showErrorToast("Please enter a phone number");
        return false;
      }
      return true;
    },
    validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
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
        cancelButtonText: "Cancel",
      });

      if (result.isConfirmed) {
        try {
          await LossAccessorService.deleteLossAccessor(id);
          this.showSuccessToast("Loss Accessor deleted successfully");
          this.fetchLossAccessors();
        } catch (error) {
          console.error("Error deleting loss accessor:", error);
          this.showErrorToast(
            error.response?.data?.message ||
              "Failed to delete. Please try again."
          );
        }
      }
    },
    async confirmResetPassword() {
  try {
    const result = await Swal.fire({
      title: "Reset Password?",
      html: `
        <div class="text-start">
          <p>This will generate a new temporary password for:</p>
          <p><strong>${this.formData.lossAccessorName}</strong></p>
          <p>The new password will be emailed to <strong>${this.formData.email}</strong>.</p>
        </div>
      `,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fd7e14",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Reset Password",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      // Show loading state
      Swal.fire({
        title: "Resetting password...",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // Make the API call
      const response = await LossAccessorService.resetAccessorPassword(
        this.selectedLossAccessorId
      );

      // Debug log to check response structure
      console.log("Reset password response:", response);

      // Close loading dialog
      Swal.close();

      // Handle both response structures:
      // 1. Direct response (your case)
      // 2. Response with data property (common in Axios)
      const responseData = response.data || response;

      // Show success message
      await Swal.fire({
        title: "Password Reset Successful",
        html: `
          <div class="text-start">
            <p>Temporary password for <strong>${responseData.lossAccessorName}</strong>:</p>
            <div class="input-group mb-3">
              <input 
                type="text" 
                id="tempPassword" 
                class="form-control" 
                value="${responseData.temporaryPassword}" 
                readonly
              >
              <button 
                id="copyBtn" 
                class="btn btn-outline-secondary" 
                type="button"
              >
                <i class="ri-file-copy-line"></i> Copy
              </button>
            </div>
            <p class="text-muted small">
              This password has been emailed to ${responseData.email}.
            </p>
          </div>
        `,
        icon: "success",
        confirmButtonText: "Close",
        didOpen: () => {
          document.getElementById("copyBtn").addEventListener("click", () => {
            const input = document.getElementById("tempPassword");
            input.select();
            document.execCommand("copy");
            
            const copyBtn = document.getElementById("copyBtn");
            copyBtn.innerHTML = '<i class="ri-check-line"></i> Copied!';
            copyBtn.classList.add("btn-success");
            copyBtn.classList.remove("btn-outline-secondary");
            
            setTimeout(() => {
              copyBtn.innerHTML = '<i class="ri-file-copy-line"></i> Copy';
              copyBtn.classList.remove("btn-success");
              copyBtn.classList.add("btn-outside-secondary");
            }, 2000);
          });
        },
      });

      this.showSuccessToast("Password reset successfully");
    }
  } catch (error) {
    console.error("Error resetting password:", error);
    Swal.close();
    
    let errorMessage = "Failed to reset password. Please try again.";
    
    if (error.response) {
      // Handle HTTP error responses
      errorMessage = error.response.data?.message || errorMessage;
    } else if (error.message) {
      // Handle other errors
      errorMessage = error.message;
    }
    
    this.showErrorToast(errorMessage);
  }
},
    changePage(newPage) {
      if (newPage >= 0 && newPage <= this.maxPage) {
        this.page = newPage;
      }
    },
    clearSearch() {
      this.searchName = "";
      this.searchDate = "";
      this.page = 0;
    },
    handleFileChange(event) {
      const file = event.target.files[0];
      if (file) {
        // Validate file type
        if (!file.type.match("image.*")) {
          this.showErrorToast("Please select an image file");
          return;
        }

        // Validate file size (2MB max)
        if (file.size > 2 * 1024 * 1024) {
          this.showErrorToast("Image size should be less than 2MB");
          return;
        }

        this.formData.lossAccessorLogo = file;
        this.previewImage = URL.createObjectURL(file);
      }
    },
    showModal(action, accessor = null) {
      this.resetForm();

      if (action === "update" && accessor) {
        this.isUpdating = true;
        this.selectedLossAccessorId = accessor.id;
        this.formData = {
          lossAccessorName: accessor.lossAccessorName || "",
          email: accessor.email || "",
          phoneNumber: accessor.phoneNumber || "",
          contactCode: accessor.contactCode || "",
          address: accessor.address || "",
          lossAccessorLogo: accessor.lossAccessorLogo || null,
        };
      } else {
        this.isUpdating = false;
        this.selectedLossAccessorId = null;
      }

      this.$nextTick(() => {
        const modal = new bootstrap.Modal(
          document.getElementById("accessorModal")
        );
        modal.show();
      });
    },
    hideModal() {
      const modal = bootstrap.Modal.getInstance(
        document.getElementById("accessorModal")
      );
      if (modal) modal.hide();
    },
    resetForm() {
      this.formData = {
        lossAccessorName: "",
        email: "",
        phoneNumber: "",
        contactCode: "",
        address: "",
        lossAccessorLogo: null,
      };
      this.previewImage = null;
      this.isUpdating = false;
      this.selectedLossAccessorId = null;
    },
    triggerLogoInput() {
      this.$refs.logoInput.click();
    },
    getAvatarUrl(accessor) {
      if (accessor.lossAccessorLogo) {
        return `${this.apiUrl}/uploads/${accessor.lossAccessorLogo}`;
      }
      return require("../../../assets/images/users/user-dummy-img.jpg");
    },
    handleImageError(event) {
      event.target.src = require("../../../assets/images/users/user-dummy-img.jpg");
    },
    formatDate(dateString) {
      if (!dateString) return "-";
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    },
    formatPhoneNumber(phone) {
      if (!phone) return "-";
      // Simple formatting - you can enhance this with a proper phone number formatter
      return phone.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
    },
    truncateText(text, maxLength) {
      if (!text) return "-";
      return text.length > maxLength
        ? text.substring(0, maxLength) + "..."
        : text;
    },
    showSuccessToast(message) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: message,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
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
        timerProgressBar: true,
      });
    },
  },
  mounted() {
    this.fetchLossAccessors();
  },
  watch: {
    filteredLossAccessors() {
      this.page = 0; // Reset to first page when search changes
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

.add-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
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

.avatar-container {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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

/* Avatar Upload */
.avatar-upload-container {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.avatar-preview {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  position: relative;
  cursor: pointer;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
}

.avatar-overlay i {
  font-size: 24px;
  margin-bottom: 4px;
}

.avatar-overlay span {
  font-size: 12px;
  font-weight: 500;
}

.avatar-preview:hover .avatar-overlay {
  opacity: 1;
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

.password-reset-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.reset-btn {
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 6px;
}

.reset-hint {
  font-size: 12px;
  color: #7d879c;
  margin: 0;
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

  .add-btn {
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
</style>
