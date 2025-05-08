<template>
  <div class="page">
    <div v-if="data" class="mb-4" style="margin-top: 20px">
      <div class="card" id="quotation-report">
        <!-- Loss Accessor Information -->
        <div class="header">
          <h1>MOTOR LOSS ASSESSOR</h1>
          <p>{{ accessor.lossAccessorName }}</p>
          <p>TEL: {{ accessor.phoneNumber }}</p>
          <p>Email: {{ accessor.email }}</p>
        </div>

        <!-- Report Title -->
        <div class="report-title">
          ASSESSMENT REPORT TO {{ company.companyName }}
        </div>

        <!-- Customer and Claim Information & Insurance Information (Inline) -->
        <div class="horizontal-tables">
          <table class="customer-info">
            <tr>
              <th colspan="2">Customer and Claim Information</th>
            </tr>
            <tr>
              <td>Name</td>
              <td>{{ claimData.customerName || "N/A" }}</td>
            </tr>
            <tr>
              <td>Phone Number</td>
              <td>{{ claimData.phoneNumber || "N/A" }}</td>
            </tr>
            <tr>
              <td>Vehicle Plate</td>
              <td>{{ claimData.vehiclePlate || "N/A" }}</td>
            </tr>
            <tr>
              <td>Does Accident cause Any Body Injury</td>
              <td>{{ claimData.bodyinjury || "N/A" }}</td>
            </tr>
            <tr>
              <td>Is Third Party Involved in Accident</td>
              <td>{{ claimData.thirdparty || "N/A" }}</td>
            </tr>
            <tr>
              <td>Date of Loss</td>
              <td>{{ claimData.dateofloss || "N/A" }}</td>
            </tr>
          </table>

          <table class="insurance-info">
            <tr>
              <th colspan="2">Insurance Information</th>
            </tr>
            <tr>
              <td>Policy Number</td>
              <td>{{ claimData.policyNumber || "N/A" }}</td>
            </tr>
            <tr>
              <td>Claim Number</td>
              <td>{{ claimData.claimNumber || "N/A" }}</td>
            </tr>
            <tr>
              <td>Type of Cover</td>
              <td>{{ claimData.typeofcover || "N/A" }}</td>
            </tr>
            <tr>
              <td>Deadline Date</td>
              <td>{{ claimData.deadlineDate || "N/A" }}</td>
            </tr>
            <tr>
              <td>Inspection Address</td>
              <td>{{ claimData.typeofcover || "N/A" }}</td>
            </tr>
            <tr>
              <td>Insurance Starting</td>
              <td>{{ claimData.startingdate || "N/A" }}</td>
            </tr>
            <tr>
              <td>End of Insurance Period</td>
              <td>{{ claimData.expiredate || "N/A" }}</td>
            </tr>
            <tr>
              <td>Insured Value</td>
              <td>{{ claimData.insuredvalue || "N/A" }}</td>
            </tr>
          </table>
        </div>

        <table class="salvage-table">
          <thead>
            <tr>
              <td colspan="11">Salvage Details</td>
            </tr>
            <tr>
              <th>Item Name</th>
              <th>Unit Price RWF</th>
              <th>VAT (18%)</th>
              <th>Quantity</th>
              <th>Decision</th>
              <th>Condition</th>
              <th>Authenticity</th>
              <th>Spare Part Shop</th>
              <th>Phone Number</th>
              <th>Salvage Amount (RWF)</th>
              <th>Total Amount (RWF)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in formattedSalvageItems" :key="index">
              <td>{{ item.name || "N/A" }}</td>
              <td>{{ item.formattedUnitPrice }} RWF</td>
              <td>{{ item.formattedVat }} RWF</td>
              <td>{{ item.quantity || "N/A" }}</td>
              <td>{{ item.action || "N/A" }}</td>
              <td>{{ item.salvageCondition || "N/A" }}</td>
              <td>{{ item.authenticity || "N/A" }}</td>
              <td>{{ item.sparePartShop || "N/A" }}</td>
              <td>{{ item.sparePartNumber || "N/A" }}</td>
              <td>{{ item.formattedAmount }} RWF</td>
              <td>{{ item.formattedTotalAmount }} RWF</td>
            </tr>
          </tbody>
          <tfoot>
            <!-- New summary row -->
            <tr>
              <th>Totals:</th>
              <td>{{ formatNumberWithCommas(sumUnitPrices) }} RWF</td>
              <td>{{ formatNumberWithCommas(sumVat) }} RWF</td>
              <td>{{ sumQuantities }}</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>{{ formatNumberWithCommas(sumSalvageAmounts) }} RWF</td>
              <td>{{ formatNumberWithCommas(sumTotalAmounts) }} RWF</td>
            </tr>
            <!-- Original grand total row -->
            <tr>
              <th colspan="9"><strong>Grand Total:</strong></th>
              <td colspan="2">
                <strong>{{ formattedGrandTotal }} RWF</strong>
              </td>
            </tr>
          </tfoot>
        </table>

        <!-- Car Details and Accident and Policy Details (Inline) -->
        <div class="inline-tables">
          <table class="car-details">
            <tr>
              <th colspan="2">Car Details</th>
            </tr>
            <tr>
              <td>Car Model</td>
              <td>{{ carData.carModel || "N/A" }}</td>
            </tr>
            <tr>
              <td>Car Make</td>
              <td>{{ carData.carMake || "N/A" }}</td>
            </tr>
            <tr>
              <td>Car Year</td>
              <td>{{ carData.carYear || "N/A" }}</td>
            </tr>
            <tr>
              <td>Chassis Number</td>
              <td>{{ carData.chasisNumber || "N/A" }}</td>
            </tr>
            <tr>
              <td>Garage</td>
              <td>{{ carData.garage || "N/A" }}</td>
            </tr>
          </table>

          <table class="accident-policy-details">
            <tr>
              <th colspan="2">Accident and Policy Details</th>
            </tr>
            <tr>
              <td>Accident Description</td>
              <td>{{ claimDetails["Accident Description"] }}</td>
            </tr>
            <tr>
              <td>Course of Accident</td>
              <td>{{ claimDetails["Course of Accident"] }}</td>
            </tr>
            <tr>
              <td>Policy Investigation</td>
              <td>{{ claimDetails["Policy Investigation"] }}</td>
            </tr>
            <tr>
              <td>Third Party Aspect</td>
              <td>{{ claimDetails["Third Party Aspect"] }}</td>
            </tr>
            <tr>
              <td>Policy Liability</td>
              <td>{{ claimDetails["Policy Liability"] }}</td>
            </tr>
            <tr>
              <td>Survey</td>
              <td>{{ claimDetails["Survey"] }}</td>
            </tr>
            <tr>
              <td>Adequacy Sum Insured</td>
              <td>{{ claimDetails["Adequacy Sum Insured"] }}</td>
            </tr>
          </table>
        </div>

        <div class="section-title">Conclusion and Recommendations</div>
        <div class="conclusion">
          <p><strong>Conclusion:</strong> {{ claimDetails["Conclusion"] }}</p>
          <p>
            <strong>Recommendation:</strong>
            {{ claimDetails["Recommendation"] }}
          </p>
        </div>

        <!-- Signature Section -->
        <div class="signature">
          <div class="signature-box">
            <div>REPAIRER'S SIGNATURE</div>
            <div>(SEE ATTACHED DOCS)</div>
          </div>
          <div class="signature-box">
            <div>LOSS ADJUSTOR</div>
            <div>{{ accessor.lossAccessorName }}</div>
            <div>____________________</div>
            <div class="stamp">
              {{ accessor.lossAccessorName }}<br />
              LOSS ADJUSTOR (Automobile)<br />
              Tel: {{ accessor.phoneNumber }}
            </div>
          </div>
        </div>

        <!-- <div v-if="parsedSupportingImages.length" class="supporting-images"> -->
        <h3>Supporting Images</h3>
        <!-- <div class="grid-containerimage"> -->
        <div
          v-for="img in parsedSupportingImages"
          :key="img.filename"
          class="image-card"
          @click="zoomImage(img)"
        >
          <!-- <div class="image-wrapper"> -->
          <img
            :src="`${BASE_URL}${img.filename || 'placeholder.png'}`"
            alt="Supporting Image"
          />
          <p>{{ img.description || "No description available" }}</p>
          <!-- </div> -->
          <!-- </div> -->
          <!-- </div> -->
        </div>

        <!-- Salvage Items Images -->
        <!-- <div v-if="salvageItemsWithImages.length" class="card"> -->
        <h5 class="card-title mb-3" style="margin-top: 1rem !important">
          Salvage Items Images
        </h5>
        <!-- <div class="grid-containerimage"> -->
        <div
          v-for="(item, index) in salvageItemsWithImages"
          :key="index"
          class="image-card"
          @click="zoomImage(item.image)"
        >
          <!-- <div class="image-wrapper"> -->
          <img
            :src="`${BASE_URL}${item.image.filename}`"
            alt="Salvage Item Image"
          />
          <p>{{ item.name || "No description available" }}</p>
          <!-- </div> -->
          <!-- </div> -->
        </div>
      </div>

      <div class="export-buttons">
        <button
          @click="exportFullReport"
          class="px-6 py-3 bg-blue-500"
          style="
            background-color: #6259ca;
            border: none;
            color: white;
            border-radius: 5px;
          "
        >
          Export Full Report as PDF
        </button>
      </div>
      <br />
      <div class="card">
        <!-- </div> -->
        <!-- Supporting Documents -->
        <div
          v-if="parsedSupportingDocuments.length"
          class="supporting-documents"
        >
          <h5 class="card-title mb-3" style="margin-top: 1rem !important">
            Supporting Documents
          </h5>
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
                      {{ doc.filename }}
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

        <!-- Export to PDF Button -->
      </div>
    </div>
    <button class="btn btn-secondary mb-3" @click="goBack">
      <i class="ri-arrow-left-line align-middle me-1"></i> Go Back
    </button>
    <button
      v-if="showCompleteButton"
      class="btn btn-success mb-3 ms-2"
      @click="confirmStatusChange"
      :disabled="isStatusUpdating"
    >
      <i class="ri-check-line align-middle me-1"></i>
      <span v-if="isStatusUpdating">Updating...</span>
      <span v-else>Change to Completed</span>
    </button>
  </div>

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

  <!-- Image Modal -->
  <div
    class="modal fade"
    id="imageModal"
    tabindex="-1"
    aria-labelledby="imageModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="imageModalLabel">Image Preview</h5>
          <!-- Download Button as an Icon -->
          &nbsp;&nbsp;&nbsp;
          <button
            type="button"
            class="btn btn-sm me-2"
            style="background-color: #6259ca; color: white; border: none"
            @click="downloadImage"
            :disabled="!selectedImage"
            aria-label="Download Image"
          >
            Download Image
          </button>
          <!-- Close Button -->
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body">
          <img
            v-if="selectedImage"
            :src="selectedImage"
            alt="Image Preview"
            style="width: 100%; height: auto"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { QuotationService } from "../../../services/LossAccessor/quotation";
