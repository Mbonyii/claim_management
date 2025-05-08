<template>
  <div class="page">
    <!-- Title and Subtitle -->
    <div class="mb-4" style="margin-top: 20px">
      <h1 style="font-size: 22px; margin-top: 20px">Claim Management</h1>
      <p style="margin-bottom: 20px">Manage Claim details</p>
    </div>
    <div class="table_body">
      <!-- Search and Add Quotation Button -->
      <div
        class="d-flex justify-content-between mb-4"
        id="wrap-func-module"
        style=""
      >
        <div class="d-flex wrapped-children">
          <input
            v-model="searchName"
            type="text"
            class="form-control me-3"
            placeholder="Search by customer..."
            :disabled="isFormDisabled"
          />
          <input
            v-model="searchDate"
            type="date"
            class="form-control"
            placeholder="Search by date"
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

        <!-- Add New Quotation Button -->
        <button
          @click="showModal('add')"
          class="btn btn-primary wrapped-children"
          :disabled="isFormDisabled"
        >
          <i class="ri-add-line"></i> Add New Quotation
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
            <th scope="col">Claim number</th>
            <th scope="col">Car Plate Nmber</th>

            <th scope="col">Client Name</th>
            <th scope="col">Loss Accessor</th>
            <th scope="col">Quotation Amount</th>

            <th scope="col">Due Date</th>
            <th scope="col">DeadLine Date</th>
            <th scope="col">Status</th>

            <th scope="col" colspan="3">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="quotation in currentQuotations"
            :key="quotation.id"
            style="text-align: center"
          >
            <th scope="row">{{ quotation.id }}</th>
            <td>{{ quotation.claimNumber }}</td>
            <td>{{ quotation.vehiclePlate }}</td>
            <td>{{ quotation.customerName }}</td>
            <td>{{ quotation.lossAccessorName }}</td>
            <td>{{ quotation.quotationValue || currency }}</td>

            <td>
              {{
                new Date(quotation.createdAt)
                  .toLocaleDateString("en-GB")
                  .replace(/\//g, "-")
              }}
            </td>
            <td>
              {{
                new Date(quotation.deadlineDate)
                  .toLocaleDateString("en-GB")
                  .replace(/\//g, "-")
              }}
            </td>
            <td>{{ quotation.complite_status || "Unknown" }}</td>

            <td>
              <router-link
                :to="{
                  name: 'review-quotation_detail',
                  params: { id: hashId(quotation.id) },
                }"
                class="view-more-button"
                title="View More"
              >
                <i class="ri-eye-line"></i>
              </router-link>
            </td>
            <td>
              <router-link
                v-if="
                  quotation.complite_status === 'SUBMITTED' ||
                  quotation.complite_status === 'COMPLETED'
                "
                :to="{
                  name: 'review-Company-report',
                  params: { id: hashId(quotation.id) },
                }"
                class="view-report-button"
                title="View More"
              >
                <i class="ri-file-text-line"></i>
              </router-link>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- new documented table -->

      <div class="documented_table">
        <div
          class="rowz"
          v-for="quotation in currentQuotations"
          :key="quotation.id"
        >
          <h4>
            Id : <span>{{ quotation.id }}</span>
          </h4>
          <h4>
            Claim number : <span> {{ quotation.claimNumber }}</span>
          </h4>
          <h4>
            Car Plate Nmber : <span>{{ quotation.vehiclePlate }}</span>
          </h4>
          <h4>
            Client Name : <span>{{ quotation.customerName }}</span>
          </h4>
          <h4>
            Loss Accessor : <span>{{ quotation.lossAccessorName }}</span>
          </h4>
          <h4>
            Quotation Amount :
            <span>{{ quotation.quotationValue || currency }}</span>
          </h4>
          <h4>
            Due Date :
            <span>{{
              new Date(quotation.createdAt)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")
            }}</span>
          </h4>
          <h4>
            DeadLine Date :
            <span>{{
              new Date(quotation.deadlineDate)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")
            }}</span>
          </h4>

          <h4 style="display: flex">
            Status : {{ quotation.complite_status || "UnKnown" }}
            <div
              class="hstack gap-3 fs-15"
              style="text-align: center; margin: auto"
            >
              <router-link
                :to="{
                  name: 'review-quotation_detail',
                  params: { id: hashId(quotation.id) },
                }"
                class="view-more-button"
                title="View More"
              >
                <i class="ri-eye-line"></i>
              </router-link>

              <router-link
                v-if="
                  quotation.complite_status === 'SUBMITTED' ||
                  quotation.complite_status === 'COMPLETED'
                "
                :to="{
                  name: 'review-Company-report',
                  params: { id: hashId(quotation.id) },
                }"
                class="view-report-button"
                title="View More"
              >
                <i class="ri-file-text-line"></i>
              </router-link>
            </div>
          </h4>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <div>
          <span
            >Showing {{ page * itemsPerPage + 1 }} -
            {{ Math.min((page + 1) * itemsPerPage, filteredQuotations.length) }}
            of {{ filteredQuotations.length }} results</span
          >
        </div>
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
    </div>

    <div
      id="quotationModal"
      class="modal fade"
      tabindex="-1"
      role="dialog"
      aria-hidden="true"
      style="margin-left: 80px"
    >
      <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              {{ isUpdating ? "Update Quotation" : "Add Quotation" }}
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="handleSubmit">
              <div class="d-flex">
                <!-- Left Side -->
                <div class="flex-1 pr-4" style="width: 560px; margin: 10px">
                  <!-- Claim Number -->
                  <div class="mb-3">
                    <label for="claimNumber" class="form-label"
                      >Claim Number</label
                    >
                    <input
                      type="text"
                      id="claimNumber"
                      class="form-control"
                      v-model="formData.claimNumber"
                      placeholder="Enter claim number"
                      :disabled="isFormDisabled"
                      required
                    />
                    <span v-if="errors.claimNumber" class="text-danger">{{
                      errors.claimNumber
                    }}</span>
                  </div>

                  <!-- Customer Name -->
                  <div class="mb-3">
                    <label for="customerName" class="form-label"
                      >Customer Name</label
                    >
                    <input
                      type="text"
                      id="customerName"
                      class="form-control"
                      v-model="formData.customerName"
                      placeholder="Enter customer name"
                      :disabled="isFormDisabled"
                      required
                    />
                    <span v-if="errors.customerName" class="text-danger">{{
                      errors.customerName
                    }}</span>
                  </div>

                  <!-- Phone Number -->
                  <div class="mb-3">
                    <label for="phoneNumber" class="form-label"
                      >Phone Number</label
                    >
                    <input
                      type="text"
                      id="phoneNumber"
                      class="form-control"
                      v-model="formData.phoneNumber"
                      placeholder="Enter phone number"
                      :disabled="isFormDisabled"
                      @input="validatePhoneNumber"
                    />
                    <span v-if="errors.phoneNumber" class="text-danger">{{
                      errors.phoneNumber
                    }}</span>
                  </div>

                  <!-- Loss Accessor -->
                  <div class="mb-3">
                    <label for="lossAccessor" class="form-label"
                      >Loss Accessor</label
                    >

                    <div class="switchz">
                      <select
                        id="lossAccessor"
                        class="form-control"
                        v-model="formData.lossAccessorIdWithOutJob"
                        :disabled="isFormDisabled || !enableLossaccessor"
                        placeholder="Select a loss accessor"
                      >
                        <option selected disabled value="">
                          choose the one without job
                        </option>
                        <option
                          v-for="accessor in lossAccessors"
                          :key="accessor.id"
                          :value="accessor.id"
                        >
                          {{ accessor.lossAccessorName }}
                        </option>
                      </select>
                      <button
                        type="button"
                        @click="handleAllowanceOfLossAccessor"
                      >
                        Roast
                      </button>

                      <select
                        id="lossAccessor"
                        class="form-control"
                        v-model="formData.lossAccessorIdWithJob"
                        :disabled="isFormDisabled || enableLossaccessor"
                        placeholder="Select a loss accessor"
                      >
                        <option disabled value="">
                          choose the one with out job
                        </option>
                        <option
                          v-for="accessor in lossAccessors"
                          :key="accessor.id"
                          :value="accessor.id"
                        >
                          {{ accessor.lossAccessorName }}
                        </option>
                      </select>
                    </div>
                  </div>
                  <!-- Vehicle Plate -->
                  <div class="mb-3">
                    <label for="vehiclePlate" class="form-label"
                      >Vehicle Plate</label
                    >
                    <input
                      type="text"
                      id="vehiclePlate"
                      class="form-control"
                      v-model="formData.vehiclePlate"
                      placeholder="Enter vehicle plate"
                      :disabled="isFormDisabled"
                      @input="validateVehiclePlate"
                    />
                    <span v-if="errors.vehiclePlate" class="text-danger">{{
                      errors.vehiclePlate
                    }}</span>
                  </div>

                  <!-- Quotation Description -->
                  <div class="mb-3">
                    <label for="quotationDescription" class="form-label"
                      >insurance cover type
                    </label>

                    <select
                      type="text"
                      id="typeofcover"
                      class="form-control"
                      v-model="formData.typeofcover"
                      placeholder="Enter Type of cover"
                      :disabled="isFormDisabled"
                    >
                      <option value="" disabled>
                        select insurance cover type
                      </option>
                      <option value="comprehensive insurance">
                        Comprehensive insurance
                      </option>
                      <option value="third party insurance">
                        Third party insurance
                      </option>
                    </select>
                  </div>

                  <!-- Insurance Starting Date -->
                  <div class="mb-3">
                    <label for="startingdate" class="form-label"
                      >Insurance starting date</label
                    >
                    <input
                      type="date"
                      id="startingdate"
                      class="form-control"
                      v-model="formData.startingdate"
                      :disabled="isFormDisabled"
                      @change="validateStartingDate"
                    />
                    <span v-if="errors.startingdate" class="text-danger">{{
                      errors.startingdate
                    }}</span>
                  </div>
                </div>

                <!-- Right Side -->
                <div class="flex-1 pl-4" style="width: 560px; margin: 10px">
                  <!-- Inspection Address -->
                  <div class="mb-3">
                    <label for="inspectionAddress" class="form-label"
                      >Inspection Address</label
                    >
                    <input
                      type="text"
                      id="inspectionAddress"
                      class="form-control"
                      v-model="formData.inspectionAddress"
                      placeholder="Enter inspection address"
                      :disabled="isFormDisabled"
                      required
                    />
                    <span v-if="errors.inspectionAddress" class="text-danger">{{
                      errors.inspectionAddress
                    }}</span>
                  </div>

                  <!-- Quotation File -->
                  <div class="mb-3">
                    <label for="quotationFile" class="form-label"
                      >Quotation File (PDF)</label
                    >
                    <input
                      type="file"
                      id="quotationFile"
                      class="form-control"
                      @change="handleQuotationFileChange"
                      accept=".pdf"
                      :disabled="isFormDisabled"
                      required
                    />
                    <span v-if="errors.quotationFile" class="text-danger">{{
                      errors.quotationFile
                    }}</span>
                  </div>

                  <!-- Quotation Value -->
                  <div class="mb-3">
                    <label for="quotationValue" class="form-label"
                      >Quotation Value</label
                    >
                    <input
                      type="text"
                      id="quotationValue"
                      class="form-control"
                      v-model="formData.quotationValue"
                      placeholder="Enter quotation value"
                      :disabled="isFormDisabled"
                      @input="formatMoney('quotationValue')"
                    />
                    <span v-if="errors.quotationValue" class="text-danger">{{
                      errors.quotationValue
                    }}</span>
                  </div>

                  <!-- Supporting Documents -->
                  <div class="mb-3">
                    <label for="supportingDocuments" class="form-label"
                      >Supporting Documents (PDFs only)</label
                    >
                    <input
                      type="file"
                      id="supportingDocuments"
                      class="form-control"
                      multiple
                      @change="handleSupportingDocumentsChange"
                      accept=".pdf"
                      :disabled="isFormDisabled"
                    />
                    <span
                      v-if="errors.supportingDocuments"
                      class="text-danger"
                      >{{ errors.supportingDocuments }}</span
                    >
                  </div>

                  <!-- Deadline Date -->
                  <div class="mb-3">
                    <label for="deadlineDate" class="form-label"
                      >Loss Accessor Submission Deadline Date</label
                    >
                    <input
                      type="date"
                      :min="todayDate"
                      id="deadlineDate"
                      class="form-control"
                      v-model="formData.deadlineDate"
                      :disabled="isFormDisabled"
                      @change="validateDeadlineDate"
                    />
                    <span v-if="errors.deadlineDate" class="text-danger">{{
                      errors.deadlineDate
                    }}</span>
                  </div>

                  <!-- Insurance Expire Date -->
                  <div class="mb-3">
                    <label for="expiredate" class="form-label"
                      >Insurance expire date</label
                    >
                    <input
                      type="date"
                      id="expiredate"
                      class="form-control"
                      v-model="formData.expiredate"
                      :disabled="isFormDisabled"
                      @change="validateExpireDate"
                    />
                    <span v-if="errors.expiredate" class="text-danger">{{
                      errors.expiredate
                    }}</span>
                  </div>

                  <!-- Insured Value (Conditional Rendering) -->
                  <div
                    class="mb-3"
                    v-if="formData.typeofcover === 'comprehensive insurance'"
                  >
                    <label for="insuredvalue" class="form-label"
                      >Insured value</label
                    >
                    <input
                      type="text"
                      id="insuredvalue"
                      class="form-control"
                      v-model="formData.insuredvalue"
                      placeholder="Enter Insured value"
                      :disabled="isFormDisabled"
                      @input="formatMoney('insuredvalue')"
                    />
                    <span v-if="errors.insuredvalue" class="text-danger">{{
                      errors.insuredvalue
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- Submit Button -->
              <!-- Submit Button -->
              <button
                type="submit"
                class="btn btn-primary"
                :disabled="!isFormValid || isFormDisabled"
              >
                Save Quotation
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { QuotationService } from "../../../services/Company/quotation";
import Swal from "sweetalert2";
import { LossAccessorService } from "../../../services/Company/Loss_accessor";
import moment from "moment";

export default {
  data() {
    return {
      quotations: [],
      enableLossaccessor: true,
      formData: {
        claimNumber: "",
        customerName: "",
        phoneNumber: "",
        emailAddress: "",
        vehiclePlate: "",
        insuredvalue: "",
        deadlineDate: "",
        startingdate: "",
        expiredate: "",
        inspectionAddress: "",
        quotationValue: null,
        typeofcover: "",
        quotationFile: null,
        supportingDocuments: [],
        lossAccessorIdWithJob: null,
        lossAccessorIdWithOutJob: null,
        lossAccessorId: null,
        notes: "",
      },
      errors: {
        claimNumber: "",
        customerName: "",
        phoneNumber: "",
        vehiclePlate: "",
        insuredvalue: "",
        startingdate: "",
        inspectionAddress: "",
        quotationFile: "",
        quotationValue: "",
        supportingDocuments: "",
        deadlineDate: "",
        expiredate: "",
      },
      lossAccessors: [],
      isFormDisabled: false,
      searchName: "",
      searchDate: "",
      page: 0,
      itemsPerPage: 5,
      pageButtons: [],
    };
  },
  computed: {
    todayDate() {
      return new Date().toISOString().split("T")[0];
    },
    filteredQuotations() {
      const searchTerm = this.searchName.toLowerCase();
      return this.quotations.filter(
        (q) =>
          q.claimNumber.toLowerCase().includes(searchTerm) ||
          q.customerName.toLowerCase().includes(searchTerm) ||
          q.phoneNumber.toLowerCase().includes(searchTerm) ||
          q.vehiclePlate.toLowerCase().includes(searchTerm) ||
          q.insuredvalue.toLowerCase().includes(searchTerm)
      );
    },
    currentQuotations() {
      const startIndex = this.page * this.itemsPerPage;
      return this.filteredQuotations.slice(
        startIndex,
        startIndex + this.itemsPerPage
      );
    },
    maxPage() {
      return Math.ceil(this.filteredQuotations.length / this.itemsPerPage) - 1;
    },
    isFormValid() {
      // Check required fields are filled
      const requiredFields = [
        this.formData.claimNumber,
        this.formData.customerName,
        this.formData.inspectionAddress,
        this.formData.quotationValue,
        this.formData.typeofcover,
        this.formData.quotationFile,
        this.formData.lossAccessorIdWithJob ||
          this.formData.lossAccessorIdWithOutJob,
      ];

      if (requiredFields.some((field) => !field)) return false;

      // Check for validation errors
      const hasErrors = Object.values(this.errors).some(
        (error) => error !== ""
      );
      if (hasErrors) return false;

      // Additional validation for comprehensive insurance
      if (
        this.formData.typeofcover === "comprehensive insurance" &&
        !this.formData.insuredvalue
      ) {
        return false;
      }

      // Validate dates
      const today = new Date();
      const startingDate = new Date(this.formData.startingdate);
      const deadlineDate = new Date(this.formData.deadlineDate);
      const expireDate = new Date(this.formData.expiredate);

      if (startingDate >= today) return false;
      if (deadlineDate <= today) return false;
      if (expireDate <= today) return false;

      return true;
    },
  },
  methods: {
    hashId(id) {
      return btoa(id);
    },
    async handleAllowanceOfLossAccessor() {
      this.enableLossaccessor = !this.enableLossaccessor;
      try {
        if (!this.enableLossaccessor) {
          const result = await this.fetchLossAccessorWithOutJob();
          this.formData.lossAccessorIdWithOutJob = null;
        } else {
          const result = await this.fetchLossAccessorsWithJob();
          this.formData.lossAccessorIdWithJob = null;
        }
      } catch (error) {
        console.error("Error in handleAllowanceOfLossAccessor:", error);
      }
    },
    async fetchQuotations(status = null) {
      try {
        const response = await QuotationService.fetchQuotations();
        let quotations = Array.isArray(response.data) ? response.data : [];
        console.log("Quotations before filtering:", quotations); // Debugging log

        // Filter by status only if the status parameter is provided
        if (status === "completed") {
          quotations = quotations.filter(
            (quotation) => quotation.complite_status === "COMPLITED"
          );
        } else if (status === "submitted") {
          // Corrected spelling
          quotations = quotations.filter(
            (quotation) => quotation.complite_status === "SUBMITTED"
          );
        } else if (status === "pending") {
          quotations = quotations.filter(
            (quotation) => quotation.complite_status === "PENDING"
          );
        }

        console.log("Quotations after filtering:", quotations); // Debugging log

        // Sort by id in descending order
        this.quotations = quotations.sort((a, b) => b.id - a.id);

        this.setPagination();
      } catch (error) {
        console.error("Error fetching quotations:", error);
      }
    },
    async fetchLossAccessors() {
      try {
        const response = await LossAccessorService.fetchLossAccessor();
        this.lossAccessors = response.data;
      } catch (error) {
        console.error("Error fetching loss accessors:", error);
      }
    },
    async fetchLossAccessorsWithJob() {
      try {
        const response = await LossAccessorService.fetchLossAccessorWithJob();
        this.lossAccessors = response.data;
        return response.data;
      } catch (error) {
        console.error("Error fetching loss accessors with job:", error);
        this.lossAccessors = [];
        return [];
      }
    },
    async fetchLossAccessorWithOutJob() {
      try {
        const response =
          await LossAccessorService.fetchLossAccessorWithOutJob();
        this.lossAccessors = response.data;
        return response.data;
      } catch (error) {
        console.error("Error fetching loss accessors without job:", error);
        this.lossAccessors = [];
        return [];
      }
    },
    handleQuotationFileChange(event) {
      const file = event.target.files[0];
      if (file && file.type === "application/pdf") {
        this.formData.quotationFile = file;
        this.errors.quotationFile = "";
      } else {
        this.errors.quotationFile =
          "Only PDF files are allowed for the quotation file.";
      }
    },
    handleSupportingDocumentsChange(event) {
      const files = Array.from(event.target.files);
      const pdfFiles = files.filter((file) => file.type === "application/pdf");
      if (pdfFiles.length === files.length) {
        this.formData.supportingDocuments.push(...pdfFiles);
        this.errors.supportingDocuments = "";
      } else {
        this.errors.supportingDocuments =
          "Only PDF files are allowed for supporting documents.";
      }
    },
    removeSupportingDocument(index) {
      this.formData.supportingDocuments.splice(index, 1);
    },
    setPagination() {
      const totalPages = Math.ceil(
        this.filteredQuotations.length / this.itemsPerPage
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
    },
    validatePhoneNumber() {
      const phoneRegex = /^07[8,9,2,3]\d{7}$/;
      if (!phoneRegex.test(this.formData.phoneNumber)) {
        this.errors.phoneNumber =
          "Enter a valid Phone number. eg: 078XXXXXXX, 079XXXXXXX, 072XXXXXXX, 073XXXXXXX";
      } else {
        this.errors.phoneNumber = "";
      }
    },
    validateVehiclePlate() {
      const plateRegex = /^RA[A-Z]\d{3}[A-Z]$/;
      if (!plateRegex.test(this.formData.vehiclePlate)) {
        this.errors.vehiclePlate = "Invalid Plate number, eg: RAA000A";
      } else {
        this.errors.vehiclePlate = "";
      }
    },
    validateStartingDate() {
      const selectedDate = new Date(this.formData.startingdate);
      const today = new Date();
      if (selectedDate >= today) {
        this.errors.startingdate =
          "Insurance starting date must be in the past.";
      } else {
        this.errors.startingdate = "";
      }
    },
    validateDeadlineDate() {
      const selectedDate = new Date(this.formData.deadlineDate);
      const today = new Date();
      if (selectedDate <= today) {
        this.errors.deadlineDate = "Deadline date must be in the future.";
      } else {
        this.errors.deadlineDate = "";
      }
    },
    validateExpireDate() {
      const selectedDate = new Date(this.formData.expiredate);
      const today = new Date();
      if (selectedDate <= today) {
        this.errors.expiredate = "Insurance expire date must be in the future.";
      } else {
        this.errors.expiredate = "";
      }
    },
    formatMoney(field) {
      let value = this.formData[field].replace(/\D/g, "");
      value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      this.formData[field] = value;
    },
    handleSubmit() {
      if (this.formData.typeofcover !== "comprehensive insurance") {
        this.formData.insuredvalue = null;
      }
      this.addQuotation();
    },
    async addQuotation() {
      try {
        this.formData.lossAccessorId =
          this.formData.lossAccessorIdWithJob ||
          this.formData.lossAccessorIdWithOutJob;
        const formDataToSend = new FormData();
        for (const key in this.formData) {
          if (Array.isArray(this.formData[key])) {
            this.formData[key].forEach((file) =>
              formDataToSend.append(key, file)
            );
          } else {
            formDataToSend.append(key, this.formData[key]);
          }
        }
        await QuotationService.createQuotation(formDataToSend);
        Swal.fire("Success", "Quotation added successfully!", "success");
        this.fetchQuotations();
        this.resetForm();
      } catch (error) {
        console.error("Error adding quotation:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: error.message,
          footer: "Please enter a unique claim number",
        });
      }
    },
    showModal(action, quotation = null) {
      if (action === "add") {
        this.resetForm();
      }
      const modal = new bootstrap.Modal(
        document.getElementById("quotationModal")
      );
      modal.show();
    },
    resetForm() {
      this.formData = {
        claimNumber: "",
        customerName: "",
        phoneNumber: "",
        emailAddress: "",
        startingdate: "",
        expiredate: "",
        vehiclePlate: "",
        insuredvalue: "",
        deadlineDate: "",
        inspectionAddress: "",
        quotationValue: null,
        typeofcover: "",
        quotationFile: null,
        supportingDocuments: [],
        lossAccessorId: null,
        lossAccessorIdWithJob: null,
        lossAccessorIdWithOutJob: null,
        notes: "",
      };
      this.errors = {
        claimNumber: "",
        customerName: "",
        phoneNumber: "",
        vehiclePlate: "",
        insuredvalue: "",
        startingdate: "",
        inspectionAddress: "",
        quotationFile: "",
        quotationValue: "",
        supportingDocuments: "",
        deadlineDate: "",
        expiredate: "",
      };
    },
  },
  mounted() {
    const status = this.$route.query.status; // Get the status from the URL
    console.log("Status from URL (mounted):", status); // Debugging log
    this.fetchQuotations(status); // Pass the status directly
    this.fetchLossAccessors();
    this.fetchLossAccessorsWithJob();
  },
  watch: {
    "$route.query.status": function (newStatus) {
      console.log("Status from URL (watch):", newStatus);
      this.fetchQuotations(newStatus);
    },

    "formData.phoneNumber": function (newVal) {
      if (newVal) this.validatePhoneNumber();
    },

    "formData.vehiclePlate": function (newVal) {
      if (newVal) this.validateVehiclePlate();
    },

    "formData.startingdate": function (newVal) {
      if (newVal) this.validateStartingDate();
    },

    "formData.deadlineDate": function (newVal) {
      if (newVal) this.validateDeadlineDate();
    },

    "formData.expiredate": function (newVal) {
      if (newVal) this.validateExpireDate();
    },

    "formData.typeofcover": function (newVal) {
      // Clear insured value if not comprehensive insurance
      if (newVal !== "comprehensive insurance") {
        this.formData.insuredvalue = "";
      }
    },

    "$route.query.status": function (newStatus) {
      console.log("Status from URL (watch):", newStatus); // Debugging log
      this.fetchQuotations(newStatus); // Pass the new status directly
    },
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

.switchz {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2px;
  width: 100%;
}
.switchz button {
  border: none;
  padding: 10px;
  outline: none;
  border-radius: 4px;
  background-color: rgb(187, 187, 187);
  color: white;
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

.flex {
  display: flex;
  justify-content: center;
  align-items: center;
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

.view-more-button {
  gap: 10px;
  padding: 8px 10px;
  background-color: #f77428ab; /* Orange background */
  color: white;
  width: 30px;
  /* margin-right:-100px; */
  border-radius: 8px;
  text-decoration: none; /* Remove default link styles */
  font-size: 13px;
  font-weight: 500;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.view-more-button:hover {
  background-color: #ff8c00; /* Darker orange on hover */
  transform: scale(1.05); /* Slight scaling effect on hover */
}

.view-more-button i {
  font-size: 14px; /* Icon size */
}

.view-more-button span {
  font-size: 12px; /* Text size */
}

.view-report-button {
  gap: 10px;
  padding: 8px 10px;
  background-color: #403994; /* Orange background */
  color: white;
  width: 30px;
  /* margin-right:-100px; */
  border-radius: 8px;
  text-decoration: none; /* Remove default link styles */
  font-size: 13px;
  font-weight: 500;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.view-report-button:hover {
  background-color: #665cd4; /* Darker orange on hover */
  transform: scale(1.05); /* Slight scaling effect on hover */
}

.view-report-button i {
  font-size: 14px; /* Icon size */
}

.view-report-button span {
  font-size: 12px; /* Text size */
}

.btn-primary:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  background-color: #6c757d;
  border-color: #6c757d;
}
</style>
