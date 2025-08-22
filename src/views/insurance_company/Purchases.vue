<template>
  <div class="page">
    <!-- Title and Subtitle -->
    <div class="mb-4">
      <h1 style="font-size: 22px; margin-top: 20px">Company Sales</h1>
      <p style="margin-bottom: 20px">View your company's sales history</p>
    </div>

    <div class="table_body">
      <!-- Search and Filters -->
      <div class="d-flex justify-content-between mb-4" id="wrap-func-module">
        <div class="d-flex wrapped-children">
          <input
            v-model="searchTerm"
            type="text"
            class="form-control me-3"
            placeholder="Search by item name or buyer..."
          />
          <select v-model="filterPaymentStatus" class="form-control me-3">
            <option value="PENDING">Pending</option>
            <option value="PARTIAL">Partial</option>
            <option value="COMPLETED" selected>Completed</option>
            <option value="REFUNDED">Refunded</option>
          </select>
          <select v-model="filterEmployee" class="form-control me-3">
            <option value="">All Employees</option>
            <option
              v-for="employee in employees"
              :key="employee.id"
              :value="employee.id"
            >
              {{ employee.username || employee.names }}
            </option>
          </select>
          <select v-model="filterBuyer" class="form-control">
            <option value="">All Buyers</option>
            <option v-for="buyer in buyers" :key="buyer.id" :value="buyer.id">
              {{ buyer.name }}
            </option>
          </select>
        </div>

        <!-- Date Range Picker and Clear Filters -->
        <div class="d-flex wrapped-children">
          <input
            v-model="startDate"
            type="date"
            class="form-control me-2"
            placeholder="Start Date"
          />
          <input
            v-model="endDate"
            type="date"
            class="form-control me-3"
            placeholder="End Date"
          />
          <button
            @click="clearFilters"
            class="btn btn-secondary ms-3"
            v-if="hasActiveFilters"
          >
            Clear Filters
          </button>
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="row mb-4">
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card bg-primary text-white">
            <div class="card-body">
              <h6 class="card-title">Total Sales</h6>
              <h4 class="card-text">
                Rwf {{ formatCurrency(summary.totalSales) }}
              </h4>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card bg-success text-white">
            <div class="card-body">
              <h6 class="card-title">Completed Payments</h6>
              <h4 class="card-text">
                Rwf {{ formatCurrency(summary.completedSales) }}
              </h4>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card bg-warning text-white">
            <div class="card-body">
              <h6 class="card-title">Pending Payments</h6>
              <h4 class="card-text">
                Rwf {{ formatCurrency(summary.pendingSales) }}
              </h4>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card bg-info text-white">
            <div class="card-body">
              <h6 class="card-title">Total Items Sold</h6>
              <h4 class="card-text">{{ summary.totalItems }}</h4>
            </div>
          </div>
        </div>
      </div>

      <!-- Desktop Table View -->
      <div class="table-responsive">
        <table class="table align-middle table-nowrap mt-10">
          <thead style="text-align: center; background-color: #e8e9e5">
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Buyer</th>
              <th scope="col">Quantity</th>
              <th scope="col">Price</th>
              <th scope="col">Total</th>
              <th scope="col">Payment Status</th>
              <th scope="col">Payment Method</th>
              <th scope="col">Sold By</th>
              <th scope="col">Sale Date</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="sale in currentSales"
              :key="sale.id"
              style="text-align: center"
            >
              <td>
                <div class="d-flex align-items-center" v-if="sale.SalvageItem">
                  <img
                    :src="getItemImage(sale.SalvageItem?.images)"
                    alt="Item image"
                    style="
                      width: 50px;
                      height: 50px;
                      object-fit: cover;
                      border-radius: 5px;
                    "
                    @error="handleImageError"
                  />
                  <div class="ms-3 text-start">
                    <button
                      @click="showDetailsModal(sale)"
                      class="text-primary fw-bold border-0 bg-transparent p-0 text-start"
                    >
                      {{ sale.SalvageItem.name }}
                    </button>
                    <p class="text-muted small mb-0">
                      {{ sale.SalvageItem.partType }} -
                      {{ sale.SalvageItem.partNumber || "N/A" }}
                    </p>
                  </div>
                </div>
                <div v-else class="text-muted">Item not available</div>
              </td>
              <td>
                <div v-if="sale.Buyer">
                  <strong>{{ sale.Buyer.name }}</strong>
                  <p class="text-muted small mb-0">{{ sale.Buyer.email }}</p>
                </div>
                <div v-else class="text-muted">Buyer not available</div>
              </td>
              <td>{{ sale.quantitySold }}</td>
              <td>Rwf {{ formatCurrency(sale.salePrice) }}</td>
              <td>
                Rwf {{ formatCurrency(sale.salePrice * sale.quantitySold) }}
              </td>
              <td>
                <span
                  :class="`badge bg-${getPaymentStatusBadge(
                    sale.paymentStatus
                  )}`"
                >
                  {{ formatPaymentStatus(sale.paymentStatus) }}
                </span>
              </td>
              <td>{{ formatPaymentMethod(sale.paymentMethod) }}</td>
              <td>
                <div v-if="sale.SalesPerson">
                  <strong>{{
                    sale.SalesPerson.username || sale.SalesPerson.names
                  }}</strong>
                  <p class="text-muted small mb-0">
                    {{ sale.SalesPerson.email }}
                  </p>
                </div>
                <div v-else class="text-muted">N/A</div>
              </td>
              <td>{{ formatDate(sale.saleDate || sale.createdAt) }}</td>
              <td>
                <div class="hstack gap-2 justify-content-center">
                  <button
                    @click="showDetailsModal(sale)"
                    class="btn btn-sm btn-outline-primary"
                    title="View Details"
                  >
                    <i class="ri-eye-line"></i>
                  </button>
                  <button
                    v-if="canUpdatePayment && !sale.transactionReference"
                    @click="showPaymentModal(sale)"
                    class="btn btn-sm btn-outline-success"
                    title="Update Payment"
                  >
                    <i class="ri-money-dollar-circle-line"></i>
                  </button>
                  <button
                    v-if="sale.transactionReference"
                    @click="viewTransactionReference(sale)"
                    class="btn btn-sm btn-outline-info"
                    title="View Transaction Reference"
                  >
                    <i class="ri-file-text-line"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile View -->
      <div class="documented_table">
        <div class="rowz" v-for="sale in currentSales" :key="sale.id">
          <h4>
            Item:
            <span v-if="sale.SalvageItem">
              <button
                @click="showDetailsModal(sale)"
                class="text-primary border-0 bg-transparent p-0 text-start"
              >
                {{ sale.SalvageItem.name }}
              </button>
              <p class="text-muted small mb-0">
                {{ sale.SalvageItem.partType }} -
                {{ sale.SalvageItem.partNumber || "N/A" }}
              </p>
            </span>
            <span v-else class="text-muted">Item not available</span>
          </h4>
          <h4>
            Buyer:
            <span v-if="sale.Buyer">
              <strong>{{ sale.Buyer.name }}</strong>
              <p class="text-muted small mb-0">{{ sale.Buyer.email }}</p>
            </span>
            <span v-else class="text-muted">Buyer not available</span>
          </h4>
          <h4>
            Image:
            <span>
              <img
                :src="getItemImage(sale.SalvageItem?.images)"
                alt="Item image"
                style="
                  width: 50px;
                  height: 50px;
                  object-fit: cover;
                  border-radius: 5px;
                "
                @error="handleImageError"
              />
            </span>
          </h4>
          <h4>
            Quantity: <span>{{ sale.quantitySold }}</span>
          </h4>
          <h4>
            Price: <span>Rwf {{ formatCurrency(sale.salePrice) }}</span>
          </h4>
          <h4>
            Total:
            <span
              >Rwf
              {{ formatCurrency(sale.salePrice * sale.quantitySold) }}</span
            >
          </h4>
          <h4>
            Payment Status:
            <span
              :class="`badge bg-${getPaymentStatusBadge(sale.paymentStatus)}`"
            >
              {{ formatPaymentStatus(sale.paymentStatus) }}
            </span>
          </h4>
          <h4>
            Payment Method:
            <span>{{ formatPaymentMethod(sale.paymentMethod) }}</span>
          </h4>
          <h4>
            Sold By:
            <span v-if="sale.SalesPerson">
              <strong>{{
                sale.SalesPerson.username || sale.SalesPerson.names
              }}</strong>
              <p class="text-muted small mb-0">{{ sale.SalesPerson.email }}</p>
            </span>
            <span v-else class="text-muted">N/A</span>
          </h4>
          <h4>
            Sale Date:
            <span>{{ formatDate(sale.saleDate || sale.createdAt) }}</span>
          </h4>
          <h4 style="display: flex">
            Actions:
            <div class="hstack gap-2">
              <button
                @click="showDetailsModal(sale)"
                class="btn btn-sm btn-outline-primary"
                title="View Details"
              >
                <i class="ri-eye-line"></i>
              </button>
              <button
                v-if="canUpdatePayment && !sale.transactionReference"
                @click="showPaymentModal(sale)"
                class="btn btn-sm btn-outline-success"
                title="Update Payment"
              >
                <i class="ri-money-dollar-circle-line"></i>
              </button>
              <button
                v-if="sale.transactionReference"
                @click="viewTransactionReference(sale)"
                class="btn btn-sm btn-outline-info"
                title="View Transaction Reference"
              >
                <i class="ri-file-text-line"></i>
              </button>
            </div>
          </h4>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <span>
          Showing {{ page * itemsPerPage + 1 }} -
          {{ Math.min((page + 1) * itemsPerPage, filteredSales.length) }}
          of {{ filteredSales.length }} sales
        </span>

        <div id="pagination-container">
          <button
            @click="changePage(page - 1)"
            :disabled="page === 0"
            class="btn btn-sm btn-secondary"
          >
            Previous
          </button>
          <button
            v-for="pageNum in visiblePages"
            :key="pageNum"
            @click="changePage(pageNum)"
            :class="['btn btn-sm', { 'btn-primary': page === pageNum }]"
          >
            {{ pageNum + 1 }}
          </button>
          <button
            @click="changePage(page + 1)"
            :disabled="page === maxPage"
            class="btn btn-sm btn-secondary"
          >
            Next
          </button>
        </div>
      </div>

      <!-- Details Modal -->
      <div
        class="modal fade"
        id="detailsModal"
        tabindex="-1"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Sale Details</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <!-- Desktop Layout -->
              <div class="row d-none d-md-flex">
                <div class="col-md-6">
                  <div class="mb-3 position-relative">
                    <!-- Image Carousel -->
                    <div
                      id="itemImagesCarousel"
                      class="carousel slide"
                      data-bs-ride="carousel"
                    >
                      <div class="carousel-inner">
                        <div
                          v-for="(image, index) in getImagesArray(
                            selectedSale?.SalvageItem?.images
                          )"
                          :key="index"
                          class="carousel-item"
                          :class="{ active: index === 0 }"
                        >
                          <img
                            :src="getImageUrl(image)"
                            class="d-block w-100 rounded"
                            style="max-height: 300px; object-fit: contain"
                            @error="handleImageError"
                          />
                        </div>
                      </div>
                      <button
                        class="carousel-control-prev"
                        type="button"
                        data-bs-target="#itemImagesCarousel"
                        data-bs-slide="prev"
                      >
                        <span
                          class="carousel-control-prev-icon"
                          aria-hidden="true"
                        ></span>
                        <span class="visually-hidden">Previous</span>
                      </button>
                      <button
                        class="carousel-control-next"
                        type="button"
                        data-bs-target="#itemImagesCarousel"
                        data-bs-slide="next"
                      >
                        <span
                          class="carousel-control-next-icon"
                          aria-hidden="true"
                        ></span>
                        <span class="visually-hidden">Next</span>
                      </button>
                      <div
                        class="position-absolute top-0 end-0 bg-dark text-white px-2 py-1 rounded-bottom-start"
                        style="opacity: 0.8"
                      >
                        {{
                          getImagesArray(selectedSale?.SalvageItem?.images)
                            .length
                        }}
                        images
                      </div>
                    </div>

                    <!-- Item Info -->
                    <h6 class="mt-3">{{ selectedSale?.SalvageItem?.name }}</h6>
                    <p class="text-muted small mb-1">
                      {{ selectedSale?.SalvageItem?.partType }} -
                      {{ selectedSale?.SalvageItem?.condition || "N/A" }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <h6>Sale Information</h6>
                    <table class="table table-sm">
                      <tbody>
                        <tr>
                          <th>Buyer:</th>
                          <td>
                            <div v-if="selectedSale?.Buyer">
                              <strong>{{ selectedSale.Buyer.name }}</strong>
                              <p class="text-muted small mb-0">
                                {{ selectedSale.Buyer.email }}
                              </p>
                              <p class="text-muted small mb-0">
                                {{ selectedSale.Buyer.phone }}
                              </p>
                            </div>
                            <div v-else class="text-muted">N/A</div>
                          </td>
                        </tr>
                        <tr>
                          <th>Quantity:</th>
                          <td>{{ selectedSale?.quantitySold }}</td>
                        </tr>
                        <tr>
                          <th>Unit Price:</th>
                          <td>
                            Rwf {{ formatCurrency(selectedSale?.salePrice) }}
                          </td>
                        </tr>
                        <tr>
                          <th>Total Amount:</th>
                          <td>
                            Rwf
                            {{
                              formatCurrency(
                                selectedSale?.salePrice *
                                  selectedSale?.quantitySold
                              )
                            }}
                          </td>
                        </tr>
                        <tr>
                          <th>Payment Status:</th>
                          <td>
                            <span
                              :class="`badge bg-${getPaymentStatusBadge(
                                selectedSale?.paymentStatus
                              )}`"
                            >
                              {{
                                formatPaymentStatus(selectedSale?.paymentStatus)
                              }}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <th>Payment Method:</th>
                          <td>
                            {{
                              formatPaymentMethod(selectedSale?.paymentMethod)
                            }}
                          </td>
                        </tr>
                        <tr>
                          <th>Transaction Reference:</th>
                          <td>
                            <span v-if="selectedSale?.transactionReference">
                              File Attached
                              <button
                                @click="viewTransactionReference(selectedSale)"
                                class="btn btn-sm btn-outline-info ms-2"
                              >
                                View Reference
                              </button>
                            </span>
                            <span v-else>N/A</span>
                          </td>
                        </tr>
                        <tr>
                          <th>Sale Date:</th>
                          <td>
                            {{
                              formatDate(
                                selectedSale?.saleDate ||
                                  selectedSale?.createdAt
                              )
                            }}
                          </td>
                        </tr>
                        <tr>
                          <th>Sold By:</th>
                          <td>
                            <div v-if="selectedSale?.SalesPerson">
                              <strong>{{
                                selectedSale.SalesPerson.username ||
                                selectedSale.SalesPerson.names
                              }}</strong>
                              <p class="text-muted small mb-0">
                                {{ selectedSale.SalesPerson.email }}
                              </p>
                            </div>
                            <div v-else class="text-muted">N/A</div>
                          </td>
                        </tr>
                        <tr v-if="selectedSale?.notes">
                          <th>Notes:</th>
                          <td>{{ selectedSale?.notes }}</td>
                        </tr>
                        <tr v-if="selectedSale?.SourceBid">
                          <th>Source Bid:</th>
                          <td>
                            Bid of Rwf
                            {{
                              formatCurrency(selectedSale.SourceBid.bidAmount)
                            }}
                            on {{ formatDate(selectedSale.SourceBid.bidDate) }}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <!-- Mobile Layout -->
              <div class="d-block d-md-none">
                <!-- Image Carousel -->
                <div class="mb-3 position-relative">
                  <div
                    id="mobileImagesCarousel"
                    class="carousel slide"
                    data-bs-ride="carousel"
                  >
                    <div class="carousel-inner">
                      <div
                        v-for="(image, index) in getImagesArray(
                          selectedSale?.SalvageItem?.images
                        )"
                        :key="index"
                        class="carousel-item"
                        :class="{ active: index === 0 }"
                      >
                        <img
                          :src="getImageUrl(image)"
                          class="d-block w-100 rounded"
                          style="max-height: 250px; object-fit: contain"
                          @error="handleImageError"
                        />
                      </div>
                    </div>
                    <button
                      class="carousel-control-prev"
                      type="button"
                      data-bs-target="#mobileImagesCarousel"
                      data-bs-slide="prev"
                    >
                      <span
                        class="carousel-control-prev-icon"
                        aria-hidden="true"
                      ></span>
                      <span class="visually-hidden">Previous</span>
                    </button>
                    <button
                      class="carousel-control-next"
                      type="button"
                      data-bs-target="#mobileImagesCarousel"
                      data-bs-slide="next"
                    >
                      <span
                        class="carousel-control-next-icon"
                        aria-hidden="true"
                      ></span>
                      <span class="visually-hidden">Next</span>
                    </button>
                    <div
                      class="position-absolute top-0 end-0 bg-dark text-white px-2 py-1 rounded-bottom-start"
                      style="opacity: 0.8"
                    >
                      {{
                        getImagesArray(selectedSale?.SalvageItem?.images).length
                      }}
                      images
                    </div>
                  </div>

                  <!-- Item Info -->
                  <h6 class="mt-3">{{ selectedSale?.SalvageItem?.name }}</h6>
                  <p class="text-muted small mb-3">
                    {{ selectedSale?.SalvageItem?.partType }} -
                    {{ selectedSale?.SalvageItem?.condition || "N/A" }}
                  </p>
                </div>

                <!-- Sale Info List -->
                <div class="mb-3">
                  <h6>Sale Information</h6>
                  <div class="list-group">
                    <div class="list-group-item">
                      <strong>Buyer:</strong>
                      <div v-if="selectedSale?.Buyer">
                        <strong>{{ selectedSale.Buyer.name }}</strong>
                        <p class="text-muted small mb-0">
                          {{ selectedSale.Buyer.email }}
                        </p>
                        <p class="text-muted small mb-0">
                          {{ selectedSale.Buyer.phone }}
                        </p>
                      </div>
                      <div v-else class="text-muted">N/A</div>
                    </div>
                    <div class="list-group-item">
                      <strong>Quantity:</strong>
                      {{ selectedSale?.quantitySold }}
                    </div>
                    <div class="list-group-item">
                      <strong>Unit Price:</strong> Rwf
                      {{ formatCurrency(selectedSale?.salePrice) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Total Amount:</strong> Rwf
                      {{
                        formatCurrency(
                          selectedSale?.salePrice * selectedSale?.quantitySold
                        )
                      }}
                    </div>
                    <div class="list-group-item">
                      <strong>Payment Status:</strong>
                      <span
                        :class="`badge bg-${getPaymentStatusBadge(
                          selectedSale?.paymentStatus
                        )}`"
                      >
                        {{ formatPaymentStatus(selectedSale?.paymentStatus) }}
                      </span>
                    </div>
                    <div class="list-group-item">
                      <strong>Payment Method:</strong>
                      {{ formatPaymentMethod(selectedSale?.paymentMethod) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Transaction Reference:</strong>
                      <span v-if="selectedSale?.transactionReference">
                        File Attached
                        <button
                          @click="viewTransactionReference(selectedSale)"
                          class="btn btn-sm btn-outline-info ms-2"
                        >
                          View Reference
                        </button>
                      </span>
                      <span v-else>N/A</span>
                    </div>
                    <div class="list-group-item">
                      <strong>Sale Date:</strong>
                      {{
                        formatDate(
                          selectedSale?.saleDate || selectedSale?.createdAt
                        )
                      }}
                    </div>
                    <div class="list-group-item">
                      <strong>Sold By:</strong>
                      <div v-if="selectedSale?.SalesPerson">
                        <strong>{{
                          selectedSale.SalesPerson.username ||
                          selectedSale.SalesPerson.names
                        }}</strong>
                        <p class="text-muted small mb-0">
                          {{ selectedSale.SalesPerson.email }}
                        </p>
                      </div>
                      <div v-else class="text-muted">N/A</div>
                    </div>
                    <div v-if="selectedSale?.notes" class="list-group-item">
                      <strong>Notes:</strong> {{ selectedSale?.notes }}
                    </div>
                    <div v-if="selectedSale?.SourceBid" class="list-group-item">
                      <strong>Source Bid:</strong>
                      Bid of Rwf
                      {{ formatCurrency(selectedSale.SourceBid.bidAmount) }} on
                      {{ formatDate(selectedSale.SourceBid.bidDate) }}
                    </div>
                  </div>
                </div>
              </div>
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
                v-if="
                  canUpdatePayment &&
                  selectedSale &&
                  !selectedSale.transactionReference
                "
                @click="showPaymentModal(selectedSale)"
                class="btn btn-primary"
              >
                Update Payment Status
              </button>
              <button
                v-if="selectedSale?.transactionReference"
                @click="viewTransactionReference(selectedSale)"
                class="btn btn-info"
              >
                View Transaction Reference
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment Update Modal -->
      <div
        class="modal fade"
        id="paymentModal"
        tabindex="-1"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Update Payment Status</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <form
                @submit.prevent="updatePaymentStatus"
                enctype="multipart/form-data"
              >
                <div class="mb-3">
                  <label class="form-label">Payment Status</label>
                  <select
                    v-model="paymentForm.status"
                    class="form-control"
                    required
                  >
                    <option value="PENDING">Pending</option>
                    <option value="PARTIAL">Partial</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="REFUNDED">Refunded</option>
                  </select>
                </div>

                <!-- Transaction Reference File Upload -->
                <div class="mb-3">
                  <label class="form-label">Transaction Reference</label>
                  <input
                    type="file"
                    ref="fileInput"
                    class="form-control"
                    accept="image/*,.pdf"
                    @change="handleFileUpload"
                    required
                  />
                  <div class="form-text">
                    Upload transaction reference document (image or PDF). Max
                    size: 5MB.
                  </div>

                  <!-- Preview for uploaded file -->
                  <div v-if="paymentForm.filePreview" class="mt-2">
                    <img
                      v-if="paymentForm.filePreview.type === 'image'"
                      :src="paymentForm.filePreview.url"
                      class="img-thumbnail"
                      style="max-height: 150px"
                      alt="Transaction reference preview"
                    />
                    <div v-else class="alert alert-info mt-2">
                      PDF file selected: {{ paymentForm.filePreview.name }}
                    </div>
                  </div>

                  <!-- Show current transaction reference if exists -->
                  <div
                    v-if="
                      selectedSale?.transactionReference && !paymentForm.file
                    "
                    class="mt-2"
                  >
                    <div class="alert alert-info">
                      Current transaction reference file attached
                      <button
                        type="button"
                        class="btn btn-sm btn-outline-secondary ms-2"
                        @click="viewCurrentTransactionReference"
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Notes</label>
                  <textarea
                    v-model="paymentForm.notes"
                    class="form-control"
                    rows="3"
                    placeholder="Additional payment notes..."
                  ></textarea>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
                @click="resetPaymentForm"
              >
                Cancel
              </button>
              <button
                @click="updatePaymentStatus"
                class="btn btn-primary"
                :disabled="updatingPayment"
              >
                {{ updatingPayment ? "Updating..." : "Update Payment" }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Transaction Reference View Modal -->
      <div
        class="modal fade"
        id="transactionReferenceModal"
        tabindex="-1"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Transaction Reference</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div v-if="viewingTransactionReference" class="text-center">
                <!-- Image preview -->
                <img
                  v-if="isImageFile(viewingTransactionReference)"
                  :src="getTransactionReferenceUrl(viewingTransactionReference)"
                  class="img-fluid rounded"
                  style="max-height: 70vh; object-fit: contain"
                  alt="Transaction reference"
                />

                <!-- PDF preview using object tag -->
                <object
                  v-else-if="isPdfFile(viewingTransactionReference)"
                  :data="
                    getTransactionReferenceUrl(viewingTransactionReference)
                  "
                  type="application/pdf"
                  width="100%"
                  height="500"
                  class="rounded"
                >
                  <div class="alert alert-info mt-3">
                    <p>Your browser doesn't support PDF preview.</p>
                    <p>
                      You can
                      <a
                        :href="
                          getTransactionReferenceUrl(
                            viewingTransactionReference
                          )
                        "
                        download
                        class="btn btn-sm btn-primary"
                      >
                        Download the PDF
                      </a>
                      to view it.
                    </p>
                  </div>
                </object>

                <!-- Unsupported file type -->
                <div v-else class="alert alert-info">
                  <p>File type not supported for preview.</p>
                  <p>You can download the file to view it on your device.</p>
                </div>

                <!-- File information -->
                <div class="mt-3">
                  <p class="text-muted">
                    File: {{ viewingTransactionReference }}
                  </p>
                </div>
              </div>

              <div v-else class="text-center py-4">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2">Loading transaction reference...</p>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <!-- <button
                v-if="viewingTransactionReference"
                @click="
                  downloadTransactionReference(viewingTransactionReference)
                "
                class="btn btn-primary"
              >
                <i class="ri-download-line me-1"></i> Download
              </button> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed, watch } from "vue";
import { SoldSalvageService } from "@/services/Salvage/SoldSalvageService";
import Swal from "sweetalert2";
import axios from "axios";

export default {
  name: "CompanySales",
  setup() {
    const sales = ref([]);
    const employees = ref([]);
    const buyers = ref([]);
    const loading = ref(true);
    const searchTerm = ref("");
    const filterPaymentStatus = ref("");
    const filterEmployee = ref("");
    const filterBuyer = ref("");
    const startDate = ref("");
    const endDate = ref("");
    const page = ref(0);
    const itemsPerPage = ref(10);
    const selectedSale = ref(null);
    const fileInput = ref(null);
    const viewingTransactionReference = ref(null);
    const viewingSaleId = ref(null);
    const paymentForm = ref({
      status: "",
      transactionReference: "",
      notes: "",
      file: null,
      filePreview: null,
    });
    const updatingPayment = ref(false);
    const defaultImage = require("@/assets/images/products/img-5.png");

    const fetchSales = async () => {
      try {
        loading.value = true;
        const filters = {};

        if (startDate.value) filters.startDate = startDate.value;
        if (endDate.value) filters.endDate = endDate.value;
        if (filterEmployee.value) filters.employeeId = filterEmployee.value;
        if (filterBuyer.value) filters.buyerId = filterBuyer.value;
        if (filterPaymentStatus.value)
          filters.paymentStatus = filterPaymentStatus.value;

        const response = await SoldSalvageService.getCompanySales(
          page.value + 1,
          itemsPerPage.value,
          filters
        );
        sales.value = response.data || [];

        // Extract unique employees and buyers for filters
        const uniqueEmployees = new Map();
        const uniqueBuyers = new Map();

        sales.value.forEach((sale) => {
          if (sale.SalesPerson && !uniqueEmployees.has(sale.SalesPerson.id)) {
            uniqueEmployees.set(sale.SalesPerson.id, sale.SalesPerson);
          }
          if (sale.Buyer && !uniqueBuyers.has(sale.Buyer.id)) {
            uniqueBuyers.set(sale.Buyer.id, sale.Buyer);
          }
        });

        employees.value = Array.from(uniqueEmployees.values());
        buyers.value = Array.from(uniqueBuyers.values());
      } catch (error) {
        console.error("Error fetching sales:", error);
        Swal.fire("Error", "Failed to fetch sales data", "error");
        sales.value = [];
      } finally {
        loading.value = false;
      }
    };

    const formatCurrency = (value) => {
      if (value === undefined || value === null) return "0.00";
      const num = typeof value === "string" ? parseFloat(value) : value;
      return num.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    };

    const formatDate = (dateString) => {
      if (!dateString) return "N/A";
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    };

    const viewTransactionReference = (sale) => {
      viewingSaleId.value = sale.id;
      viewingTransactionReference.value = sale.transactionReference;

      const modal = new bootstrap.Modal(
        document.getElementById("transactionReferenceModal")
      );
      modal.show();
    };

    const getTransactionReferenceUrl = (filename) => {
      return `${import.meta.env.VITE_API_URL}/api/sold-salvage/${
        viewingSaleId.value
      }/transaction-reference`;
    };

    const isImageFile = (filename) => {
      if (!filename) return false;
      const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
      const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
      return imageExtensions.includes(ext);
    };

    const isPdfFile = (filename) => {
      if (!filename) return false;
      return filename.toLowerCase().endsWith(".pdf");
    };

    const downloadTransactionReference = (filename) => {
      const url = getTransactionReferenceUrl(filename);

      // Create a temporary anchor element to trigger download
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "transaction-reference";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };

    const formatPaymentStatus = (status) => {
      const statusMap = {
        PENDING: "Pending",
        PARTIAL: "Partial",
        COMPLETED: "Completed",
        REFUNDED: "Refunded",
      };
      return statusMap[status] || status;
    };

    const getPaymentStatusBadge = (status) => {
      switch (status) {
        case "PENDING":
          return "warning";
        case "PARTIAL":
          return "info";
        case "COMPLETED":
          return "success";
        case "REFUNDED":
          return "danger";
        default:
          return "secondary";
      }
    };

    const formatPaymentMethod = (method) => {
      const methodMap = {
        CASH: "Cash",
        CREDIT: "Credit",
        BANK_TRANSFER: "Bank Transfer",
        MOBILE_MONEY: "Mobile Money",
        OTHER: "Other",
      };
      return methodMap[method] || method;
    };

    const showDetailsModal = (sale) => {
      selectedSale.value = sale;
      const modal = new bootstrap.Modal(
        document.getElementById("detailsModal")
      );
      modal.show();
    };

    const showPaymentModal = (sale) => {
      selectedSale.value = sale;
      paymentForm.value = {
        status: sale.paymentStatus,
        transactionReference: sale.transactionReference || "",
        notes: sale.notes || "",
        file: null,
        filePreview: null,
      };
      const modal = new bootstrap.Modal(
        document.getElementById("paymentModal")
      );
      modal.show();
    };

    const handleFileUpload = (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        Swal.fire("Error", "File size must be less than 5MB", "error");
        resetFileInput();
        return;
      }

      // Check file type
      const validTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "application/pdf",
      ];
      if (!validTypes.includes(file.type)) {
        Swal.fire(
          "Error",
          "Please select an image (JPEG, PNG, GIF, WebP) or PDF file",
          "error"
        );
        resetFileInput();
        return;
      }

      paymentForm.value.file = file;

      // Create preview for images
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          paymentForm.value.filePreview = {
            type: "image",
            url: e.target.result,
            name: file.name,
          };
        };
        reader.readAsDataURL(file);
      } else {
        paymentForm.value.filePreview = {
          type: "pdf",
          name: file.name,
        };
      }
    };

    const resetFileInput = () => {
      if (fileInput.value) {
        fileInput.value.value = "";
      }
      paymentForm.value.file = null;
      paymentForm.value.filePreview = null;
    };

    const resetPaymentForm = () => {
      paymentForm.value = {
        status: "",
        transactionReference: "",
        notes: "",
        file: null,
        filePreview: null,
      };
      resetFileInput();
    };

    const viewCurrentTransactionReference = () => {
      if (selectedSale.value?.transactionReference) {
        // Open the evidence in a new tab
        window.open(
          `${import.meta.env.VITE_API_URL}/api/sold-salvage/${
            selectedSale.value.id
          }/transaction-reference`,
          "_blank"
        );
      }
    };

    // const viewTransactionReference = (sale) => {
    //   if (sale?.transactionReference) {
    //     // Open the transaction reference in a new tab
    //     window.open(
    //       `${import.meta.env.VITE_API_URL}/api/sold-salvage/${
    //         sale.id
    //       }/transaction-reference`,
    //       "_blank"
    //     );
    //   }
    // };

    const updatePaymentStatus = async () => {
      try {
        updatingPayment.value = true;

        // Validate that a file is selected
        if (!paymentForm.value.file) {
          Swal.fire(
            "Error",
            "Please upload a transaction reference file",
            "error"
          );
          return;
        }

        // Create FormData for file upload
        const formData = new FormData();
        formData.append("paymentStatus", paymentForm.value.status);
        formData.append("notes", paymentForm.value.notes || "");

        // Append the file as transactionReference
        formData.append("transactionReference", paymentForm.value.file);

        // Use axios directly for file upload with proper headers
        const response = await axios.put(
          `${import.meta.env.VITE_API_URL}/api/sold-salvage/${
            selectedSale.value.id
          }/payment-status`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            withCredentials: true,
          }
        );

        Swal.fire("Success", "Payment status updated successfully", "success");

        // Refresh the sales data
        await fetchSales();

        // Close the modal
        const modal = bootstrap.Modal.getInstance(
          document.getElementById("paymentModal")
        );
        modal.hide();

        // Reset form
        resetPaymentForm();
      } catch (error) {
        console.error("Error updating payment status:", error);
        Swal.fire(
          "Error",
          error.response?.data?.message || "Failed to update payment status",
          "error"
        );
      } finally {
        updatingPayment.value = false;
      }
    };

    const getItemImage = (images) => {
      if (!images) return defaultImage;

      try {
        let imageArray = [];
        let cleanedImages = images;

        if (typeof cleanedImages === "string") {
          cleanedImages = cleanedImages.replace(/^"|"$/g, "");
          cleanedImages = cleanedImages.replace(/\\"/g, '"');

          try {
            imageArray = JSON.parse(cleanedImages);
          } catch (parseError) {
            if (cleanedImages.startsWith("[") && cleanedImages.endsWith("]")) {
              imageArray = cleanedImages
                .slice(1, -1)
                .split(",")
                .map((img) => img.trim().replace(/^"|"$/g, ""));
            } else {
              imageArray = [cleanedImages];
            }
          }
        } else if (Array.isArray(images)) {
          imageArray = images;
        }

        if (Array.isArray(imageArray)) {
          imageArray = imageArray.filter(
            (img) => img && typeof img === "string"
          );
        }

        if (imageArray.length > 0) {
          const firstImage = imageArray[0]
            .replace(/^"|"$/g, "")
            .replace(/^\//, "")
            .trim();

          if (firstImage.startsWith("http") || firstImage.startsWith("data:")) {
            return firstImage;
          } else {
            return `${import.meta.env.VITE_API_URL}/uploads/${firstImage}`;
          }
        }
      } catch (e) {
        console.error("Error parsing images:", e);
      }

      return defaultImage;
    };

    const handleImageError = (event) => {
      event.target.src = defaultImage;
    };

    const filteredSales = computed(() => {
      const term = searchTerm.value.toLowerCase();
      return sales.value.filter((sale) => {
        if (term) {
          const itemName = sale.SalvageItem?.name?.toLowerCase() || "";
          const buyerName = sale.Buyer?.name?.toLowerCase() || "";
          const employeeName =
            sale.SalesPerson?.username?.toLowerCase() ||
            sale.SalesPerson?.names?.toLowerCase() ||
            "";

          if (
            !itemName.includes(term) &&
            !buyerName.includes(term) &&
            !employeeName.includes(term)
          ) {
            return false;
          }
        }

        if (
          filterPaymentStatus.value &&
          sale.paymentStatus !== filterPaymentStatus.value
        ) {
          return false;
        }

        if (
          filterEmployee.value &&
          sale.soldBy !== parseInt(filterEmployee.value)
        ) {
          return false;
        }

        if (filterBuyer.value && sale.buyerId !== parseInt(filterBuyer.value)) {
          return false;
        }

        return true;
      });
    });

    const currentSales = computed(() => {
      const start = page.value * itemsPerPage.value;
      return filteredSales.value.slice(start, start + itemsPerPage.value);
    });

    const maxPage = computed(
      () => Math.ceil(filteredSales.value.length / itemsPerPage.value) - 1
    );

    const visiblePages = computed(() => {
      const maxVisible = 5;
      const pages = [];
      let start = Math.max(0, page.value - Math.floor(maxVisible / 2));
      let end = Math.min(maxPage.value, start + maxVisible - 1);

      if (end - start + 1 < maxVisible) {
        start = Math.max(0, end - maxVisible + 1);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      return pages;
    });

    const changePage = (newPage) => {
      if (newPage >= 0 && newPage <= maxPage.value) {
        page.value = newPage;
      }
    };

    const clearFilters = () => {
      searchTerm.value = "";
      filterPaymentStatus.value = "";
      filterEmployee.value = "";
      filterBuyer.value = "";
      startDate.value = "";
      endDate.value = "";
      page.value = 0;
    };

    const hasActiveFilters = computed(() => {
      return (
        searchTerm.value ||
        filterPaymentStatus.value ||
        filterEmployee.value ||
        filterBuyer.value ||
        startDate.value ||
        endDate.value
      );
    });

    const summary = computed(() => {
      let totalSales = 0;
      let completedSales = 0;
      let pendingSales = 0;
      let totalItems = 0;

      filteredSales.value.forEach((sale) => {
        const amount = sale.salePrice * sale.quantitySold;
        totalSales += amount;
        totalItems += sale.quantitySold;

        if (sale.paymentStatus === "COMPLETED") {
          completedSales += amount;
        } else if (sale.paymentStatus === "PENDING") {
          pendingSales += amount;
        }
      });

      return {
        totalSales,
        completedSales,
        pendingSales,
        totalItems,
      };
    });

    const canUpdatePayment = computed(() => {
      // Company users should be able to update payment status
      return true;
    });

    const getImagesArray = (images) => {
      if (!images) return [];

      try {
        let imageArray = [];
        let cleanedImages = images;

        if (typeof cleanedImages === "string") {
          cleanedImages = cleanedImages.replace(/^"|"$/g, "");
          cleanedImages = cleanedImages.replace(/\\"/g, '"');

          try {
            imageArray = JSON.parse(cleanedImages);
          } catch (parseError) {
            if (cleanedImages.startsWith("[") && cleanedImages.endsWith("]")) {
              imageArray = cleanedImages
                .slice(1, -1)
                .split(",")
                .map((img) => img.trim().replace(/^"|"$/g, ""));
            } else {
              imageArray = [cleanedImages];
            }
          }
        } else if (Array.isArray(images)) {
          imageArray = images;
        }

        return Array.isArray(imageArray)
          ? imageArray.filter((img) => img && typeof img === "string")
          : [];
      } catch (e) {
        console.error("Error parsing images:", e);
        return [];
      }
    };

    const getImageUrl = (image) => {
      if (!image) return defaultImage;

      const cleanedImage = image
        .replace(/^"|"$/g, "")
        .replace(/^\//, "")
        .trim();

      if (cleanedImage.startsWith("http") || cleanedImage.startsWith("data:")) {
        return cleanedImage;
      } else {
        return `${import.meta.env.VITE_API_URL}/uploads/${cleanedImage}`;
      }
    };

    // Watch for filter changes and refetch data
    watch(
      [startDate, endDate, filterEmployee, filterBuyer, filterPaymentStatus],
      () => {
        fetchSales();
      }
    );

    onMounted(() => {
      fetchSales();
    });

    return {
      sales,
      employees,
      buyers,
      loading,
      searchTerm,
      filterPaymentStatus,
      filterEmployee,
      filterBuyer,
      startDate,
      endDate,
      page,
      currentSales,
      filteredSales,
      maxPage,
      visiblePages,
      selectedSale,
      fileInput,
      paymentForm,
      updatingPayment,
      itemsPerPage,
      summary,
      hasActiveFilters,
      formatCurrency,
      formatDate,
      formatPaymentStatus,
      getPaymentStatusBadge,
      formatPaymentMethod,
      getItemImage,
      handleImageError,
      changePage,
      clearFilters,
      showDetailsModal,
      showPaymentModal,
      handleFileUpload,
      resetPaymentForm,
      viewCurrentTransactionReference,
      updatePaymentStatus,
      getImagesArray,
      getImageUrl,
      canUpdatePayment,
      viewingTransactionReference,
      viewTransactionReference,
      getTransactionReferenceUrl,
      isImageFile,
      isPdfFile,
      downloadTransactionReference,
    };
  },
};
</script>

<style scoped>
.page {
  padding: 20px;
  width: 100%;
}

.table_body {
  padding: 30px;
  padding-top: 50px;
  border-radius: 10px;
  background-color: #ffffff;
}

.table tbody tr:nth-child(odd) {
  background-color: #f3f6f6;
}

#pagination-container button {
  margin-right: 10px;
}

.pagination .btn-primary {
  background-color: #6259ca;
  border-color: #007bff;
}

.badge {
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.bg-primary {
  background-color: #6259ca;
}
.bg-success {
  background-color: #28a745;
}
.bg-warning {
  background-color: #ffc107;
  color: #212529;
}
.bg-danger {
  background-color: #dc3545;
}
.bg-info {
  background-color: #17a2b8;
}
.bg-secondary {
  background-color: #6c757d;
}

/* Mobile styles */
.documented_table {
  display: none;
}

.rowz {
  padding: 10px;
  border: 1px solid #e2e2e2;
  border-radius: 10px;
  width: 100%;
  font-size: clamp(10px, 17px, 2rem);
  background-color: rgb(255, 255, 255);
  text-align: left;
  margin-bottom: 15px;
}

.rowz h4 {
  width: 100%;
  font-size: clamp(14px, 17px, 23px);
  margin-bottom: 10px;
}

.rowz h4 span {
  font-size: clamp(13px, 16px, 18px);
  color: rgb(126, 126, 126);
}

@media (max-width: 1361px) {
  table {
    display: none;
  }

  .documented_table {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
}

@media (max-width: 768px) {
  #wrap-func-module {
    flex-direction: column;
    gap: 10px;
  }

  .wrapped-children {
    width: 100%;
  }
}

.modal-content {
  border-radius: 10px;
}

.modal-header {
  border-bottom: 1px solid #e9ecef;
}

.modal-footer {
  border-top: 1px solid #e9ecef;
}

.card {
  border: none;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card-body {
  padding: 1.5rem;
}

.card-title {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.card-text {
  font-size: 1.5rem;
  font-weight: 700;
}

.page {
  padding: 20px;
  width: 100%;
}

.table_body {
  padding: 30px;
  padding-top: 50px;
  border-radius: 10px;
  background-color: #ffffff;
}

.table tbody tr:nth-child(odd) {
  background-color: #f3f6f6;
}

#pagination-container button {
  margin-right: 10px;
}

.pagination .btn-primary {
  background-color: #6259ca;
  border-color: #007bff;
}

.badge {
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.bg-primary {
  background-color: #6259ca;
}
.bg-success {
  background-color: #28a745;
}
.bg-warning {
  background-color: #ffc107;
  color: #212529;
}
.bg-danger {
  background-color: #dc3545;
}
.bg-info {
  background-color: #17a2b8;
}
.bg-secondary {
  background-color: #6c757d;
}

/* Mobile styles */
.documented_table {
  display: none;
}

.rowz {
  padding: 10px;
  border: 1px solid #e2e2e2;
  border-radius: 10px;
  width: 100%;
  font-size: clamp(10px, 17px, 2rem);
  background-color: rgb(255, 255, 255);
  text-align: left;
  margin-bottom: 15px;
}

.rowz h4 {
  width: 100%;
  font-size: clamp(14px, 17px, 23px);
  margin-bottom: 10px;
}

.rowz h4 span {
  font-size: clamp(13px, 16px, 18px);
  color: rgb(126, 126, 126);
}

@media (max-width: 1361px) {
  table {
    display: none;
  }

  .documented_table {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
}

@media (max-width: 768px) {
  #wrap-func-module {
    flex-direction: column;
    gap: 10px;
  }

  .wrapped-children {
    width: 100%;
  }
}

.modal-content {
  border-radius: 10px;
}

.modal-header {
  border-bottom: 1px solid #e9ecef;
}

.modal-footer {
  border-top: 1px solid #e9ecef;
}
.object-container {
  width: 100%;
  height: 500px;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
}

.transaction-reference-placeholder {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  border-radius: 0.375rem;
}
</style>
