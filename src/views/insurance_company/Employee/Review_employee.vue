<template>
  <div class="page">
    <!-- Title and Subtitle -->
    <div class="mb-4" style="margin-top: 20px">
      <h1 style="font-size: 22px; margin-top: 20px">Employee Management</h1>
      <p style="margin-bottom: 20px">Manage Employee details</p>
    </div>
    <div class="table_body">
      <!-- Search and Add Employee Button -->
      <div class="d-flex justify-content-between mb-4" id="wrap-func-module">
        <div class="d-flex wrapped-children">
          <input
            v-model="searchName"
            type="text"
            class="form-control me-3"
            placeholder="Search by name,email ..."
            :disabled="isFormDisabled"
          />
        </div>

        <!-- Clear Search Button -->
        <button
          @click="clearSearch"
          class="btn btn-secondary ms-3 wrapped-children"
          v-if="searchName || searchDate"
        >
          Clear Search
        </button>

        <!-- Add New Employee Button -->
        <button
          @click="showModal('add')"
          class="btn btn-primary wrapped-children"
          :disabled="isFormDisabled"
        >
          <i class="ri-add-line"></i> Add New Employee
        </button>
      </div>

      <!-- Table -->
      <table class="table align-middle table-nowrap mt-10">
        <thead
          style="
            text-align: center;
            background-color: #e8e9e5;
            margin-top: 30px;
          "
        >
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Avatar</th>
            <th scope="col">Employee Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone Number</th>
            <th scope="col">Contract Code</th>
            <th scope="col">Addresses</th>
            <th scope="col">Joining Date</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="employee in currentEmployees"
            :key="employee.id"
            style="text-align: center"
          >
            <th scope="row">{{ employee.id }}</th>
            <td>
              <img
                :src="
                  employee.employeeImage
                    ? `${apiUrl}/uploads/${employee.employeeImage}`
                    : require('../../../assets/images/users/user-dummy-img.jpg')
                "
                alt="Employee Logo"
                style="
                  width: 60px;
                  height: 60px;
                  border-radius: 50%;
                  object-fit: cover;
                "
              />
            </td>
            <td>{{ employee.names }}</td>
            <td>{{ employee.email }}</td>
            <td>{{ employee.phoneNumber }}</td>
            <td>{{ employee.contactCode }}</td>
            <td>{{ employee.address }}</td>
            <td>
              {{
                new Date(employee.createdAt)
                  .toLocaleDateString("en-GB")
                  .replace(/\//g, "-")
              }}
            </td>
            <td style="display: flex">
              <div
                class="hstack gap-3 fs-15"
                style="text-align: center; margin: auto"
              >
                <a
                  href="javascript:void(0);"
                  @click="showModal('update', employee)"
                  class="link-primary"
                  title="Update Employee"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75a9ee31;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-pencil-line"></i>
                </a>
                <a
                  href="javascript:void(0);"
                  @click="confirmDelete(employee.id)"
                  class="link-danger"
                  title="Delete Employee"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #c06d7852;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-delete-bin-5-line"></i>
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- new documented table -->

      <div class="documented_table">
        <div
          class="rowz"
          v-for="employee in currentEmployees"
          :key="employee.id"
        >
          <h4>
            Id : <span>{{ employee.id }}</span>
          </h4>
          <h4>
            avatar :
            <span>
              <img
                :src="
                  employee.employeeImage
                    ? `${apiUrl}/uploads/${employee.employeeImage}`
                    : require('../../../assets/images/users/user-dummy-img.jpg')
                "
                alt="Employee Logo"
                style="
                  width: 60px;
                  height: 60px;
                  border-radius: 50%;
                  object-fit: cover;
                "
            /></span>
          </h4>
          <h4>
            Employee Name : <span>{{ employee.names }}</span>
          </h4>
          <h4>
            Email : <span>{{ employee.email }}</span>
          </h4>
          <h4>
            Phone Number : <span>{{ employee.phoneNumber }}</span>
          </h4>
          <h4>
            Contract Code : <span>{{ employee.contactCode }}</span>
          </h4>
          <h4>
            Addresses : <span>{{ employee.address }}</span>
          </h4>
          <h4>
            Joining Date :
            <span>{{
              new Date(employee.createdAt)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")
            }}</span>
          </h4>
          <h4 style="display: flex">
            Action :
            <div
              class="hstack gap-3 fs-15"
              style="text-align: center; margin: auto"
            >
              <a
                href="javascript:void(0);"
                @click="showModal('update', employee)"
                class="link-primary"
                title="Update Employee"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #75a9ee31;
                  padding-top: 5px;
                "
              >
                <i class="ri-pencil-line"></i>
              </a>

              <a
                href="javascript:void(0);"
                @click="confirmDelete(employee.id)"
                class="link-danger"
                title="Delete Employee"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #c06d7852;
                  padding-top: 5px;
                "
              >
                <i class="ri-delete-bin-5-line"></i>
              </a>
            </div>
          </h4>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <span
          >Showing {{ page * itemsPerPage + 1 }} -
          {{ Math.min((page + 1) * itemsPerPage, filteredEmployees.length) }}
          of {{ filteredEmployees.length }} results</span
        >

        <div id="pagination-container">
          <button
            @click="changePage(page - 1)"
            :disabled="page === 0 || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Previous
          </button>
          <button
            style="width: 30px"
            v-for="(buttonPage, index) in pageButtons"
            :key="index"
            :class="['btn btn-sm', { 'btn-primary': page === index }]"
            @click="changePage(index)"
            :disabled="isFormDisabled"
          >
            {{ index + 1 }}
          </button>
          <button
            @click="changePage(page + 1)"
            :disabled="page === maxPage || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Next
          </button>
        </div>
      </div>

      <!-- Employee Modal -->
      <div
        id="accessorModal"
        class="modal fade"
        tabindex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">
                {{ isUpdating ? "Update Employee" : "Add Employee" }}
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
                <!-- Logo Section -->
                <div class="mb-3 text-center">
                  <div class="avatar-wrapper">
                    <img
                      :src="
                        previewImage
                          ? previewImage
                          : formData.employeeImage
                          ? `${apiUrl}/uploads/${formData.employeeImage}`
                          : require('../../../assets/images/users/user-dummy-img.jpg')
                      "
                      alt="Employee Logo"
                      class="rounded-circle"
                      style="
                        width: 100px;
                        height: 100px;
                        object-fit: cover;
                        cursor: pointer;
                      "
                      @click="triggerLogoInput"
                    />
                    <input
                      type="file"
                      ref="logoInput"
                      id="employeeImage"
                      style="display: none"
                      @change="handleFileChange"
                    />
                  </div>
                </div>

                <!-- Employee Details -->
                <div class="d-flex justify-content-between">
                  <div
                    class="left-section"
                    style="flex: 1; padding-right: 10px"
                  >
                    <!-- Employee Name -->
                    <div class="mb-3">
                      <label for="names" class="form-label"
                        >Employee Name</label
                      >
                      <input
                        type="text"
                        id="names"
                        class="form-control"
                        v-model="formData.names"
                        placeholder="Enter Employee name"
                        :disabled="isFormDisabled"
                      />
                    </div>

                    <!-- Email -->
                    <div class="mb-3">
                      <label for="email" class="form-label">Email</label>
                      <input
                        type="email"
                        id="email"
                        class="form-control"
                        v-model="formData.email"
                        placeholder="Enter email"
                        :disabled="isFormDisabled"
                      />
                    </div>

                    <!-- Contact Code -->
                    <div class="mb-3">
                      <label for="contactCode" class="form-label"
                        >Contract Code</label
                      >
                      <input
                        type="text"
                        id="contactCode"
                        class="form-control"
                        v-model="formData.contactCode"
                        placeholder="Enter Contact Code"
                        :disabled="isFormDisabled"
                      />
                    </div>
                  </div>

                  <div
                    class="right-section"
                    style="flex: 1; padding-left: 10px"
                  >
                    <!-- Password (only shown when adding new employee) -->
                    <!-- <div class="mb-3" v-if="!isUpdating">
                      <label for="password" class="form-label">Password</label>
                      <input
                        type="password"
                        id="password"
                        class="form-control"
                        v-model="formData.password"
                        placeholder="Enter password"
                        :disabled="isFormDisabled"
                      />
                    </div> -->

                    <!-- Phone Number -->
                    <div class="mb-3">
                      <label for="phoneNumber" class="form-label"
                        >Phone Number</label
                      >
                      <input
                        type="tel"
                        id="phoneNumber"
                        class="form-control"
                        v-model="formData.phoneNumber"
                        placeholder="Enter phone number"
                        :disabled="isFormDisabled"
                      />
                    </div>

                    <!-- Address -->
                    <div class="mb-3">
                      <label for="address" class="form-label">Address</label>
                      <input
                        type="text"
                        id="address"
                        class="form-control"
                        v-model="formData.address"
                        placeholder="Enter Address"
                        :disabled="isFormDisabled"
                      />
                    </div>

                    <!-- Password Reset Button (only shown in edit mode) -->
                    <div class="mb-3" v-if="isUpdating">
                      <label class="form-label">Password Reset</label>
                      <button
                        @click="confirmResetPassword"
                        type="button"
                        class="btn btn-warning"
                      >
                        Reset Password
                      </button>
                      <small class="text-muted d-block mt-1"
                        >This will generate a new default password</small
                      >
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                @click="handleSubmit"
                type="button"
                class="btn btn-primary"
              >
                {{ isUpdating ? "Update Employee" : "Add New Employee" }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { EmployeeService } from "../../../services/Company/Employee";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      employees: [],
      formData: {
        names: "",
        email: "",
        phoneNumber: "",
        password: "",
        contactCode: "",
        address: "",
        employeeImage: null,
      },
      isUpdating: false,
      isFormDisabled: false,
      searchName: "",
      searchDate: "",
      page: 0,
      itemsPerPage: 10,
      pageButtons: [],
      previewImage: null,
      selectedEmployeeId: null,
    };
  },
  computed: {
    apiUrl() {
      return import.meta.env.VITE_API_URL;
    },
    filteredEmployees() {
      const searchTerm = this.searchName.toLowerCase();
      return this.employees
        .filter(
          (employee) =>
            employee.names.toLowerCase().includes(searchTerm) ||
            employee.email.toLowerCase().includes(searchTerm) ||
            (employee.phoneNumber &&
              employee.phoneNumber.toLowerCase().includes(searchTerm)) ||
            (employee.contactCode &&
              employee.contactCode.toLowerCase().includes(searchTerm)) ||
            (employee.address &&
              employee.address.toLowerCase().includes(searchTerm))
        )
        .filter((employee) => {
          if (!this.searchDate) return true;
          return (
            new Date(employee.createdAt).toLocaleDateString() ===
            new Date(this.searchDate).toLocaleDateString()
          );
        });
    },
    currentEmployees() {
      const startIndex = this.page * this.itemsPerPage;
      return this.filteredEmployees.slice(
        startIndex,
        startIndex + this.itemsPerPage
      );
    },
    maxPage() {
      return Math.ceil(this.filteredEmployees.length / this.itemsPerPage) - 1;
    },
  },
  methods: {
    async fetchEmployees() {
      try {
        const response = await EmployeeService.fetchEmployees();
        if (response && response.employees) {
          this.employees = response.employees;
        } else {
          this.employees = [];
        }
        this.setPagination();
      } catch (error) {
        console.error("Error fetching employees:", error);
        Swal.fire("Error", "Failed to fetch employees", "error");
        this.employees = [];
      }
    },

    setPagination() {
      const totalPages = Math.ceil(
        this.filteredEmployees.length / this.itemsPerPage
      );
      this.pageButtons = Array.from(
        { length: totalPages },
        (_, index) => index
      );
    },

    changePage(page) {
      if (page >= 0 && page <= this.maxPage) {
        this.page = page;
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
        this.formData.employeeImage = file;
        this.previewImage = URL.createObjectURL(file);
      } else {
        this.formData.employeeImage = null;
        this.previewImage = null;
      }
    },

    showModal(action, employee = null) {
      this.resetForm();

      if (action === "update" && employee) {
        this.selectedEmployeeId = employee.id;
        this.isUpdating = true;
        this.formData = {
          names: employee.names,
          email: employee.email,
          phoneNumber: employee.phoneNumber,
          contactCode: employee.contactCode,
          address: employee.address,
          employeeImage: employee.employeeImage,
        };
        this.previewImage = employee.employeeImage
          ? `${this.apiUrl}/uploads/${employee.employeeImage}`
          : null;
      } else {
        this.isUpdating = false;
      }

      const modal = new bootstrap.Modal(
        document.getElementById("accessorModal"),
        {
          backdrop: "static",
        }
      );
      modal.show();
    },

    resetForm() {
      this.formData = {
        names: "",
        email: "",
        phoneNumber: "",
        password: "",
        contactCode: "",
        address: "",
        employeeImage: null,
      };
      this.previewImage = null;
      this.selectedEmployeeId = null;
    },

    async handleSubmit() {
      try {
        const formData = new FormData();

        // Append all form data
        Object.keys(this.formData).forEach((key) => {
          if (this.formData[key] !== null && this.formData[key] !== undefined) {
            formData.append(key, this.formData[key]);
          }
        });

        if (this.isUpdating) {
          await EmployeeService.updateEmployee(
            this.selectedEmployeeId,
            formData
          );
          Swal.fire("Success", "Employee updated successfully", "success");
        } else {
          await EmployeeService.createEmployee(formData);
          Swal.fire("Success", "Employee created successfully", "success");
        }

        this.fetchEmployees();
        const modal = bootstrap.Modal.getInstance(
          document.getElementById("accessorModal")
        );
        modal.hide();
      } catch (error) {
        console.error("Error submitting form:", error);
        Swal.fire("Error", error.message || "Failed to save employee", "error");
      }
    },

    confirmDelete(employeeId) {
      Swal.fire({
        title: "Are you sure?",
        text: "This action cannot be undone!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            await EmployeeService.deleteEmployee(employeeId);
            Swal.fire(
              "Deleted!",
              "Employee has been deleted successfully",
              "success"
            );
            this.fetchEmployees();
          } catch (error) {
            Swal.fire("Error", "Failed to delete employee", "error");
          }
        }
      });
    },

    triggerLogoInput() {
      this.$refs.logoInput.click();
    },

    async confirmResetPassword() {
      const result = await Swal.fire({
        title: "Reset Password?",
        text: "This will generate a new default password.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, reset it!",
        cancelButtonText: "Cancel",
        customClass: {
          confirmButton: "btn btn-warning me-2",
          cancelButton: "btn btn-secondary",
        },
        buttonsStyling: false,
      });

      if (result.isConfirmed) {
        const loadingSwal = Swal.fire({
          title: "Processing...",
          text: "Resetting password, please wait",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        try {
          const response = await EmployeeService.adminResetPassword(
            this.selectedEmployeeId
          );

          await loadingSwal.close();

          // Create a temporary element for copying
          const tempInput = document.createElement("input");
          tempInput.style.position = "absolute";
          tempInput.style.left = "-9999px";
          tempInput.value = response.temporaryPassword;
          document.body.appendChild(tempInput);

          await Swal.fire({
            title: "Password Reset Complete",
            html: `
          <div class="text-start">
            <p>New temporary password for Employee:</p>
            <div class="input-group mb-3">
              <input 
                type="text" 
                id="tempPassword" 
                class="form-control" 
                value="${response.temporaryPassword}" 
                readonly
              >
              <button class="btn btn-outline-secondary" type="button" id="copyBtn">
                <i class="ri-file-copy-line"></i> Copy
              </button>
            </div>
            <small class="text-muted">
              This password has been emailed to the employee.
            </small>
          </div>
        `,
            icon: "success",
            showConfirmButton: true,
            confirmButtonText: "Close",
            didOpen: () => {
              const copyBtn = document.getElementById("copyBtn");
              const tempPassword = document.getElementById("tempPassword");

              copyBtn.addEventListener("click", async () => {
                try {
                  tempInput.select();
                  document.execCommand("copy");

                  // Visual feedback
                  const originalHtml = copyBtn.innerHTML;
                  copyBtn.innerHTML = '<i class="ri-check-line"></i> Copied!';
                  copyBtn.classList.add("btn-success");
                  copyBtn.classList.remove("btn-outline-secondary");

                  setTimeout(() => {
                    copyBtn.innerHTML = originalHtml;
                    copyBtn.classList.remove("btn-success");
                    copyBtn.classList.add("btn-outline-secondary");
                  }, 2000);
                } catch (err) {
                  console.error("Failed to copy: ", err);
                }
              });
            },
            willClose: () => {
              document.body.removeChild(tempInput);
            },
          });
        } catch (error) {
          await loadingSwal.close();
          Swal.fire({
            title: "Error",
            text: error.message || "Password reset failed",
            icon: "error",
          });
        }
      }
    },
  },
  mounted() {
    this.fetchEmployees();
  },
};
</script>

