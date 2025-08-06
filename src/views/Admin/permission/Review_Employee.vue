<template>
  <div class="page-container">
    <!-- Header Section -->
    <div class="header">
      <h1 class="title">Employee Management</h1>
      <p class="subtitle">Manage your company employees</p>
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
              placeholder="Search by name, email..."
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
        <button
          @click="showModal('add')"
          class="btn btn-primary add-btn"
          :disabled="isFormDisabled"
        >
          <i class="ri-add-line"></i> Add New Employee
        </button>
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
              <th>Roles</th>
              <th>Joining Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="employee in currentEmployees" :key="employee.id">
              <td>{{ employee.id }}</td>
              <td>
                <div class="avatar-container">
                  <img
                    :src="getAvatarUrl(employee)"
                    alt="Employee"
                    class="avatar-img"
                    @error="handleImageError"
                  />
                </div>
              </td>
              <td>{{ employee.names }}</td>
              <td>{{ employee.email }}</td>
              <td>{{ formatPhoneNumber(employee.phoneNumber) }}</td>
              <td>
                <div class="roles-container">
                  <span
                    v-for="role in employee.roles"
                    :key="role"
                    class="role-badge"
                    :class="getRoleClass(role)"
                  >
                    <i :class="getRoleIcon(role)"></i>
                    {{ formatRoleName(role) }}
                  </span>
                </div>
              </td>
              <td>{{ formatDate(employee.createdAt) }}</td>
              <td>
                <div class="action-buttons">
                  <button
                    @click="showModal('edit', employee)"
                    class="btn-icon btn-edit"
                    title="Edit"
                  >
                    <i class="ri-pencil-line"></i>
                  </button>
                  <button
                    @click="showRoleModal(employee)"
                    class="btn-icon btn-role"
                    title="Manage Roles"
                  >
                    <i class="ri-shield-user-line"></i>
                  </button>
                  <button
                    @click="confirmDelete(employee.id)"
                    class="btn-icon btn-delete"
                    title="Delete"
                  >
                    <i class="ri-delete-bin-line"></i>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="currentEmployees.length === 0">
              <td colspan="9" class="no-data">
                <div class="no-data-content">
                  <i class="ri-team-line"></i>
                  <p>No employees found</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile Card View -->
      <div class="mobile-view">
        <div
          v-for="employee in currentEmployees"
          :key="employee.id"
          class="card-item"
        >
          <div class="card-header">
            <div class="avatar-container">
              <img
                :src="getAvatarUrl(employee)"
                alt="Employee"
                class="avatar-img"
                @error="handleImageError"
              />
            </div>
            <div class="card-title">
              <h4>{{ employee.names }}</h4>
              <p>{{ employee.email }}</p>
            </div>
          </div>
          <div class="card-body">
            <div class="info-row">
              <span class="info-label">Phone:</span>
              <span class="info-value">{{
                formatPhoneNumber(employee.phoneNumber)
              }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Roles:</span>
              <div class="info-value roles-container">
                <span
                  v-for="role in employee.roles"
                  :key="role"
                  class="role-badge"
                  :class="getRoleClass(role)"
                >
                  <i :class="getRoleIcon(role)"></i>
                  {{ formatRoleName(role) }}
                </span>
              </div>
            </div>
            <div class="info-row">
              <span class="info-label">Joined:</span>
              <span class="info-value">{{
                formatDate(employee.createdAt)
              }}</span>
            </div>
          </div>
          <div class="card-footer">
            <button
              @click="showModal('edit', employee)"
              class="btn-icon btn-edit"
              title="Edit"
            >
              <i class="ri-pencil-line"></i> Edit
            </button>
            <button
              @click="showRoleModal(employee)"
              class="btn-icon btn-role"
              title="Manage Roles"
            >
              <i class="ri-shield-user-line"></i> Roles
            </button>
            <button
              @click="confirmDelete(employee.id)"
              class="btn-icon btn-delete"
              title="Delete"
            >
              <i class="ri-delete-bin-line"></i> Delete
            </button>
          </div>
        </div>
        <div v-if="currentEmployees.length === 0" class="no-data-mobile">
          <i class="ri-team-line"></i>
          <p>No employees found</p>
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

    <!-- Add/Edit Employee Modal -->
    <div
      id="employeeModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="employeeModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              {{ isEditing ? "Edit Employee" : "Add New Employee" }}
            </h5>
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
              <div class="avatar-upload-container">
                <div
                  class="avatar-preview"
                  @click="triggerImageInput"
                  :style="{
                    backgroundImage: `url(${
                      previewImage || getAvatarUrl(formData)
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
                  ref="imageInput"
                  id="employeeImage"
                  accept="image/*"
                  style="display: none"
                  @change="handleImageChange"
                />
              </div>

              <div class="form-grid">
                <div class="form-group">
                  <label for="names">Full Name</label>
                  <input
                    type="text"
                    id="names"
                    v-model="formData.names"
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
                    :disabled="isFormDisabled || isEditing"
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
                  <label for="contactCode">Contact Code</label>
                  <input
                    type="text"
                    id="contactCode"
                    v-model="formData.contactCode"
                    placeholder="Enter contact code"
                    :disabled="isFormDisabled"
                  />
                </div>

                <div class="form-group">
                  <label for="companyId">Company</label>
                  <select
                    id="companyId"
                    v-model="formData.companyId"
                    class="form-select"
                    :disabled="isFormDisabled"
                    required
                  >
                    <option value="" disabled>Select a company</option>
                    <option
                      v-for="company in companies"
                      :key="company.id"
                      :value="company.id"
                    >
                      {{ company.companyName }}
                    </option>
                  </select>
                </div>
                <div v-if="!isEditing" class="form-group">
                  <label>Roles</label>
                  <div
                    v-for="role in availableRoles"
                    :key="role.value"
                    class="role-item"
                  >
                    <div class="form-check">
                      <input
                        type="checkbox"
                        :id="`role-${role.value}`"
                        v-model="selectedRoles"
                        :value="role.value"
                        class="form-check-input"
                      />
                      <label
                        :for="`role-${role.value}`"
                        class="form-check-label"
                        :class="getRoleClass(role.value)"
                      >
                        {{ role.label }}
                      </label>
                    </div>
                  </div>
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

                <div v-if="isEditing" class="form-group full-width">
                  <label>Password Management</label>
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
                      to the employee.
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
              {{ isEditing ? "Update" : "Create" }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Role Management Modal -->
    <div
      id="roleModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="roleModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              Manage Roles for {{ selectedEmployee?.names || "Employee" }}
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <div class="role-list">
              <div
                v-for="role in availableRoles"
                :key="role.value"
                class="role-item"
              >
                <div class="form-check">
                  <input
                    type="checkbox"
                    :id="`role-${role.value}`"
                    v-model="selectedRoles"
                    :value="role.value"
                    class="form-check-input"
                  />
                  <label
                    :for="`role-${role.value}`"
                    class="form-check-label"
                    :class="getRoleClass(role.value)"
                  >
                    {{ role.label }}
                  </label>
                </div>
              </div>
            </div>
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
              type="button"
              class="btn btn-primary"
              @click="saveRoles"
              :disabled="isSavingRoles"
            >
              <span
                v-if="isSavingRoles"
                class="spinner-border spinner-border-sm"
              ></span>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { EmployeeService } from "@/services/Company/Employee";
import { CompanyService } from "@/services/Admin/Company";
import Swal from "sweetalert2";

export default {
  name: "EmployeeManagement",
  data() {
    return {
      employees: [],
      companies: [],
      formData: {
        names: "",
        email: "",
        phoneNumber: "",
        contactCode: "",
        address: "",
        employeeImage: null,
        roles: ["employee"],
        companyId: null,
      },
      searchQuery: "",
      isEditing: false,
      isFormDisabled: false,
      isSubmitting: false,
      isSavingRoles: false,
      previewImage: null,
      selectedEmployeeId: null,
      selectedEmployee: null,
      selectedRoles: [],
      availableRoles: [
        { value: "employee", label: "Employee" },
        { value: "manager", label: "Manager" },
        { value: "salesRepresentative", label: "Sales Representative" },
      ],
      pagination: {
        currentPage: 1,
        itemsPerPage: 10,
        totalItems: 0,
        totalPages: 1,
      },
    };
  },
  computed: {
    currentEmployees() {
      const start =
        (this.pagination.currentPage - 1) * this.pagination.itemsPerPage;
      const end = start + this.pagination.itemsPerPage;
      return this.filteredEmployees.slice(start, end);
    },
    filteredEmployees() {
      if (!this.searchQuery) return this.employees;

      const query = this.searchQuery.toLowerCase();
      return this.employees.filter(
        (employee) =>
          employee.names.toLowerCase().includes(query) ||
          employee.email.toLowerCase().includes(query) ||
          employee.phoneNumber.toLowerCase().includes(query) ||
          (employee.contactCode &&
            employee.contactCode.toLowerCase().includes(query)) ||
          (employee.address &&
            employee.address.toLowerCase().includes(query)) ||
          employee.roles.some((role) => role.toLowerCase().includes(query))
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
    async fetchCompanies() {
      try {
        const response = await CompanyService.fetchCompany();
        this.companies = response.data || [];
      } catch (error) {
        console.error("Error fetching companies:", error);
        this.showErrorToast(
          "Failed to load companies. Please try again later."
        );
      }
    },
    // Employee CRUD Operations
    async fetchEmployeesAdmin() {
      try {
        this.isFormDisabled = true;
        const response = await EmployeeService.fetchEmployeesAdmin(
          this.pagination.currentPage,
          this.pagination.itemsPerPage,
          this.searchQuery
        );

        this.employees = response.employees.map((employee) => ({
          ...employee,
          roles: Array.isArray(employee.roles)
            ? employee.roles
            : employee.roles.split(","),
        }));
        this.pagination = {
          currentPage: response.pagination?.currentPage || 1,
          itemsPerPage: response.pagination?.perPage || 10,
          totalItems: response.pagination?.total || 0,
          totalPages: response.pagination?.pages || 1,
        };
      } catch (error) {
        console.error("Error fetching employees:", error);
        this.showErrorToast(
          "Failed to load employees. Please try again later."
        );
      } finally {
        this.isFormDisabled = false;
      }
    },

    async handleSubmit() {
      if (!this.validateForm()) return;

      this.isSubmitting = true;

      try {
        const formData = new FormData();

        // Append all form data
        formData.append("names", this.formData.names);
        formData.append("email", this.formData.email);
        formData.append("phoneNumber", this.formData.phoneNumber);
        formData.append("contactCode", this.formData.contactCode || "");
        formData.append("address", this.formData.address || "");
        formData.append("companyId", this.formData.companyId);

        const roles = Array.isArray(this.formData.roles)
          ? [...new Set([...this.formData.roles, "employee"])]
          : ["employee"];
        roles.forEach((role) => {
          formData.append("roles[]", role);
        });

        if (this.formData.employeeImage instanceof File) {
          formData.append("employeeImage", this.formData.employeeImage);
        }
        //  else if (!this.isEditing && !this.formData.employeeImage) {
        // }

        if (this.isEditing) {
          if (!(this.formData.employeeImage instanceof File)) {
            formData.append("keepExistingImage", "true");
          }
          await EmployeeService.updateEmployee(
            this.selectedEmployeeId,
            formData
          );
          this.showSuccessToast("Employee updated successfully");
        } else {
          await EmployeeService.createEmployee(formData);
          this.showSuccessToast("Employee created successfully");
        }

        this.fetchEmployeesAdmin();
        this.hideModal("employeeModal");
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
          await EmployeeService.deleteEmployee(id);
          this.showSuccessToast("Employee deleted successfully");
          this.fetchEmployeesAdmin();
        } catch (error) {
          console.error("Error deleting employee:", error);
          this.showErrorToast(
            error.response?.data?.message ||
              "Failed to delete employee. Please try again."
          );
        }
      }
    },

    // Role Management
    async showRoleModal(employee) {
      this.selectedEmployee = employee;
      this.selectedRoles = [...employee.roles];

      this.$nextTick(() => {
        this.roleModal = new bootstrap.Modal(
          document.getElementById("roleModal")
        );
        this.roleModal.show();
      });
    },

    async saveRoles() {
      this.isSavingRoles = true;
      try {
        // Roles to remove = previously had but not in new selection
        const rolesToRemove = this.selectedEmployee.roles.filter(
          (role) => !this.selectedRoles.includes(role)
        );

        // Roles to add = in new selection but didn't have before
        const rolesToAdd = this.selectedRoles.filter(
          (role) => !this.selectedEmployee.roles.includes(role)
        );

        // Execute changes
        for (const role of rolesToRemove) {
          await EmployeeService.removeRole(this.selectedEmployee.id, role);
        }

        for (const role of rolesToAdd) {
          await EmployeeService.addRole(this.selectedEmployee.id, role);
        }

        this.showSuccessToast("Roles updated successfully");
        this.fetchEmployeesAdmin();
        this.hideModal("roleModal");
      } catch (error) {
        console.error("Error updating roles:", error);
        this.showErrorToast(
          error.response?.data?.message ||
            "Failed to update roles. Please try again."
        );
      } finally {
        this.isSavingRoles = false;
      }
    },

    // Password Management
    async confirmResetPassword() {
      const result = await Swal.fire({
        title: "Reset Password?",
        html: `
          <div class="text-start">
            <p>This will generate a new temporary password for:</p>
            <p><strong>${this.formData.names}</strong></p>
            <p>The new password will be emailed to <strong>${this.formData.email}</strong>.</p>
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

          const response = await EmployeeService.adminResetPassword(
            this.selectedEmployeeId
          );

          Swal.fire({
            title: "Password Reset Successful",
            html: `
              <div class="text-start">
                <p>Temporary password has been sent to:</p>
                <p><strong>${this.formData.email}</strong></p>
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
    showModal(action, employee = null) {
      this.resetForm();
      this.isEditing = action === "edit";

      if (this.isEditing && employee) {
        this.selectedEmployeeId = employee.id;
        this.formData = {
          names: employee.names,
          email: employee.email,
          phoneNumber: employee.phoneNumber,
          contactCode: employee.contactCode || "",
          address: employee.address || "",
          employeeImage: employee.employeeImage,
          roles: [...employee.roles],
          companyId: employee.companyId || null,
        };

        if (employee.employeeImage) {
          this.previewImage = this.getAvatarUrl(employee);
        }
      }

      this.$nextTick(() => {
        this.employeeModal = new bootstrap.Modal(
          document.getElementById("employeeModal")
        );
        this.employeeModal.show();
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
        names: "",
        email: "",
        phoneNumber: "",
        contactCode: "",
        address: "",
        employeeImage: null,
        roles: ["employee"],
        companyId: null,
      };
      this.previewImage = null;
      this.selectedEmployeeId = null;
      this.isEditing = false;
    },

    // Form Validation
    validateForm() {
      if (!this.formData.names.trim()) {
        this.showErrorToast("Please enter employee name");
        return false;
      }
      if (!this.formData.email.trim()) {
        this.showErrorToast("Please enter email address");
        return false;
      }
      if (!this.validateEmail(this.formData.email)) {
        this.showErrorToast("Please enter a valid email address");
        return false;
      }
      if (!this.formData.phoneNumber.trim()) {
        this.showErrorToast("Please enter phone number");
        return false;
      }
      if (!this.formData.companyId) {
        this.showErrorToast("Please select a company");
        return false;
      }
      if (!this.formData.roles || this.formData.roles.length === 0) {
        this.showErrorToast("Please select at least one role");
        return false;
      }
      return true;
    },

    validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    },

    // Image Handling
    handleImageChange(event) {
      const file = event.target.files[0];
      if (file) {
        if (!file.type.match("image.*")) {
          this.showErrorToast("Please select an image file");
          return;
        }

        if (file.size > 2 * 1024 * 1024) {
          this.showErrorToast("Image size should be less than 2MB");
          return;
        }

        this.formData.employeeImage = file;
        this.previewImage = URL.createObjectURL(file);
      } else if (this.isEditing && this.previewImage) {
        this.formData.employeeImage = null;
      } else {
        this.formData.employeeImage = null;
        this.previewImage = null;
      }
    },

    triggerImageInput() {
      this.$refs.imageInput.click();
    },

    handleImageError(event) {
      event.target.src = require("@/assets/images/users/user-dummy-img.jpg");
    },

    // UI Helpers
    getAvatarUrl(employee) {
      if (employee.employeeImage) {
        return `${import.meta.env.VITE_API_URL}/uploads/${
          employee.employeeImage
        }`;
      }
      return require("@/assets/images/users/user-dummy-img.jpg");
    },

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

    formatRoleName(role) {
      const roleMap = {
        admin: "Admin",
        manager: "Manager",
        sales: "Sales",
        employee: "Employee",
      };
      return roleMap[role] || role;
    },

    getRoleClass(role) {
      return {
        "role-admin": role === "admin",
        "role-manager": role === "manager",
        "role-sales": role === "sales",
        "role-employee": role === "employee",
      };
    },

    // Pagination
    changePage(page) {
      if (page >= 1 && page <= this.pagination.totalPages) {
        this.pagination.currentPage = page;
        this.fetchEmployeesAdmin();
      }
    },

    clearSearch() {
      this.searchQuery = "";
      this.pagination.currentPage = 1;
      this.fetchEmployeesAdmin();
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

    getRoleIcon(role) {
      const cleanRole = role.trim().toLowerCase();

      const icons = {
        admin: "ri-shield-star-line",
        manager: "ri-user-star-line",
        sales: "ri-store-2-line",
        salesrepresentative: "ri-store-2-line",
        employee: "ri-user-line",
      };

      return icons[cleanRole] || "ri-user-line";
    },

    getRoleClass(role) {
      const cleanRole = role.trim().toLowerCase();

      return {
        "role-badge-admin": cleanRole === "admin",
        "role-badge-manager": cleanRole === "manager",
        "role-badge-sales":
          cleanRole === "sales" || cleanRole === "salesrepresentative",
        "role-badge-employee": cleanRole === "employee",
      };
    },

    formatRoleName(role) {
      const cleanRole = role.trim().toLowerCase();

      const roleNames = {
        admin: "Admin",
        manager: "Manager",
        sales: "Sales",
        salesrepresentative: "Sales Rep",
        employee: "Employee",
      };

      return roleNames[cleanRole] || role;
    },
  },
  mounted() {
    this.fetchEmployeesAdmin();
    this.fetchCompanies();
  },
  watch: {
    searchQuery() {
      // Debounce search or implement immediate search
      this.pagination.currentPage = 1;
      this.fetchEmployeesAdmin();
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

.form-select {
  width: 100%;
  padding: 10px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.3s;
  background-color: white;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 1em;
}

.roles-checkbox-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background-color: #f8f9fa;
}

.role-checkbox-item {
  position: relative;
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  background: white;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  border: 1px solid #e0e0e0;
}

.role-checkbox-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.role-checkbox-item input[type="checkbox"] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.role-checkbox-item .form-check-label {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  cursor: pointer;
  font-weight: 500;
}

.role-checkbox-item .custom-checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.role-checkbox-item .custom-checkbox i {
  font-size: 14px;
  opacity: 0;
  transition: opacity 0.2s ease;
  color: white;
}

.role-checkbox-item[data-role="admin"]
  input[type="checkbox"]:checked
  + .form-check-label
  .custom-checkbox {
  background-color: #f46a6a;
  border-color: #f46a6a;
}

.role-checkbox-item[data-role="manager"]
  input[type="checkbox"]:checked
  + .form-check-label
  .custom-checkbox {
  background-color: #2dce89;
  border-color: #2dce89;
}

.role-checkbox-item[data-role="salesRepresentative"]
  input[type="checkbox"]:checked
  + .form-check-label
  .custom-checkbox {
  background-color: #fcb92c;
  border-color: #fcb92c;
}

.role-checkbox-item[data-role="employee"]
  input[type="checkbox"]:checked
  + .form-check-label
  .custom-checkbox {
  background-color: #6259ca;
  border-color: #6259ca;
}

/* Role icons */
.role-checkbox-item[data-role="admin"] .form-check-label::before {
  content: "\EB51";
  font-family: "remixicon";
  color: #f46a6a;
}

.role-checkbox-item[data-role="manager"] .form-check-label::before {
  content: "\F0D0";
  font-family: "remixicon";
  color: #2dce89;
}

.role-checkbox-item[data-role="salesRepresentative"] .form-check-label::before {
  content: "\F045";
  font-family: "remixicon";
  color: #fcb92c;
}

.role-checkbox-item[data-role="employee"] .form-check-label::before {
  content: "\F002";
  font-family: "remixicon";
  color: #6259ca;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .roles-checkbox-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .roles-checkbox-container {
    grid-template-columns: 1fr;
  }
}
.role-checkbox-item
  input[type="checkbox"]:checked
  + .form-check-label
  .custom-checkbox {
  background-color: #6259ca;
  border-color: #6259ca;
}

.role-checkbox-item
  input[type="checkbox"]:checked
  + .form-check-label
  .custom-checkbox
  i {
  opacity: 1;
}

.form-check {
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-check-input {
  width: 16px;
  height: 16px;
  margin: 0;
}

.form-check-label {
  font-size: 14px;
  color: #4a4a4a;
  cursor: pointer;
}
.form-select:focus {
  outline: none;
  border-color: #6259ca;
  box-shadow: 0 0 0 2px rgba(98, 89, 202, 0.1);
}

.form-select:disabled {
  background-color: #f8f9fa;
  opacity: 0.7;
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

/* Roles styling */
.roles-container {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.role-badge {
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

/* Role-specific colors */
.role-badge-admin {
  background-color: rgba(244, 106, 106, 0.1);
  color: #f46a6a;
  border: 1px solid rgba(244, 106, 106, 0.3);
}

.role-badge-manager {
  background-color: rgba(45, 206, 137, 0.1);
  color: #2dce89;
  border: 1px solid rgba(45, 206, 137, 0.3);
}

.role-badge-sales {
  background-color: rgba(252, 185, 44, 0.1);
  color: #fcb92c;
  border: 1px solid rgba(252, 185, 44, 0.3);
}

.role-badge-employee {
  background-color: rgba(98, 89, 202, 0.1);
  color: #6259ca;
  border: 1px solid rgba(98, 89, 202, 0.3);
}

/* Role icons */
.role-badge i {
  font-size: 14px;
}
@media (max-width: 768px) {
  .roles-container {
    gap: 4px;
  }

  .role-badge {
    padding: 3px 6px;
    font-size: 11px;
  }

  .role-badge i {
    font-size: 12px;
  }
}
</style>