import mammoth from "mammoth";
import { jsPDF } from "jspdf";
import html2pdf from "html2pdf.js";
import * as XLSX from "xlsx";
import { Filler } from "chart.js";
const API_URL = import.meta.env.VITE_API_URL;
import Swal from "sweetalert2";

export default {
  data() {
    return {
      data: null, // Holds the fetched data
      currentDocument: null, // Store the currently selected document
      selectedFile: null, // Store the selected file for preview
      selectedImage: null, // Store the selected image for preview
      isStatusUpdating: false,
      BASE_URL: (
        import.meta.env.VITE_IMAGE_URL || "https://api.insureflow.rw/uploads/"
      ).replace(/\/?$/, "/"),
    };
  },
  computed: {
    // Calculate total for each item and sum up for all salvage items
    totalWithoutVAT() {
      return this.salvageItems.reduce((sum, item) => sum + item.totalPrice, 0);
    },

    showCompleteButton() {
      return this.data?.complete_status === "complited";
    },

    sumUnitPrices() {
      return this.salvageItems.reduce(
        (sum, item) => sum + (item.unitPrice || 0),
        0
      );
    },

    sumVat() {
      return this.salvageItems.reduce(
        (sum, item) => sum + (item.unitPrice * 0.18 || 0),
        0
      );
    },

    sumQuantities() {
      return this.salvageItems.reduce(
        (sum, item) => sum + (item.quantity || 0),
        0
      );
    },

    sumSalvageAmounts() {
      return this.salvageItems.reduce(
        (sum, item) => sum + (item.amount || 0),
        0
      );
    },

    sumTotalAmounts() {
      return this.salvageItems.reduce((sum, item) => {
        const itemTotal =
          (item.unitPrice + item.unitPrice * 0.18) * item.quantity +
          (item.amount || 0);
        return sum + (itemTotal || 0);
      }, 0);
    },

    formattedSalvageItems() {
      return this.salvageItems.map((item) => ({
        ...item,
        // Format numbers with thousands separators
        formattedUnitPrice: this.formatNumberWithCommas(item.unitPrice),
        formattedAmount: this.formatNumberWithCommas(item.amount),
        // Calculate VAT (18%)
        vat: item.unitPrice * 0.18,
        formattedVat: this.formatNumberWithCommas(item.unitPrice * 0.18),
        // Calculate Total Amount (RWF)
        totalAmount:
          (item.unitPrice + item.unitPrice * 0.18) * item.quantity +
          item.amount,
        formattedTotalAmount: this.formatNumberWithCommas(
          (item.unitPrice + item.unitPrice * 0.18) * item.quantity + item.amount
        ),
      }));
    },

    grandTotal() {
      return this.formattedSalvageItems.reduce(
        (sum, item) => sum + item.totalAmount,
        0
      );
    },

    formattedGrandTotal() {
      return this.formatNumberWithCommas(this.grandTotal);
    },

    salvageItemsWithImages() {
      return this.salvageItems.filter(
        (item) => item.image && item.image.filename
      );
    },
    // Calculate total expenses by adding total deviation to total without VAT
    totalBeforeVAT() {
      return this.totalWithoutVAT + this.carData.totalDeviation;
    },
    company() {
      return this.data?.company || {};
    },
    accessor() {
      return this.data?.accessor || {};
    },
    claimData() {
      return this.data?.claim_data || {};
    },
    carData() {
      return {
        carModel: this.data?.carmodel || "Not Available",
        carMake: this.data?.carmake || "Not Available",
        carYear: this.data?.caryear || "Not Available",
        chasisNumber: this.data?.chasisnumber || "Not Available",
        garage: this.data?.garage || "Not Available",
        bodyInjury: this.data?.bodyinjury || "Not Available",
        thirdparty: this.data?.thirdparty || "Not Available",
        dateOfLoss: this.data?.dateofloss || "Not Available",
        driver: this.data?.driver || "Not Available",
        totalDeviation: this.data?.total_deviation || "Not Available",
        deviationDescriptions:
          this.data?.deviation_descriptions || "Not Available",
      };
    },
    claimDetails() {
      return {
        "Accident Description":
          this.data?.accidentDescription || "Not Reported",
        "Course of Accident": this.data?.courseOfAccident || "Not Reported",
        "Policy Investigation":
          this.data?.policyInvestigation || "Not Reported",
        "Third Party Aspect": this.data?.thirdPartyAspect || "Not Reported",
        "Policy Liability": this.data?.policyLiability || "Not Reported",
        Survey: this.data?.survey || "Not Reported",
        "Adequacy Sum Insured": this.data?.adequacySumInsured || "Not Reported",
        Conclusion: this.data?.conclusion || "Not Reported",
        Recommendation: this.data?.recommendation || "Not Reported",
        "Incident Details": this.data?.incidentDetails || "Not Reported",
        "Driver Witness Info": this.data?.driverWitnessInfo || "Not Reported",
        "Regulatory Compliance":
          this.data?.regulatoryCompliance || "Not Reported",
      };
    },
    salvageItems() {
      const fields = [
        "salvageItemNames",
        "salvageUnitPrices",
        "salvageQuantities",
        "salvageActions",
        "salvageCondtion",
        "salvageAmounts",
        "salvageImages",
        "salvageAutheticity",
        "sparePart",
        "spareNumber",
      ];

      // Try parsing each field and handle errors if any field contains invalid JSON
      const parseField = (field) => {
        const fieldData = this.data?.[field] || "[]";
        try {
          // Only parse if it's a string
          return typeof fieldData === "string"
            ? JSON.parse(fieldData)
            : fieldData;
        } catch (e) {
          console.error(`Error parsing field: ${field}`, e);
          return []; // Return empty array if parsing fails
        }
      };

      const [
        names,
        unitPrices,
        quantities,
        actions,
        conditions,
        amounts,
        images,
        authenticity,
        spareParts,
        sparePartNumber,
      ] = fields.map(parseField);

      return names.map((name, index) => ({
        name: name || "N/A",
        unitPrice: unitPrices[index] || 0,
        quantity: quantities[index] || 0,
        amount: amounts[index] || 0,
        totalPrice: (unitPrices[index] || 0) * (quantities[index] || 0),
        action: actions[index] || "N/A",
        salvageCondition: conditions[index] || "N/A",
        image:
          images[index] && images[index] !== "no image found"
            ? images[index]
            : null,
        authenticity: authenticity[index] || "N/A",
        sparePartShop: spareParts[index] || "N/A",
        sparePartNumber: sparePartNumber[index] || "N/A",
      }));
    },
    parsedSupportingDocuments() {
      try {
        const docs = this.data?.supportingDocuments;
        // Check if supportingDocuments is a string and needs parsing
        const parsedDocs =
          typeof docs === "string" ? JSON.parse(docs) : docs || [];
        return Array.isArray(parsedDocs)
          ? parsedDocs.map((doc) => ({
              ...doc,
              mimetype: doc.mimetype || this.inferMimeType(doc.filename),
            }))
          : [];
      } catch (error) {
        console.error("Error parsing supportingDocuments:", error);
        return [];
      }
    },
    parsedSupportingImages() {
      try {
        const images = this.data?.supportingImages;
        // Check if supportingImages is a string and needs parsing
        const parsedImages =
          typeof images === "string" ? JSON.parse(images) : images || [];
        return Array.isArray(parsedImages)
          ? parsedImages.map((img) => ({
              filename: img.filename || "placeholder.png",
              description: img.description || "No description available",
            }))
          : [];
      } catch (error) {
        console.error("Error parsing supportingImages:", error);
        return [];
      }
    },
    companyLogo() {
      return this.data?.company?.companyLogo
        ? `${import.meta.env.VITE_IMAGE_URL}/${this.data.company.companyLogo}`
        : "";
    },
    lossAccessorLogo() {
      return this.data?.accessor?.lossAccessorLogo
        ? `${import.meta.env.VITE_IMAGE_URL}/${
            this.data.accessor.lossAccessorLogo
          }`
        : "";
    },
  },
  methods: {
    goBack() {
      this.$router.go(-1);
    },

    formatNumberWithCommas(num) {
      if (num === null || num === undefined) return "N/A";
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    async previewDocx(filename) {
      const url = `${this.BASE_URL}${filename}`;
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      const docPreview = document.querySelector(".doc-preview");
      docPreview.innerHTML = `<p>${result.value}</p>`;
    },

    async previewXlsx(filename) {
      const url = `${this.BASE_URL}${filename}`;
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const htmlTable = XLSX.utils.sheet_to_html(sheet);

      const xlsxPreview = document.querySelector(".xlsx-preview");
      xlsxPreview.innerHTML = htmlTable;
    },

    inferMimeType(filename) {
      const extension = filename.split(".").pop().toLowerCase();
      switch (extension) {
        case "png":
        case "jpg":
        case "jpeg":
        case "gif":
          return `image/${extension}`;
        case "pdf":
          return "application/pdf";
        default:
          return "unknown";
      }
    },

    openDocumentPreview(doc) {
      this.currentDocument = doc;
      let modal = new bootstrap.Modal(document.getElementById("documentModal"));
      modal.show();
    },

    async exportFullReport() {
      const element = document.getElementById("quotation-report");
      const clone = element.cloneNode(true);

      const style = document.createElement("style");
      style.innerHTML = `
      body { font-size: 12px !important; }
      table { font-size: 10px !important; border-collapse: collapse; }
      h1, h2, h3 { font-size: 14px !important; }
      .grid-containerimage { 
        display: grid; 
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        margin-bottom: 20px;
      }
      .image-card { 
        page-break-inside: avoid; 
        break-inside: avoid;
        margin-bottom: 10px;
      }
      .image-wrapper img { 
        max-width: 100%; 
        height: auto; 
      }
      @page { size: A4; margin: 10mm; }
    `;

      const printDiv = document.createElement("div");
      printDiv.appendChild(style);
      printDiv.appendChild(clone);
      document.body.appendChild(printDiv);

      const opt = {
        margin: 0.4,
        filename: "quotation-report.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: true,
          allowTaint: true,
          scrollX: 0,
          scrollY: 0,
        },
        jsPDF: {
          unit: "in",
          format: "a4",
          orientation: "portrait",
        },
        pagebreak: { mode: ["avoid-all", "css"] },
      };

      try {
        await html2pdf().set(opt).from(printDiv).save();
      } catch (error) {
        console.error("Error generating PDF:", error);
      } finally {
        document.body.removeChild(printDiv);
      }
    },

    exportSalvageDetails() {
      const worksheet = XLSX.utils.json_to_sheet(this.salvageItems);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Salvage Details");
      XLSX.writeFile(workbook, "salvage_details.xlsx");
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    },

    async fetchData() {
      try {
        const hashedId = this.$route.params.id;
        const id = atob(hashedId);
        this.data = await QuotationService.fetchQuotationReport(id);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    },

    zoomImage(img) {
      this.selectedImage = `${this.BASE_URL}${
        img.filename || "placeholder.png"
      }`;
      const modal = new bootstrap.Modal(document.getElementById("imageModal"));
      modal.show();
    },

    fileUrl(file) {
      if (file.startsWith("http://") || file.startsWith("https://")) {
        return file;
      }
      return `${API_URL}/uploads/${file}`;
    },

    downloadDocument(doc) {
      if (!doc || !doc.filename) {
        console.error("Invalid document object:", doc);
        return;
      }
      const fileUrl = this.fileUrl(doc.filename);
      window.open(fileUrl, "_blank");
    },

    openModal(doc) {
      if (!doc || !doc.filename) {
        console.error("Document or filename is undefined:", doc);
        return;
      }
      this.selectedFile = this.fileUrl(doc.filename);
      const modal = new bootstrap.Modal(document.getElementById("pdfModal"));
      modal.show();
    },

    downloadImage() {
      if (!this.selectedImage) {
        console.error("No image selected for download.");
        return;
      }

      fetch(this.selectedImage)
        .then((response) => response.blob())
        .then((blob) => {
          const link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.download = "downloaded-image.jpg";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(link.href);
        })
        .catch((error) => {
          console.error("Error downloading image:", error);
        });
    },

    async confirmStatusChange() {
      try {
        const result = await Swal.fire({
          title: "Are you sure?",
          text: "You're about to mark this quotation as completed.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, mark as completed!",
        });

        if (result.isConfirmed) {
          this.isStatusUpdating = true;
          const hashedId = this.$route.params.id;
          const id = atob(hashedId);

          // Using QuotationService method
          await QuotationService.changeQuotationStatus(id);

          Swal.fire(
            "Success!",
            "Quotation status has been updated to completed.",
            "success"
          );

          // Refresh data to reflect the changes
          await this.fetchData();
        }
      } catch (error) {
        Swal.fire(
          "Error!",
          error.message || "Failed to update quotation status",
          "error"
        );
      } finally {
        this.isStatusUpdating = false;
      }
    },
  },
  mounted() {
    this.fetchData();
  },
};
</script>

<style scoped>
.page {
  padding: 20px;
  margin: 0 auto;
}
.card {
  width: 90%;
  padding: 30px;
  border-radius: 8px;
}
.cards {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.company-logo,
.accessor-logo {
  width: 80px;
  height: 80px;
  border-radius: 10%;
  object-fit: cover;
}

h2 {
  margin: 5px 0;
  font-size: 16px;
  color: #333;
}

h1 {
  margin-top: 20px;
  font-size: 20px;
  color: #555;
}
.details-container {
  display: flex;
  flex-direction: column; /* Stack the cards vertically */
  gap: 20px; /* Space between the cards */
  align-items: center; /* Center the cards horizontally */
}

.detail-card {
  width: 102%; /* Make the cards full-width */
  margin-right: 38px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 10px;
  text-align: left;
  transition: transform 0.3s ease-in-out;
}

.detail-card:hover {
  transform: translateY(-5px); /* Elevate card on hover */
}

.card-header h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.card-body p {
  font-size: 14px;
  color: #555;
  margin-top: 10px;
}

@media (max-width: 768px) {
  .detail-card {
    width: 100%; /* Adjust width on smaller screens */
  }
}
.grid-container {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(250px, 1fr)
  ); /* Responsive grid columns */
  gap: 20px; /* Space between cards */
  padding: 20px;
}

.document-card {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
}

.document-card:hover {
  transform: translateY(-5px); /* Elevate card on hover */
}

.document-link {
  display: block;
  font-size: 16px;
  color: #0066cc;
  text-decoration: none;
  margin-bottom: 15px;
}

.document-link:hover {
  text-decoration: underline;
}

.document-description {
  font-size: 14px;
  color: #555;
}

@media (max-width: 768px) {
  .grid-container {
    grid-template-columns: 1fr; /* Stack cards on smaller screens */
  }
}

.grid-containers {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(250px, 1fr)
  ); /* Responsive grid columns */
  gap: 20px; /* Space between cards */
  padding: 20px;
}

