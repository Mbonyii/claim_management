<template>
  <div class="page">
    <div class="container">
      <!-- Header Section -->
      <div class="header">
        <h1>{{ quotation.insurenceCompany.companyName }}</h1>
        <p>Email: {{ quotation.insurenceCompany.email }}</p>
        <p>Phone: {{ quotation.insurenceCompany.phoneNumber }}</p>
        <p>
          Address:
          {{ JSON.parse(quotation.insurenceCompany.branches)[0].address }}
        </p>
      </div>

      <!-- Report Title -->
      <div class="report-title">
        ASSESSMENT REPORT OF {{ quotation.lossAccessor.lossAccessorName }}
      </div>

      <!-- Customer Information and Loss Accessor Information -->
      <div class="horizontal-table">
        <!-- Customer Information -->
        <table>
          <tbody>
            <tr>
              <th colspan="2">Customer Information</th>
            </tr>
            <tr>
              <td>Name</td>
              <td>{{ quotation.customerName }}</td>
            </tr>
            <tr>
              <td>Phone Number</td>
              <td>{{ quotation.phoneNumber }}</td>
            </tr>
            <tr>
              <td>Vehicle Plate</td>
              <td>{{ quotation.vehiclePlate }}</td>
            </tr>
            <tr>
              <td>Inspection Address</td>
              <td>{{ quotation.inspectionAddress }}</td>
            </tr>
          </tbody>
        </table>

        <!-- Loss Accessor Information -->
        <table>
          <tbody>
            <tr>
              <th colspan="2">Loss Accessor Information</th>
            </tr>
            <tr>
              <td>Name</td>
              <td>{{ quotation.lossAccessor.lossAccessorName }}</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>{{ quotation.lossAccessor.email }}</td>
            </tr>
            <tr>
              <td>Phone Number</td>
              <td>{{ quotation.lossAccessor.phoneNumber }}</td>
            </tr>
            <tr>
              <td>Address</td>
              <td>{{ quotation.lossAccessor.address }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Insurance Information -->
      <div class="section-title">Insurance Information</div>
      <table>
        <tbody>
          <tr>
            <th>Insurance Type</th>
            <td>{{ quotation.typeofcover }}</td>
            <th>Insured Value</th>
            <td>{{ quotation.insuredvalue }}</td>
          </tr>
          <tr>
            <th>Starting Date</th>
            <td>{{ formatDate(quotation.startingdate) }}</td>
            <th>Expire Date</th>
            <td>{{ formatDate(quotation.expiredate) }}</td>
          </tr>
          <tr>
            <th>Quotation Value</th>
            <td>{{ quotation.quotationValue }}</td>
            <th>Deadline Date</th>
            <td>{{ formatDate(quotation.deadlineDate) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <br />
    <!-- Export PDF Button -->
    <div class="export-pdf-button">
      <button class="btn btn-primary" @click="exportToPDF">
        <i class="ri-file-download-line"></i> Export PDF
      </button>
    </div>
    <!-- Supporting Documents and Quotation File Section (Outside Container) -->
    <div class="document-section">
      <div class="section-title">Quotation File and Supporting Documents</div>
      <div class="section-content">
        <!-- Quotation File Section -->
        <h5 class="card-title mb-3">Quotation File</h5>
        <div class="border rounded border-dashed p-2 mb-4">
          <div class="d-flex align-items-center">
            <!-- Quotation File Icon -->
            <div class="flex-shrink-0 me-3">
              <div class="avatar-sm">
                <div class="avatar-title bg-light text-secondary rounded fs-24">
                  <i class="ri-file-pdf-line"></i>
                </div>
              </div>
            </div>
            <!-- Quotation File Info -->
            <div class="flex-grow-1 overflow-hidden">
              <h5 class="fs-14 mb-1">
                <button
                  class="btn btn-link text-body text-truncate d-block text-decoration-none"
                  @click="openModal(quotation.quotationFile)"
                >
                  Quotation.pdf
                </button>
              </h5>
              <div class="text-muted">PDF Document</div>
            </div>
            <!-- Actions -->
            <div class="flex-shrink-0 ms-2">
              <div class="d-flex gap-1">
                <!-- Download Button -->
                <button
                  type="button"
                  class="btn btn-icon text-muted btn-sm fs-18"
                  @click="downloadDocument(quotation.quotationFile)"
                >
                  <i class="ri-download-2-line"></i>
                </button>
                <!-- Preview Button -->
                <button
                  type="button"
                  class="btn btn-icon text-muted btn-sm fs-18"
                  @click="openModal(quotation.quotationFile)"
                >
                  <i class="ri-eye-line"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Supporting Documents Section -->
        <h5 class="card-title mb-3">Supporting Documents</h5>
        <div class="vstack gap-2">
          <div
            v-for="(doc, index) in parsedSupportingDocuments"
            :key="index"
            class="border rounded border-dashed p-2"
          >
            <div class="d-flex align-items-center">
              <!-- Document Icon -->
              <div class="flex-shrink-0 me-3">
                <div class="avatar-sm">
                  <div
                    class="avatar-title bg-light text-secondary rounded fs-24"
                  >
                    <i class="ri-file-pdf-line"></i>
                  </div>
                </div>
              </div>
              <!-- Document Name and Info -->
              <div class="flex-grow-1 overflow-hidden">
                <h5 class="fs-14 mb-1">
                  <button
                    class="btn btn-link text-body text-truncate d-block text-decoration-none"
                    @click="openModal(doc)"
                  >
                    {{ doc }}
                  </button>
                </h5>
                <div class="text-muted">PDF Document</div>
              </div>
              <!-- Actions -->
              <div class="flex-shrink-0 ms-2">
                <div class="d-flex gap-1">
                  <!-- Download Button -->
                  <button
                    type="button"
                    class="btn btn-icon text-muted btn-sm fs-18"
                    @click="downloadDocument(doc)"
                  >
                    <i class="ri-download-2-line"></i>
                  </button>
                  <!-- Preview Button -->
                  <button
                    type="button"
                    class="btn btn-icon text-muted btn-sm fs-18"
                    @click="openModal(doc)"
                  >
                    <i class="ri-eye-line"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Go Back and View Quotation Report Buttons -->
    <div class="button-group">
      <button class="btn btn-secondary mb-3" @click="goBack">
        <i class="ri-arrow-left-line align-middle me-1"></i> Go Back
      </button>
      <button
        v-if="
          quotation.complite_status === 'SUBMITTED' ||
          quotation.complite_status === 'COMPLETED'
        "
        class="btn btn-primary mb-3"
        style="margin-left: 20px; margin-right: 20px"
        @click="navigateToReport"
      >
        View Quotation Report
      </button>
    </div>

    <!-- PDF Modal -->
    <div
      class="modal fade"
      id="pdfModal"
      tabindex="-1"
      aria-labelledby="pdfModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="pdfModalLabel">File Preview</h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <iframe
              v-if="selectedFile"
              :src="fileUrl(selectedFile)"
              width="100%"
              height="500px"
              title="PDF Preview"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { QuotationService } from "../../../services/Company/quotation";
import html2pdf from "html2pdf.js";

const API_URL = import.meta.env.VITE_API_URL;

export default {
  name: "QuotationDetail",
  data() {
    return {
      quotation: {}, // Fetched data
      selectedFile: null, // File for preview
      countdown: {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      },
      countdownPassed: false, // To track if the deadline has passed
      intervalId: null,
    };
  },
  computed: {
    parsedSupportingDocuments() {
      try {
        return typeof this.quotation.supportingDocuments === "string"
          ? JSON.parse(this.quotation.supportingDocuments)
          : this.quotation.supportingDocuments || [];
      } catch (error) {
        console.error("Error parsing supporting documents:", error);
        return [];
      }
    },
  },
  methods: {
    async fetchQuotationById(id) {
      try {
        const response = await QuotationService.fetchQuotationById(id);
        this.quotation = response.data;
        this.startCountdown();
      } catch (error) {
        console.error("Failed to fetch quotation details:", error);
      }
    },
    formatDate(dateString) {
      const options = { year: "numeric", month: "long", day: "numeric" };
      return new Date(dateString).toLocaleDateString(undefined, options);
    },
    fileUrl(file) {
      if (file.startsWith("http://") || file.startsWith("https://")) {
        return file;
      }
      return `${API_URL}/uploads/${file}`;
    },
    openModal(file) {
      this.selectedFile = this.fileUrl(file);
      const modal = new bootstrap.Modal(document.getElementById("pdfModal"));
      modal.show();
    },
    downloadDocument(doc) {
      const fileUrl = this.fileUrl(doc);
      window.open(fileUrl, "_blank");
    },
    startCountdown() {
      const deadline = new Date(this.quotation.deadlineDate).getTime();
      this.intervalId = setInterval(() => {
        const now = new Date().getTime();
        const distance = deadline - now;

        if (distance < 0) {
          this.countdownPassed = true; // Set flag when deadline has passed
          clearInterval(this.intervalId);
        } else {
          this.countdownPassed = false; // Reset flag when deadline has not passed
          this.countdown.days = Math.floor(distance / (1000 * 60 * 60 * 24));
          this.countdown.hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          );
          this.countdown.minutes = Math.floor(
            (distance % (1000 * 60 * 60)) / (1000 * 60)
          );
          this.countdown.seconds = Math.floor((distance % (1000 * 60)) / 1000);
        }
      }, 1000);
    },
    exportToPDF() {
      const element = document.querySelector(".container");
      html2pdf(element, {
        margin: 10,
        filename: "quotation-details.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      });
    },
    goBack() {
      this.$router.go(-1); // Navigate to the previous page
    },
    navigateToReport() {
      const quotationId = this.quotation.id; // Assuming 'id' is the quotation ID
      const encodedId = btoa(quotationId); // Encoding the ID for URL
      this.$router.push({
        name: "review-Company-report",
        params: { id: encodedId },
      });
    },
  },
  async created() {
    const hashedId = this.$route.params.id;
    const id = atob(hashedId);
    await this.fetchQuotationById(id);
  },
  beforeUnmount() {
    clearInterval(this.intervalId);
  },
};
</script>

<style scoped>
/* General Styles */
.page {
  padding: 20px;
  width: 100%;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  background-color: white;
  padding: 20px;
  border: 1px solid #ddd;
}

.document-section {
  max-width: 800px;
  margin: 20px auto;
  background-color: white;
  padding: 20px;
  border: 1px solid #ddd;
}

/* Header Section */
.header {
  text-align: center;
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
}

.header p {
  margin: 5px 0;
  font-size: 14px;
}

/* Report Title */
.report-title {
  text-align: center;
  margin-bottom: 20px;
  font-weight: bold;
  font-size: 16px;
}

/* Tables */
table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

th,
td {
  border: 1px solid #333;
  padding: 8px;
  text-align: left;
  font-size: 12px;
}

th {
  background-color: #f2f2f2;
}

/* Section Titles */
.section-title {
  font-weight: bold;
  margin-top: 20px;
  margin-bottom: 10px;
  font-size: 14px;
}

/* Section Content */
.section-content {
  border: 1px solid #333;
  padding: 10px;
  margin-bottom: 20px;
  font-size: 12px;
}

/* Export PDF Button */
.export-pdf-button {
  text-align: center;
  margin-bottom: 20px;
}

.export-pdf-button button {
  background-color: #6259ca;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

.export-pdf-button button:hover {
  background-color: #4a42b0;
}

/* Button Group */
.button-group {
  text-align: center;
  margin-top: 20px;
  margin-bottom: 20px;
}
</style>
