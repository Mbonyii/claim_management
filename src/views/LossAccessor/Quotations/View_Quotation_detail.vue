<template>
  <div class="page">
    <div class="mb-4" style="margin-top: 80px">
      <h1 class="text-center mb-4">Quotation Detail</h1>
      <div class="grid-container">
        <!-- Customer Information Card -->
        <div class="card mb-3">
          <div class="card-body">
            <h5 class="card-title mb-3">Customer Information</h5>
            <div class="table-card">
              <table class="table mb-0">
                <tbody>
                  <tr>
                    <td class="fw-semibold">Claim Number</td>
                    <td>{{ quotation.claimNumber }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Customer Name</td>
                    <td>{{ quotation.customerName }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Phone Number</td>
                    <td>{{ quotation.phoneNumber }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Vehicle Plate</td>
                    <td>{{ quotation.vehiclePlate }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Insurance Starting Date</td>
                    <td>{{ formatDate(quotation.startingdate) }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Insurance Expire Date</td>
                    <td>{{ formatDate(quotation.expiredate) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Loss Accessor Information Card -->
        <div class="card mb-3">
          <div class="card-body">
            <h5 class="card-title mb-3">Company Information</h5>
            <div class="table-card">
              <table class="table mb-0">
                <tbody>
                  <tr>
                    <td class="fw-semibold">Name</td>
                    <td>{{ quotation.company.companyName }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Email</td>
                    <td>{{ quotation.company.email }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Phone</td>
                    <td>{{ quotation.company.phoneNumber }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Deadline</td>
                    <td>
                      <!-- Countdown Timer -->
                      <div v-if="countdownPassed" class="text-danger mb-2">
                        <h5>Deadline has passed!</h5>
                      </div>
                      <div v-else class="mb-3">
                        <td class="mb-1">
                          {{ countdown.days }}d {{ countdown.hours }}h
                          {{ countdown.minutes }}m {{ countdown.seconds }}s
                        </td>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Damage & Inspection Card -->
        <div class="card mb-3">
          <div class="card-body">
            <!-- Dropdown (Optional) -->
            <div class="mb-4"></div>
            <!-- Table -->
            <div class="table-card">
              <h5 class="card-title" style="padding-left: 15px">
                Insurance Information
              </h5>
              <table class="table mb-0">
                <tbody>
                  <tr>
                    <td class="fw-semibold">insured Value</td>
                    <td>{{ quotation.insuredvalue }}</td>
                  </tr>

                  <tr>
                    <td class="fw-semibold">Type of cover</td>
                    <td>{{ quotation.typeofcover }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Inspection Address</td>
                    <td>{{ quotation.inspectionAddress }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Deadline Date</td>
                    <td>{{ formatDate(quotation.deadlineDate) }}</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">Quotation Value</td>
                    <td>{{ quotation.quotationValue }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Supporting Documents and Quotation File Card -->
        <div class="card">
          <div class="card-body">
            <!-- Quotation File Section -->
            <h5 class="card-title mb-3">Quotation File</h5>
            <div class="border rounded border-dashed p-2 mb-4">
              <div class="d-flex align-items-center">
                <!-- Quotation File Icon -->
                <div class="flex-shrink-0 me-3">
                  <div class="avatar-sm">
                    <div
                      class="avatar-title bg-light text-secondary rounded fs-24"
                    >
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
      </div>

      <!-- Buttons -->
      <div class="button-group">
        <button class="btn btn-secondary mb-3" @click="goBack">
          <i class="ri-arrow-left-line align-middle me-1"></i> Go Back
        </button>
        <button
          v-if="
            quotation.complite_status === 'SUBMITTED' ||
            quotation.complite_status === 'PENDING'
          "
          class="btn btn-secondary mb-3"
          style="padding: 15px"
          @click="openEditModal"
        >
          {{ buttonText }}
        </button>
        <!-- Only display the button if the quotation is submitted -->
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
  </div>

  <div
    class="modal fade"
    id="editQuotationModal"
    tabindex="-1"
    aria-labelledby="editQuotationModalLabel"
  >
    <div class="modal-dialog modal-dialog-centered modal-xx" id="modal">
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
          <form @submit.prevent="saveData">
            <!-- Description for the Form -->
            <p style="text-align: center">
              Please fill out this form with the appropriate details. All fields
              marked with an asterisk (*) are mandatory and must be filled in
              order to submit the quotation.
            </p>

            <div class="d-flex">
              <!-- Left Side -->
              <div class="flex-1 pr-4" style="width: 545px; margin: 10px">
                <!-- Accident Description -->
                <div class="mb-3">
                  <label for="accidentDescription" class="form-label"
                    >Accident Description</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <textarea
                    v-model="form.accidentDescription"
                    class="form-control"
                    placeholder="Enter accident description"
                    style="height: 120px"
                  ></textarea>
                </div>

                <!-- Course of Accident -->
                <div class="mb-3">
                  <label for="courseOfAccident" class="form-label"
                    >Couse of Accident</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <textarea
                    v-model="form.courseOfAccident"
                    class="form-control"
                    placeholder="Enter Course of Accident"
                    style="height: 120px"
                  ></textarea>
                </div>

                <!-- Policy Investigation -->
                <div class="mb-3">
                  <label for="policyInvestigation" class="form-label"
                    >Police Investigation</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1px"
                    color="orange"
                  />
                  <textarea
                    v-model="form.policyInvestigation"
                    class="form-control"
                    placeholder="Enter Policy Investigation "
                    style="height: 120px"
                  ></textarea>
                </div>

                <!-- Third Party Aspect -->
                <div class="mb-3">
                  <label for="thirdPartyAspect" class="form-label"
                    >Third Party Aspect</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <textarea
                    v-model="form.thirdPartyAspect"
                    class="form-control"
                    placeholder="Enter third party aspect"
                    style="height: 120px"
                  ></textarea>
                </div>
                <div style="margin-top: 30px">
                  <label for="carmodel" class="form-label">Vehicle model</label>
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <input
                    type="text"
                    class="form-control"
                    v-model="form.carmodel"
                    placeholder="Enter Vehicle model"
                  />
                </div>
                <div style="margin-top: 30px">
                  <label for="chasinumber" class="form-label"
                    >Chasis Number</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <input
                    type="text"
                    class="form-control"
                    v-model="form.chasisnumber"
                    placeholder="Enter your chasis number"
                  />
                </div>
                <div style="margin-top: 30px">
                  <label for="" class="form-label" garage
                    >Garage repair (workshop)</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <input
                    type="text"
                    class="form-control"
                    v-model="form.garage"
                    placeholder="Enter garage name "
                  />
                </div>
              </div>

              <!-- Right Side -->
              <div class="flex-1 pl-4" style="width: 545px; margin: 10px">
                <!-- Policy Liability -->
                <div class="mb-3">
                  <label for="policyLiability" class="form-label"
                    >Policy Liability</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <textarea
                    v-model="form.policyLiability"
                    class="form-control"
                    placeholder="Enter Policy Liability"
                    style="height: 120px"
                  ></textarea>
                </div>

                <!-- Survey -->
                <div class="mb-3">
                  <label for="survey" class="form-label">Survey</label>
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <textarea
                    v-model="form.survey"
                    class="form-control"
                    placeholder="Enter Survey"
                    style="height: 120px"
                  ></textarea>
                </div>

                <!-- Adequacy of Sum Insured -->
                <div class="mb-3">
                  <label for="adequacySumInsured" class="form-label"
                    >Adequacy of Sum Insured</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <textarea
                    v-model="form.adequacySumInsured"
                    class="form-control"
                    placeholder="Enter Adequacy of Sum Insured"
                    style="height: 120px"
                  ></textarea>
                </div>

                <!-- Conclusion -->
                <div class="mb-3">
                  <label for="conclusion" class="form-label">Conclusion</label>
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <textarea
                    v-model="form.conclusion"
                    class="form-control"
                    placeholder="Enter Conclusion"
                    style="height: 120px"
                  ></textarea>
                </div>
                <div style="margin-top: 30px">
                  <label for="carmake" class="form-label">Vehicle make </label>
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />
                  <input
                    type="text"
                    class="form-control"
                    v-model="form.carmake"
                    placeholder="Enter Vehicle make "
                  />
                </div>
                <div style="margin-top: 30px">
                  <label for="validityofdriver" class="form-label"
                    >Does Driver Have Validity License ?
                  </label>
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />

                  <select class="form-control" v-model="form.driver">
                    <option value="">Validity of Driver’s License</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div style="margin-top: 30px">
                  <label for="year" class="form-label"
                    >Does any bodily injuries (if yes explain it in incident
                    detail)</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />

                  <select class="form-control" v-model="form.bodyinjury">
                    <option value="">
                      Does Accident couse any body injury
                    </option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>
              <div class="flex-1 pl-4" style="width: 545px; margin: 10px">
                <!-- Incident Details -->
                <div class="mb-3">
                  <label for="incidentDetails" class="form-label"
                    >Incident Details</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />

                  <textarea
                    v-model="form.incidentDetails"
                    class="form-control"
                    placeholder="Enter incident details"
                    style="height: 120px"
                  ></textarea>
                </div>
                <!-- Driver Witness Information -->
                <div class="mb-3">
                  <label for="driverWitnessInfo" class="form-label">
                    Witness Information</label
                  >
                  <!-- <font-awesome-icon icon="asterisk" style="margin-left:5px" size="1x" color="orange" /> -->

                  <textarea
                    v-model="form.driverWitnessInfo"
                    class="form-control"
                    placeholder="Enter detail of any witness"
                    style="height: 120px"
                  ></textarea>
                </div>
                <!-- Regulatory Compliance -->
                <div class="mb-3">
                  <label for="regulatoryCompliance" class="form-label"
                    >Regulatory Compliance</label
                  >
                  <textarea
                    v-model="form.regulatoryCompliance"
                    class="form-control"
                    placeholder="Enter regulatory Compliance"
                    style="height: 120px"
                  ></textarea>
                </div>
                <!-- Recommendation -->
                <div class="mb-3">
                  <label for="recommendation" class="form-label"
                    >Recommendation</label
                  >

                  <textarea
                    v-model="form.recommendation"
                    class="form-control"
                    placeholder="Enter your recommendation"
                    style="height: 120px"
                  ></textarea>
                </div>
                <div style="margin-top: 30px">
                  <label for="manufactureyear" class="form-label"
                    >year of manufacture</label
                  >
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />

                  <input
                    type="text"
                    class="form-control"
                    v-model="form.caryear"
                    placeholder="Year of manufacture"
                  />
                </div>
                <div style="margin-top: 30px">
                  <label for="year" class="form-label"
                    >Is aNY third party involvement ?
                  </label>

                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />

                  <select class="form-control" v-model="form.thirdparty">
                    <option value="">is any third party involves</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div style="margin-top: 30px">
                  <label for="year" class="form-label">Date Of Accident</label>
                  <font-awesome-icon
                    icon="asterisk"
                    style="margin-left: 5px"
                    size="1x"
                    color="orange"
                  />

                  <input
                    type="date"
                    class="form-control"
                    style="text-transform: capitalize"
                    v-model="form.dateofloss"
                    placeholder="year of manufacture"
                  />
                </div>
              </div>
            </div>

            <!-- Supporting Documents -->
            <div class="mb-4" style="margin-top: 20px; margin-left: 10px">
              <label
                for="supportingDocuments"
                class="form-label"
                style="margin-right: 10px"
                >Supporting Documents</label
              >
              (Agreement Documents between Loss Assessor & Garage )
              <div
                v-for="(doc, index) in form.supportingDocuments"
                :key="index"
                class="d-flex mb-2"
              >
                <input
                  type="file"
                  name="supportingDocuments"
                  :id="'supportingDocuments' + index"
                  class="form-control mr-2"
                  @change="handleFileChange($event, index, 'document')"
                />
                <!-- Display preview for existing documents -->
                <a
                  v-if="doc.preview"
                  :href="doc.preview"
                  target="_blank"
                  class="btn btn-link"
                >
                  View Document
                </a>
              </div>
              <button
                type="button"
                class="btn btn-sm btn-primary mt-2"
                @click="addRow('document')"
              >
                <i class="ri-add-line"></i> Add More Document
              </button>
            </div>

            <!-- Supporting Images -->
            <div class="mb-4" style="margin-top: 20px; margin-left: 10px">
              <label for="supportingImages" class="form-label"
                >Supporting Images</label
              >

              ( Include a full image of the vehicle with the plate in the first
              row, followed by images and details of all parts to be repaired or
              replaced.)
              <div
                v-for="(image, index) in form.supportingImages"
                :key="index"
                class="d-flex mb-2"
              >
                <input
                  type="file"
                  name="supportingImages"
                  :id="'supportingImages' + index"
                  class="form-control mr-2"
                  @change="handleFileChange($event, index, 'image')"
                />
                <!-- Display preview for existing images -->
                <img
                  v-if="image.preview"
                  :src="image.preview"
                  alt="Preview"
                  style="max-width: 100px; max-height: 100px"
                />
                <textarea
                  v-model="image.description"
                  class="form-control"
                  placeholder="Description of vehicle part image"
                  rows="2"
                  style="height: 5px"
                ></textarea>
                <button
                  type="button"
                  class="btn btn-sm btn-danger ml-2 p-2"
                  @click="removeRow('image', index)"
                >
                  <i class="ri-delete-bin-5-line"></i>
                </button>
              </div>
              <button
                type="button"
                class="btn btn-sm btn-primary mt-2"
                @click="addRow('image')"
              >
                <i class="ri-add-line"></i> Add More Image
              </button>
            </div>

            <div class="salvage-details mb-3">
              <div
                style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
              >
                <h1
                  style="
                    text-align: center;
                    font-size: 25px;
                    text-transform: capitalize;
                    padding: 20px;
                  "
                >
                  add salvage detail
                </h1>
                <font-awesome-icon
                  icon="asterisk"
                  style="margin-left: 5px"
                  size="1x"
                  color="orange"
                />
              </div>

              <h1
                style="
                  font-size: 20px;
                  text-transform: capitalize;
                  padding: 20px;
                "
              >
                read instruction before submit report
              </h1>
              <!-- Accordion -->
              <div class="accordion" id="instructionAccordion">
                <!-- Note 1 Accordion Item -->
                <div class="accordion-item" style="margin: 12px">
                  <h2 class="accordion-header" id="headingOne">
                    <button
                      class="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      <i class="bi bi-caret-down-fill"></i> Note 1: Salvage
                      Amount Submission Instructions
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    class="accordion-collapse collapse show"
                    aria-labelledby="headingOne"
                    data-bs-parent="#instructionAccordion"
                  >
                    <div class="accordion-body">
                      <p style="padding: 2px; line-height: 2">
                        When submitting a salvage amount, ensure that the item
                        names used follow the standard technical naming system,
                        so that the system can suggest the correct name as you
                        begin typing. If the system doesn't suggest a name, make
                        sure you use the correct and accurately spelled English
                        name. For accurate names, use trusted platforms such as
                        Toyo DIY, OEM Trade, and others. The goal is to use
                        consistent terminology.
                        <a href="https://www.toyodiy.com" target="_blank"
                          >Toyo DIY</a
                        >
                        |
                        <a href="https://www.oemtrade.com" target="_blank"
                          >OEM Trade</a
                        >
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Note 2 Accordion Item -->
                <div class="accordion-item" style="margin: 12px">
                  <h2 class="accordion-header" id="headingTwo">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      <i class="bi bi-caret-down-fill"></i> Note 2: Quotation
                      Input Instructions
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    class="accordion-collapse collapse"
                    aria-labelledby="headingTwo"
                    data-bs-parent="#instructionAccordion"
                  >
                    <div class="accordion-body">
                      <p>
                        1. Begin by entering the item name, followed by the unit
                        price and quantity.
                      </p>
                      <p>
                        2. If the decision is repair, indicate that the item has
                        been repaired and will not be returned to the vehicle.
                        For repairs, bypass the unit price and quantity by
                        setting both to zero, and include the value in the total
                        deviation.
                      </p>
                      <p>
                        3. After completing the above, specify where the prices
                        were sourced from, whether from a spare parts shop or
                        the garage, and provide a phone number.
                      </p>
                      <p>
                        4. Next, go to the second line, choose the "decision"
                        from the dropdown menu. This will indicate whether the
                        part was repaired and reattached to the vehicle (repair)
                        or is permanently removed (replace).
                      </p>
                      <p>
                        5. If you select "replace", it’s mandatory to upload the
                        salvage image and provide the salvage value.
                      </p>
                      <p>
                        6. Afterward, select the part's condition: whether it is
                        new or used. If it's new, indicate its authenticity
                        (whether it is OEM or not).
                      </p>
                      <p>
                        7 .The total deviation refers to the final amount
                        payable after accounting for all salvage values. Include
                        a full image of the vehicle with the plate in the first
                        row, followed by images and descriptions of all parts to
                        be repaired or replaced. This helps assess the amount of
                        deviation after considering the salvage value of the
                        parts.
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Note 3 Accordion Item -->
                <div class="accordion-item" style="margin: 12px">
                  <h2 class="accordion-header" id="headingThree">
                    <button
                      class="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                      <i class="bi bi-caret-down-fill"></i> Note 3: Saving the
                      Quotation
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    class="accordion-collapse collapse"
                    aria-labelledby="headingThree"
                    data-bs-parent="#instructionAccordion"
                  >
                    <div class="accordion-body">
                      <p>
                        When you are not yet done making your report, instead of
                        clicking "Save Quotation," click "Save as Draft" to
                        ensure your progress is saved. This allows you to return
                        later and continue from where you left off. Please
                        follow the guidelines and instructions carefully to
                        ensure accuracy. Thank you for adhering to the
                        procedures.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <table class="table">
                <!-- First Header Section -->
                <thead>
                  <tr>
                    <th>Item Name</th>
                    <th>Unit Price</th>
                    <th>Quantity</th>
                    <th>Product Source</th>
                    <th>Phone Number</th>

                    <th>Action</th>
                  </tr>
                </thead>

                <!-- First Table Body Section -->
                <tbody>
                  <tr v-for="(row, index) in form.salvageRows" :key="index">
                    <td>
                      <div class="autocomplete" style="position: relative">
                        <input
                          type="text"
                          class="form-control"
                          placeholder="Item Name"
                          v-model="form.salvageRows[index].itemName"
                          @input="fetchSuggestions(index)"
                          @focus="setActiveInput(index)"
                          @keydown.down.prevent="highlightNext"
                          @keydown.up.prevent="highlightPrevious"
                          @keydown.enter.prevent="selectSuggestion"
                        />
                        <!-- Suggestions appear only for the active input -->
                        <ul
                          v-if="
                            activeInputIndex === index &&
                            suggestions.length &&
                            showSuggestions
                          "
                          class="suggestion-list"
                          style="
                            position: absolute;
                            top: 100%;
                            left: 0;
                            z-index: 1000;
                            background: white;
                            border: 1px solid #ddd;
                            width: 100%;
                            max-height: 200px;
                            overflow-y: auto;
                            list-style: none;
                            padding: 0;
                            margin: 0;
                          "
                        >
                          <li
                            v-for="(suggestion, suggestionIndex) in suggestions"
                            :key="suggestionIndex"
                            :class="{
                              highlighted: highlightedIndex === suggestionIndex,
                            }"
                            @mousedown="
                              selectSuggestion(suggestionIndex, index)
                            "
                            style="padding: 8px; cursor: pointer"
                          >
                            {{ suggestion.itemName }}
                          </li>
                        </ul>
                      </div>
                    </td>

                    <td>
                      <input
                        type="text"
                        class="form-control"
                        placeholder="Unit Price"
                        :value="formatNumberWithCommas(row.unitPrice)"
                        @input="handleNumberInput($event, 'unitPrice', index)"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        class="form-control"
                        placeholder="Quantity"
                        v-model="row.quantity"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        class="form-control"
                        placeholder="Spare Part Shop"
                        v-model="row.sparePart"
                      />
                    </td>
                    <td>
                      <input
                        type="tel"
                        class="form-control"
                        placeholder="Phone Number"
                        v-model="row.spareNumber"
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        class="btn btn-danger"
                        @click="removeSalvageRow(index)"
                      >
                        <i class="ri ri-delete-bin-7-line"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>

                <!-- Second Header Section for Decision and additional fields -->
                <thead>
                  <tr>
                    <th>Decision</th>
                    <th
                      v-if="
                        form.salvageRows.some((row) => row.action === 'replace')
                      "
                    >
                      Image
                    </th>
                    <th
                      v-if="
                        form.salvageRows.some((row) => row.action === 'replace')
                      "
                    >
                      Salvage Amount
                    </th>
                    <th
                      v-if="
                        form.salvageRows.some((row) => row.action === 'replace')
                      "
                    >
                      Condition
                    </th>
                    <th v-if="shouldShowAuthenticity">Authenticity</th>
                  </tr>
                </thead>

                <!-- Second Table Body Section for the inputs related to the second header -->
                <tbody>
                  <tr v-for="(row, index) in form.salvageRows" :key="index">
                    <td>
                      <select
                        class="form-control"
                        v-model="row.action"
                        @change="resetCondition(row)"
                      >
                        <option value="replace">Replace</option>
                        <option value="repair">Repair</option>
                      </select>
                    </td>

                    <td v-if="row.action === 'replace'">
                      <input
                        type="file"
                        class="form-control"
                        @change="handleFileUpload($event, index)"
                      />
                      <img
                        v-if="row.preview"
                        :src="row.preview"
                        alt="Preview"
                        style="max-width: 100px; max-height: 100px"
                      />
                    </td>
                    <td v-if="row.action === 'replace'">
                      <input
                        type="text"
                        class="form-control"
                        placeholder="Salvage Amount"
                        :value="formatNumberWithCommas(row.salvageAmount)"
                        @input="
                          handleNumberInput($event, 'salvageAmount', index)
                        "
                      />
                    </td>

                    <td v-if="row.action === 'replace'">
                      <select
                        class="form-control"
                        v-model="row.condition"
                        @change="handleConditionChange(row)"
                      >
                        <option value="brandNew">Brand New</option>
                        <option value="used">Used</option>
                      </select>
                    </td>

                    <td v-if="row.condition === 'brandNew'">
                      <select class="form-control" v-model="row.Authenticity">
                        <option value="original">
                          OEM (Original Equipment Manufacturer)
                        </option>
                        <option value="aftermarket">Aftermarket</option>
                        <option value="genuine">Genuine</option>
                        <option value="nonOEM">Non-OEM</option>
                        <option value="reconditioned">Reconditioned</option>
                        <option value="remanufactured">Remanufactured</option>
                        <option value="refurbished">Refurbished</option>
                      </select>
                    </td>

                    <td>
                      <button
                        type="button"
                        class="btn btn-danger"
                        @click="removeSalvageRow(index)"
                      >
                        <i class="ri ri-delete-bin-7-line"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>

              <!-- Supporting Images -->
              <div class="mb-4" style="margin-top: 20px; margin-left: 10px">
                <label for="supportingImages" class="form-label"
                  >Total deviation</label
                >

                <div class="d-flex mb-2">
                  <input
                    type="text"
                    name="total_deviation"
                    placeholder="Enter the number of deviation"
                    :value="formatNumberWithCommas(form.total_deviation)"
                    @input="handleNumberInput($event, 'total_deviation')"
                    class="form-control mr-2"
                    required
                  />

                  <textarea
                    class="form-control"
                    placeholder="Description of deviation"
                    rows="2"
                    style="height: 5px"
                    v-model="form.deviation_descriptions"
                  ></textarea>
                </div>
              </div>
              <button
                type="button"
                class="btn btn-success"
                @click="addSalvageRow"
              >
                <i class="ri ri-add-line"></i> Add More Row
              </button>
            </div>
            <div class="d-flex justify-content-between align-items-center mt-4">
              <button
                type="button"
                class="btn btn-outline-secondary me-2"
                @click="loadFormFromLocalStorage"
                v-if="!isSubmitting && !isEditing"
                >
                <i class="ri-download-line"></i> Load Draft
              </button>

              <button
                type="submit"
                class="btn btn-primary"
                :disabled="isSubmitting"
              >
                <span v-if="isSubmitting">
                  <span
                    class="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Submitting...
                </span>
                <span v-else>
                  {{ buttonText }}
                </span>
              </button>

              <div v-if="lastSavedTime" class="text-muted small">
                Last saved: {{ lastSavedTime }}
              </div>
            </div>

            <div v-if="submitError" class="alert alert-danger mt-3">
              {{ submitError }}
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { QuotationService } from "../../../services/LossAccessor/quotation";
import Swal from "sweetalert2";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default {
  name: "QuotationDetail",
  data() {
    return {
      isEditing: false,
      quotation: {},
      selectedFile: null,
      countdown: {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      },
      totalItems: 0,
      totalAmount: 0,
      totalTaxes: 0,
      suggestions: [],
      showSuggestions: false,
      highlightedIndex: -1,
      activeInputIndex: null,
      isSubmitting: false,
      submitError: null,
      lastSavedTime: null,
      storageKey: null,
      form: {
        accidentDescription: "",
        courseOfAccident: "",
        policyInvestigation: "",
        thirdPartyAspect: "",
        policyLiability: "",
        survey: "",
        adequacySumInsured: "",
        conclusion: "",
        recommendation: "",
        incidentDetails: "",
        driverWitnessInfo: "",
        regulatoryCompliance: "",
        carmodel: "",
        chasisnumber: "",
        garage: "",
        carmake: "",
        bodyinjury: "",
        caryear: "",
        thirdparty: "",
        dateofloss: "",
        driver: "",
        total_deviation: "",
        deviation_descriptions: "",

        supportingDocuments: [{ file: null, preview: null }],
        supportingImages: [{ file: null, description: "", preview: null }],
        salvageRows: [
          {
            itemName: "",
            unitPrice: "",
            quantity: "",
            action: "replace",
            image: null,
            salvageAmount: null,
            preview: null,
            condition: "brandNew",
            Authenticity: "original",
            sparePart: "",
            spareNumber: "",
          },
        ],
      },
      countdownPassed: false,
      intervalId: null,
    };
  },
  computed: {
    buttonText() {
      return this.quotation.accessor_quatation
        ? "Edit Quotation"
        : "Add Quotation Report";
    },

    formattedTotalDeviation() {
      return this.formatNumberWithCommas(this.form.total_deviation);
    },

    formattedSalvageAmounts() {
      return this.form.salvageRows.map((row) =>
        this.formatNumberWithCommas(row.salvageAmount)
      );
    },

    shouldShowAuthenticity() {
      return this.form.salvageRows.every(
        (row) => row.action === "replace" && row.condition === "brandNew"
      );
    },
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
  watch: {
    form: {
      handler(newVal) {
        if (this.storageKey) {
          this.saveFormToLocalStorage();
        }
      },
      deep: true,
    },
  },
  methods: {
    getStorageKey() {
      return `quotationForm_${this.$route.params.id}`;
    },
    // New auto-save methods
    saveFormToLocalStorage() {
      if (this.isEditing) return;
      try {
        const formToSave = {
          ...this.form,
          supportingDocuments: this.form.supportingDocuments.map((doc) => ({
            preview: doc.preview ? doc.preview.split("/").pop() : null,
          })),
          supportingImages: this.form.supportingImages.map((img) => ({
            description: img.description,
            preview: img.preview ? img.preview.split("/").pop() : null,
          })),
          salvageRows: this.form.salvageRows.map((row) => ({
            ...row,
            preview: row.preview ? row.preview.split("/").pop() : null,
          })),
        };

        localStorage.setItem(this.storageKey, JSON.stringify(formToSave));
        this.lastSavedTime = new Date().toLocaleTimeString();
      } catch (error) {
        console.error("Error saving form to local storage:", error);
      }
    },

    loadFormFromLocalStorage() {
      if (this.isEditing) return;

      if (!this.storageKey) return;

      const savedForm = localStorage.getItem(this.storageKey);
      if (savedForm) {
        try {
          const parsedForm = JSON.parse(savedForm);

          this.form.supportingDocuments = parsedForm.supportingDocuments.map(
            (doc) => ({
              ...doc,
              file: null,
              preview: doc.preview ? this.fileUrl(doc.preview) : null,
            })
          );

          this.form.supportingImages = parsedForm.supportingImages.map(
            (img) => ({
              ...img,
              file: null,
              preview: img.preview ? this.fileUrl(img.preview) : null,
            })
          );

          this.form.salvageRows = parsedForm.salvageRows.map((row) => ({
            ...row,
            image: null,
            preview: row.preview ? this.fileUrl(row.preview) : null,
          }));

          const {
            supportingDocuments,
            supportingImages,
            salvageRows,
            ...rest
          } = parsedForm;
          this.form = { ...this.form, ...rest };

          Swal.fire({
            icon: "success",
            title: "Draft loaded",
            text: "Your unsaved changes have been restored",
            timer: 2000,
            showConfirmButton: false,
          });
        } catch (error) {
          console.error("Error loading form:", error);
        }
      } else {
        Swal.fire({
          icon: "info",
          title: "No draft found",
          text: "There are no unsaved changes to restore",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    },

    clearPersistedForm() {
      if (this.storageKey) {
        localStorage.removeItem(this.storageKey);
      }
    },

    // Existing methods remain the same until saveData()
    setActiveInput(index) {
      this.activeInputIndex = index;
    },

    formatNumberWithCommas(value) {
      if (value === null || value === undefined) return "";
      const num = value.toString().replace(/\D/g, "");
      return num.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    parseFormattedNumber(formattedValue) {
      if (formattedValue === null || formattedValue === undefined) return 0;
      return parseInt(formattedValue.toString().replace(/\D/g, "")) || 0;
    },

    handleNumberInput(event, field, index = null) {
      let rawValue = event.target.value;
      const formattedValue = this.formatNumberWithCommas(rawValue);
      event.target.value = formattedValue;

      if (index !== null) {
        this.form.salvageRows[index][field] =
          this.parseFormattedNumber(formattedValue);
      } else {
        this.form[field] = this.parseFormattedNumber(formattedValue);
      }
    },

    ensureEmptyDocumentRow() {
      if (this.form.supportingDocuments.length === 0) {
        this.form.supportingDocuments.push({ file: null, preview: null });
      }
    },

    async fetchSuggestions(index) {
      if (this.activeInputIndex !== index) return;

      const row = this.form.salvageRows[index];
      if (!row || !row.itemName) {
        this.suggestions = [];
        this.showSuggestions = false;
        return;
      }

      const searchQuery = row.itemName.trim();
      if (!searchQuery) {
        this.suggestions = [];
        this.showSuggestions = false;
        return;
      }

      try {
        const suggestions = await QuotationService.fetchSuggestions(
          searchQuery
        );
        this.suggestions = suggestions;
        this.showSuggestions = suggestions.length > 0;
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        this.suggestions = [];
        this.showSuggestions = false;
      }
    },

    selectSuggestion(suggestionIndex, inputIndex) {
      if (this.activeInputIndex !== inputIndex) return;
      const suggestion = this.suggestions[suggestionIndex];
      this.form.salvageRows[inputIndex].itemName = suggestion.itemName;
      this.suggestions = [];
      this.showSuggestions = false;
      this.activeInputIndex = null;
    },

    navigateToReport() {
      const quotationId = this.quotation.id;
      const encodedId = btoa(quotationId);
      this.$router.push({
        name: "review-Accessor-report",
        params: { id: encodedId },
      });
    },

    async fetchQuotationReport() {
      try {
        const id = this.$route.params.id;
        const data = await QuotationService.fetchQuotationReport(id);
        this.data = data;
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    },

    addRow(type) {
      if (type === "document") {
        this.form.supportingDocuments.push({ file: null, preview: null });
      } else if (type === "image") {
        this.form.supportingImages.push({
          file: null,
          description: "",
          preview: null,
        });
      }
    },

    removeRow(type, index) {
      if (type === "document") {
        this.form.supportingDocuments.splice(index, 1);
        this.ensureEmptyDocumentRow();
      } else if (type === "image") {
        this.form.supportingImages.splice(index, 1);
      }
    },

    handleFileChange(event, index, type) {
      const file = event.target.files[0];
      if (type === "document") {
        if (file) {
          this.form.supportingDocuments[index].file = file;
          this.form.supportingDocuments[index].preview =
            URL.createObjectURL(file);
        } else {
          this.form.supportingDocuments[index].file =
            this.form.supportingDocuments[index].file || null;
          this.form.supportingDocuments[index].preview =
            this.form.supportingDocuments[index].preview || null;
        }
      } else if (type === "image") {
        if (file) {
          this.form.supportingImages[index].file = file;
          this.form.supportingImages[index].preview = URL.createObjectURL(file);
        } else {
          this.form.supportingImages[index].file =
            this.form.supportingImages[index].file || null;
          this.form.supportingImages[index].preview =
            this.form.supportingImages[index].preview || null;
        }
      }
    },

    handleFileUpload(event, index) {
      const file = event.target.files[0];
      if (file) {
        this.form.salvageRows[index].image = file;
        this.form.salvageRows[index].preview = URL.createObjectURL(file);
      } else {
        this.form.salvageRows[index].image =
          this.form.salvageRows[index].image || null;
        this.form.salvageRows[index].preview =
          this.form.salvageRows[index].preview || null;
      }
    },

    updateTotals() {
      this.totalItems = this.form.salvageRows.length;
      this.totalAmount = this.form.salvageRows.reduce(
        (sum, row) =>
          sum + (parseFloat(row.unitPrice) * parseFloat(row.quantity) || 0),
        0
      );
      this.totalTaxes = this.totalAmount * 0.18;
    },

    resetCondition(row) {
      if (row.action === "repair") {
        row.condition = "";
        row.Authenticity = "";
      }
      this.updateTotals();
    },

    addSalvageRow() {
      this.form.salvageRows.push({
        itemName: "",
        unitPrice: "",
        quantity: "",
        action: "replace",
        image: null,
        salvageAmount: null,
        condition: "brandNew",
        Authenticity: "original",
        sparePart: "",
        spareNumber: "",
      });
      this.updateTotals();
    },

    removeSalvageRow(index) {
      this.form.salvageRows.splice(index, 1);
      this.updateTotals();
    },

    goBack() {
      this.$router.go(-1);
    },

    // Updated saveData method with new functionality
    async saveData() {
      if (this.isSubmitting) return;

      this.isSubmitting = true;
      this.submitError = null;

      try {
        const formData = new FormData();

        // Append text fields
        const textFields = {
          accidentDescription: this.form.accidentDescription,
          courseOfAccident: this.form.courseOfAccident,
          policyInvestigation: this.form.policyInvestigation,
          thirdPartyAspect: this.form.thirdPartyAspect,
          policyLiability: this.form.policyLiability,
          survey: this.form.survey,
          adequacySumInsured: this.form.adequacySumInsured,
          conclusion: this.form.conclusion,
          recommendation: this.form.recommendation,
          incidentDetails: this.form.incidentDetails,
          driverWitnessInfo: this.form.driverWitnessInfo,
          regulatoryCompliance: this.form.regulatoryCompliance,
          total_deviation: this.form.total_deviation,
          deviation_descriptions: this.form.deviation_descriptions,
          carmodel: this.form.carmodel,
          chasisnumber: this.form.chasisnumber,
          garage: this.form.garage,
          carmake: this.form.carmake,
          bodyinjury: this.form.bodyinjury,
          caryear: this.form.caryear,
          thirdparty: this.form.thirdparty,
          dateofloss: this.form.dateofloss,
          driver: this.form.driver,
        };

        Object.keys(textFields).forEach((key) => {
          formData.append(key, textFields[key]);
        });

        // Supporting Documents
        const existingSupportingDocuments = this.form.supportingDocuments
          .filter((doc) => !doc.file && doc.preview)
          .map((doc) => ({
            filename: doc.preview.split("/").pop(),
          }));

        formData.append(
          "existingSupportingDocuments",
          JSON.stringify(existingSupportingDocuments)
        );

        this.form.supportingDocuments.forEach((doc, index) => {
          if (doc.file instanceof File) {
            formData.append("supportingDocuments", doc.file);
          }
          formData.append(
            `supportingDocumentDescriptions[${index}]`,
            doc.description || ""
          );
        });

        // Supporting Images
        const existingSupportingImages = this.form.supportingImages
          .filter((img) => !img.file && img.preview)
          .map((img) => ({
            filename: img.preview.split("/").pop(),
            description: img.description || "",
          }));

        formData.append(
          "existingSupportingImages",
          JSON.stringify(existingSupportingImages)
        );

        this.form.supportingImages.forEach((img, index) => {
          if (img.file instanceof File) {
            formData.append("supportingImages", img.file);
          }
          formData.append(
            `supportingImageDescriptions[${index}]`,
            img.description || ""
          );
        });

        // Salvage Rows
        const existingSalvageImages = this.form.salvageRows
          .filter((row) => !row.image && row.preview)
          .map((row) => ({
            filename: row.preview.split("/").pop(),
          }));

        formData.append(
          "existingSalvageImages",
          JSON.stringify(existingSalvageImages)
        );

        this.form.salvageRows.forEach((row, index) => {
          formData.append(
            `salvageRows[${index}]`,
            JSON.stringify({
              itemName: row.itemName,
              unitPrice: row.unitPrice,
              quantity: row.quantity,
              action: row.action,
              salvageAmount: row.salvageAmount,
              condition: row.condition,
              Authenticity: row.Authenticity,
              spareNumber: row.spareNumber,
              sparePart: row.sparePart,
            })
          );

          if (row.image instanceof File) {
            formData.append("salvageImages", row.image);
          }
        });

        formData.append("quotationId", this.quotation.id);

        if (this.quotation.lossAccessorId) {
          formData.append("lossAccessorId", this.quotation.lossAccessorId);
        }

        if (this.quotation.accessor_quatation?.id) {
          formData.append(
            "accessorQuotationId",
            this.quotation.accessor_quatation.id
          );
        }
        await QuotationService.createQuotation(formData);
        Swal.fire(
          "Success",
          this.quotation.accessor_quatation
            ? "Quotation updated successfully!"
            : "Quotation added successfully!",
          "success"
        );
        this.resetForm();
        this.clearLocalStorage();

        const modal = bootstrap.Modal.getInstance(
          document.getElementById("editQuotationModal")
        );
        modal.hide();
      } catch (error) {
        console.error("Error adding/updating quotation:", error);
        this.submitError = "Failed to add/update quotation. Please try again.";
        Swal.fire("Error", this.submitError, "error");
      } finally {
        this.isSubmitting = false;
      }
    },

    openEditModal() {
      this.isEditing = !!this.quotation.accessor_quatation; // Set to true if editing
      const modal = new bootstrap.Modal(
        document.getElementById("editQuotationModal")
      );
      modal.show();
    },

    formatDateInput(dateString) {
      const date = new Date(dateString);
      return date.toISOString().split("T")[0];
    },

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

    fileUrl(filename) {
      if (!filename) return "";
      const baseURL = import.meta.env.VITE_IMAGE_URL || `${API_URL}/uploads`;

      if (filename.startsWith(baseURL)) {
        return filename;
      }

      return `${baseURL}/${filename.replace(/^\/+/, "")}`;
    },

    openModal(file) {
      if (!file) return;
      this.selectedFile = this.fileUrl(file);
      const modal = new bootstrap.Modal(document.getElementById("pdfModal"));
      modal.show();
    },

    downloadDocument(doc) {
      const link = document.createElement("a");
      link.href = `${API_URL}/api/company/quotation/download/${doc}`;
      link.download = doc;
      link.click();
    },

    startCountdown() {
      const deadline = new Date(this.quotation.deadlineDate).getTime();
      this.intervalId = setInterval(() => {
        const now = new Date().getTime();
        const distance = deadline - now;

        if (distance < 0) {
          this.countdownPassed = true;
          clearInterval(this.intervalId);
        } else {
          this.countdownPassed = false;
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

    resetForm() {
      this.form = {
        accidentDescription: "",
        courseOfAccident: "",
        policyInvestigation: "",
        thirdPartyAspect: "",
        policyLiability: "",
        survey: "",
        adequacySumInsured: "",
        conclusion: "",
        recommendation: "",
        incidentDetails: "",
        driverWitnessInfo: "",
        regulatoryCompliance: "",
        carmodel: "",
        chasisnumber: "",
        garage: "",
        carmake: "",
        bodyinjury: "",
        caryear: "",
        thirdparty: "",
        dateofloss: "",
        driver: "",
        total_deviation: "",
        deviation_descriptions: "",

        supportingDocuments: [{ file: null, preview: null }],
        supportingImages: [{ file: null, description: "", preview: null }],
        salvageRows: [
          {
            itemName: "",
            unitPrice: "",
            quantity: "",
            action: "replace",
            image: null,
            salvageAmount: null,
            preview: null,
            condition: "brandNew",
            Authenticity: "original",
            sparePart: "",
            spareNumber: "",
          },
        ],
      };
    },
    clearLocalStorage() {
      if (this.storageKey) {
        localStorage.removeItem(this.storageKey);
      }
    },
  },
  async created() {
    this.storageKey = this.getStorageKey();
    const hashedId = this.$route.params.id;
    const id = atob(hashedId);
    await this.fetchQuotationById(id);
    await this.fetchQuotationReport(id);
    this.ensureEmptyDocumentRow();

    // Load saved form data if available
    this.loadFormFromLocalStorage();

    // Clear saved data when modal is closed
    const modal = document.getElementById("editQuotationModal");
    if (modal) {
      modal.addEventListener("hidden.bs.modal", () => {
        this.isEditing = false;
      });
    }

    if (this.quotation.accessor_quatation) {
      const accessorQuotation = this.quotation.accessor_quatation;

      const salvageItemNames = JSON.parse(
        accessorQuotation.salvageItemNames || "[]"
      );
      const salvageUnitPrices = JSON.parse(
        accessorQuotation.salvageUnitPrices || "[]"
      );
      const salvageQuantities = JSON.parse(
        accessorQuotation.salvageQuantities || "[]"
      );
      const salvageActions = JSON.parse(
        accessorQuotation.salvageActions || "[]"
      );
      const salvageImages = JSON.parse(
        accessorQuotation.salvageImages || "[]"
      ).map((img) => img.filename || img);
      const salvageAmounts = JSON.parse(
        accessorQuotation.salvageAmounts || "[]"
      );
      const salvageCondtion = JSON.parse(
        accessorQuotation.salvageCondtion || "[]"
      );
      const salvageAutheticity = JSON.parse(
        accessorQuotation.salvageAutheticity || "[]"
      );
      const sparePart = JSON.parse(accessorQuotation.sparePart || "[]");
      const spareNumber = JSON.parse(accessorQuotation.spareNumber || "[]");

      this.form = {
        ...this.form,
        accidentDescription: accessorQuotation.accidentDescription,
        courseOfAccident: accessorQuotation.courseOfAccident,
        policyInvestigation: accessorQuotation.policyInvestigation,
        thirdPartyAspect: accessorQuotation.thirdPartyAspect,
        policyLiability: accessorQuotation.policyLiability,
        survey: accessorQuotation.survey,
        adequacySumInsured: accessorQuotation.adequacySumInsured,
        conclusion: accessorQuotation.conclusion,
        recommendation: accessorQuotation.recommendation,
        incidentDetails: accessorQuotation.incidentDetails,
        driverWitnessInfo: accessorQuotation.driverWitnessInfo,
        regulatoryCompliance: accessorQuotation.regulatoryCompliance,
        total_deviation: accessorQuotation.total_deviation,
        deviation_descriptions: accessorQuotation.deviation_descriptions,
        carmodel: accessorQuotation.carmodel,
        chasisnumber: accessorQuotation.chasisnumber,
        garage: accessorQuotation.garage,
        carmake: accessorQuotation.carmake,
        bodyinjury: accessorQuotation.bodyinjury,
        caryear: accessorQuotation.caryear,
        thirdparty: accessorQuotation.thirdparty,
        dateofloss: accessorQuotation.dateofloss,
        driver: accessorQuotation.driver,
        supportingDocuments: JSON.parse(
          accessorQuotation.supportingDocuments || "[]"
        ).map((doc) => ({
          file: null,
          preview: this.fileUrl(doc.filename),
        })),
        supportingImages: JSON.parse(
          accessorQuotation.supportingImages || "[]"
        ).map((img) => ({
          file: null,
          description: img.description || "",
          preview: this.fileUrl(img.filename),
        })),
        salvageRows: salvageItemNames.map((name, index) => ({
          itemName: name,
          unitPrice: salvageUnitPrices[index],
          quantity: salvageQuantities[index],
          action: salvageActions[index],
          image: null,
          preview: this.fileUrl(salvageImages[index]),
          salvageAmount: salvageAmounts[index],
          condition: salvageCondtion[index],
          Authenticity: salvageAutheticity[index],
          sparePart: sparePart[index],
          spareNumber: spareNumber[index],
        })),
      };
    }
    this.loadFormFromLocalStorage();
  },
  beforeUnmount() {
    clearInterval(this.intervalId);
  },
};
</script>

<style scoped>
.page {
  padding: 20px;
  width: 100%;
}

/* Grid Container Layout */
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 20px;
}

/* Make cards responsive */
.card {
  margin-bottom: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 15px;
}

/* Table Styling */
.table {
  width: 100%;
  margin-bottom: 0;
}

.table td {
  padding: 8px;
}

/* Button Styling */
.button-group {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: flex-start;
}

/* Make buttons adjust on smaller screens */
@media (max-width: 768px) {
  .button-group {
    flex-direction: column;
    align-items: flex-start;
  }
}

.card {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.countdown span {
  font-size: 1.5rem;
  margin-right: 10px;
}
.d-flex {
  display: flex;
  align-items: center;
}

.mr-2 {
  margin-right: 8px;
}

.ml-2 {
  margin-left: 8px;
}

.mt-2 {
  margin-top: 10px;
}

#modal {
  margin-right: 80px;
}
</style>