<style scoped>
.page {
  padding: 20px;
  width: 100%;
}
#pagination-container button {
  margin-right: 10px;
}

.pagination .btn-primary {
  background-color: #6259ca;
  border-color: #007bff;
}

.table tbody tr:nth-child(odd) {
  background-color: #f3f6f6;
}

.table_body {
  /* border:2px solid red; */
  padding: 30px;
  padding-top: 50px;
  border-radius: 10px;
  background-color: #ffffff;
}
/* Add custom styles here */
.avatar-wrapper {
  position: relative;
  display: inline-block;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #ddd;
  margin-bottom: 10px;
}
.avatar-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.documented_table {
  display: none;
}
#modal {
  margin-right: 120px;
}

@media (max-width: 1561px) {
  .table_body {
    width: 100%;
  }
}

@media (max-width: 1361px) {
  table {
    display: none;
  }
  .documented_table {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    flex-direction: column;
    gap: 10px;
  }

  .rowz {
    padding: 10px;
    border: 1px solid #e2e2e2;
    border-radius: 10px;
    width: 75%;
    font-size: clamp(10px, 17px, 2rem);
    background-color: rgb(255, 255, 255);
    text-align: left;
  }
  .rowz h4 {
    width: 100%;

    font-size: clamp(14px, 17px, 23px);
  }

  .rowz h4 span {
    font-size: clamp(13px, 16px, 18px);
    color: rgb(126, 126, 126);
  }
}

@media (max-width: 1027px) {
  #modal {
    margin: auto;
  }
  .rowz {
    width: 100%;
  }
  .documented_table {
    align-items: flex-start;
    width: 100%;
  }
  .wrapped-children {
    flex: 1 1 300px;
  }
  #wrap-func-module {
    gap: 10px;
  }
}

#wrap-func-module {
  display: flex;

  flex-wrap: wrap;
}
</style>