@media (max-width: 768px) {
  .grid-container {
    grid-template-columns: 1fr; /* Stack cards on smaller screens */
  }
}
.table-container {
  width: 100%;
  margin: 20px auto;
  border-collapse: collapse;
}

.salvage-table {
  width: 100%;
  border: 1px solid #ddd;
  text-align: center;
  text-transform: capitalize;
}

.salvage-table th,
.salvage-table td {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

.table-image {
  width: 50px;
  height: 50px;
  object-fit: cover;
}
.flex {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.gap-4 {
  gap: 1rem;
}

.cards {
  background-color: #fff;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: calc(33.33% - 1rem); /* Ensure three cards fit in one row */
  box-sizing: border-box;
}

.card h3 {
  margin-bottom: 1rem;
}
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.document-card-content {
  padding: 16px;
}

.document-file-type {
  font-size: 18px;
  color: #007bff;
}

.grid-containerimage {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  gap: 15px; /* Space between columns */
  width: 100%; /* Full width of the parent container */
}

.image-card {
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  width: 100%; /* Ensure full width for each card */
  padding: 10px;
  max-width: 500px; /* Optional: Limit the maximum width */
}

.image-wrapper {
  width: 100%;
}

.image-card img {
  width: 100%; /* Ensure image fills its container */
  height: 350px;
  object-fit: cover; /* Ensure image covers the container */
  border-radius: 10px;
  margin-bottom: 20px;
}

.image-card p {
  padding: 5px;
  font-size: 16px;
  text-transform: capitalize;
  line-height: 2;
}

.no-report-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 80vh;
  background-color: #f9f9f9; /* Light gray background */
  text-align: center;
  width: 1000px;
  color: #555; /* Muted text color */
  font-family: "Arial", sans-serif;
}

.no-report-message {
  font-size: 24px; /* Large font size for emphasis */
  font-weight: bold;
  margin-bottom: 10px;
}

.no-report-subtext {
  font-size: 16px;
  color: #888; /* Softer text for subtext */
}

.no-report-icon {
  font-size: 60px; /* Large icon */
  color: #007bff; /* Blue color */
  margin-bottom: 20px;
  animation: bounce 1.5s infinite; /* Add subtle animation */
}

/* Bounce animation for the icon */
@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.salvage-card {
  background-color: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  margin: 20px auto;
}

.card-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.card-amount {
  font-size: 1.2rem;
  font-weight: 500;
  color: #4caf50; /* Green color for amount */
  margin-bottom: 8px;
}

.card-description {
  font-size: 1rem;
  color: #555;
}

body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  margin: 0;
  padding: 20px;
  background-color: #f9f9f9;
}
.container {
  max-width: 800px;
  margin: 0 auto;
  background-color: white;
  padding: 20px;
  border: 1px solid #ddd;
}
.header {
  text-align: center;
  margin-bottom: 10px;
}
.header h1 {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
}
.header p {
  margin: 5px 0;
}
.report-title {
  text-align: center;
  margin-bottom: 10px;
  font-weight: bold;
}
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
}
th {
  background-color: #f2f2f2;
}
.section-title {
  font-weight: bold;
}
.section-content {
  border: 1px solid #333;
  padding: 10px;
  margin-bottom: 20px;
}
.conclusion {
  margin-top: 20px;
  margin-bottom: 20px;
}
.signature {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}
.signature-box {
  width: 45%;
}
.stamp {
  border: 1px solid #333;
  padding: 10px;
  width: 200px;
  text-align: center;
  margin-top: 10px;
}
.horizontal-tables {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}
.customer-info,
.insurance-info {
  width: 48%;
}
.inline-tables {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}
.car-details,
.accident-policy-details {
  width: 48%;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header .btn-link {
  padding: 0;
  margin: 0;
  color: #000; /* Adjust color as needed */
  font-size: 1.25rem; /* Adjust size as needed */
}

.modal-header .btn-link:hover {
  color: #007bff; /* Change color on hover */
}

.modal-header .btn-close {
  margin-left: auto; /* Ensure close button stays on the far right */
}
</style>
