<template>
  <div class="page">
    <div
      class="d-flex justify-content-between align-items-center mb-4"
      style="margin-top: 20px"
    >
      <div>
        <h1 style="font-size: 22px; margin-top: 20px">All Salvage Bids</h1>
        <p style="margin-bottom: 20px">
          View and manage all salvage bids in the system
        </p>
      </div>
      <button @click="goBack" class="btn btn-secondary">
        <i class="ri-arrow-left-line"></i> Back to Dashboard
      </button>
    </div>

    <div class="table_body">
      <!-- Search and Filter -->
      <div class="d-flex justify-content-between mb-4" id="wrap-func-module">
        <div class="d-flex wrapped-children" style="gap: 10px">
          <input
            v-model="searchTerm"
            type="text"
            class="form-control"
            style="min-width: 200px"
            placeholder="Search by amount, buyer, item..."
            :disabled="isFormDisabled"
          />
          <select
            v-model="searchStatus"
            class="form-control"
            style="min-width: 150px"
            :disabled="isFormDisabled"
          >
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="REJECTED">Rejected</option>
            <option value="WITHDRAWN">Withdrawn</option>
          </select>
        </div>

        <!-- Clear Search Button -->
        <button
          @click="clearSearch"
          class="btn btn-secondary ms-3 wrapped-children"
          v-if="searchTerm || searchStatus"
        >
          Clear Search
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
            <th scope="col">ID</th>
            <th scope="col">Item</th>
            <th scope="col">Bid Amount</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
            <th scope="col">Buyer</th>
            <th scope="col">Notes</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="bid in currentBids"
            :key="bid.id"
            style="text-align: center"
          >
            <th scope="row">{{ bid.id }}</th>
            <td>
              <a href="javascript:void(0);" @click="viewItem(bid.SalvageItem)">
                {{ bid.SalvageItem.name }} ({{ bid.SalvageItem.partType }})
              </a>
            </td>
            <td>Rwf {{ formatCurrency(bid.bidAmount) }}</td>
            <td>{{ formatDate(bid.bidDate) }}</td>
            <td>
              <span :class="`badge bg-${getStatusBadge(bid.status)}`">
                {{ bid.status }}
              </span>
            </td>
            <td>
              <a href="javascript:void(0);" @click="viewBuyer(bid.Buyer)">
                {{ bid.Buyer.name }}
              </a>
            </td>
            <td>{{ bid.notes || "N/A" }}</td>
            <td>
              <div
                class="hstack gap-3 fs-15"
                style="text-align: center; margin: auto"
              >
                <!-- Accept Bid Button (only for PENDING bids) -->
                <a
                  v-if="bid.status === 'PENDING'"
                  href="javascript:void(0);"
                  @click="acceptBid(bid.id)"
                  class="link-success"
                  title="Accept Bid"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75eea931;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-check-line"></i>
                </a>

                <!-- Reject Bid Button (only for PENDING bids) -->
                <a
                  v-if="bid.status === 'PENDING'"
                  href="javascript:void(0);"
                  @click="showRejectModal(bid)"
                  class="link-danger"
                  title="Reject Bid"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #c06d7852;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-close-line"></i>
                </a>

                <!-- View Buyer Info Button -->
                <a
                  href="javascript:void(0);"
                  @click="viewBuyer(bid.Buyer)"
                  class="link-info"
                  title="View Buyer"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75e5ee31;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-user-line"></i>
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Mobile View -->
      <div class="documented_table">
        <div class="rowz" v-for="bid in currentBids" :key="bid.id">
          <h4>
            ID: <span>{{ bid.id }}</span>
          </h4>
          <h4>
            Item:
            <span>
              <a href="javascript:void(0);" @click="viewItem(bid.SalvageItem)">
                {{ bid.SalvageItem.name }} ({{ bid.SalvageItem.partType }})
              </a>
            </span>
          </h4>
          <h4>
            Bid Amount: <span>Rwf {{ formatCurrency(bid.bidAmount) }}</span>
          </h4>
          <h4>
            Date: <span>{{ formatDate(bid.bidDate) }}</span>
          </h4>
          <h4>
            Status:
            <span :class="`badge bg-${getStatusBadge(bid.status)}`">{{
              bid.status
            }}</span>
          </h4>
          <h4>
            Buyer: <span>{{ bid.Buyer.name }}</span>
          </h4>
          <h4>
            Notes: <span>{{ bid.notes || "N/A" }}</span>
          </h4>
          <h4 style="display: flex">
            Actions:
            <div
              class="hstack gap-3 fs-15"
              style="text-align: center; margin: auto"
            >
              <a
                v-if="bid.status === 'PENDING'"
                href="javascript:void(0);"
                @click="acceptBid(bid.id)"
                class="link-success"
                title="Accept Bid"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #75eea931;
                  padding-top: 5px;
                "
              >
                <i class="ri-check-line"></i>
              </a>
              <a
                v-if="bid.status === 'PENDING'"
                href="javascript:void(0);"
                @click="showRejectModal(bid)"
                class="link-danger"
                title="Reject Bid"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #c06d7852;
                  padding-top: 5px;
                "
              >
                <i class="ri-close-line"></i>
              </a>
              <a
                href="javascript:void(0);"
                @click="viewBuyer(bid.Buyer)"
                class="link-info"
                title="View Buyer"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #75e5ee31;
                  padding-top: 5px;
                "
              >
                <i class="ri-user-line"></i>
              </a>
            </div>
          </h4>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <span
          >Showing {{ pagination.currentPage * pagination.itemsPerPage + 1 }} -
          {{
            Math.min(
              (pagination.currentPage + 1) * pagination.itemsPerPage,
              pagination.totalItems
            )
          }}
          of {{ pagination.totalItems }} results</span
        >

        <div id="pagination-container">
          <button
            @click="changePage(pagination.currentPage - 1)"
            :disabled="pagination.currentPage === 0 || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Previous
          </button>
          <button
            style="width: 30px"
            v-for="(buttonPage, index) in pageButtons"
            :key="index"
            :class="[
              'btn btn-sm',
              { 'btn-primary': pagination.currentPage === index },
            ]"
            @click="changePage(index)"
            :disabled="isFormDisabled"
          >
            {{ index + 1 }}
          </button>
          <button
            @click="changePage(pagination.currentPage + 1)"
            :disabled="pagination.currentPage === maxPage || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Next
          </button>
        </div>
      </div>

      <!-- Reject Bid Modal -->
      <div
        id="rejectModal"
        class="modal fade"
        tabindex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Reject Bid #{{ selectedBid?.id }}</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <label for="rejectReason" class="form-label"
                  >Reason for Rejection</label
                >
                <textarea
                  id="rejectReason"
                  class="form-control"
                  v-model="rejectReason"
                  placeholder="Enter reason for rejecting this bid"
                  rows="3"
                ></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button @click="rejectBid" type="button" class="btn btn-danger">
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Buyer Info Modal -->
      <div
        id="buyerModal"
        class="modal fade"
        tabindex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Buyer Information</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div v-if="selectedBuyer" class="buyer-info">
                <div class="mb-3">
                  <label class="form-label">Name:</label>
                  <p>{{ selectedBuyer.name }}</p>
                </div>
                <div class="mb-3">
                  <label class="form-label">Email:</label>
                  <p>{{ selectedBuyer.email }}</p>
                </div>
                <div class="mb-3">
                  <label class="form-label">Phone:</label>
                  <p>{{ selectedBuyer.phone || "N/A" }}</p>
                </div>
                <div class="mb-3">
                  <label class="form-label">Company:</label>
                  <p>{{ selectedBuyer.company || "N/A" }}</p>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Details Modal -->
  <div class="modal fade" id="detailsModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header bg-light">
          <h5 class="modal-title fw-bold">
            Bid Details - #{{ selectedBid?.id }}
          </h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body">
          <div class="row">
            <!-- Left Column - Item Details -->
            <div class="col-md-6">
              <div class="card h-100 border-0">
                <div class="card-header bg-light">
                  <h6 class="mb-0 fw-bold">Item Information</h6>
                </div>
                <div class="card-body">
                  <!-- Image Carousel -->
                  <div
                    id="itemImagesCarousel"
                    class="carousel slide mb-3"
                    data-bs-ride="carousel"
                  >
                    <div class="carousel-inner rounded">
                      <div
                        v-for="(image, index) in getImagesArray(
                          selectedBid?.SalvageItem?.images
                        )"
                        :key="index"
                        class="carousel-item"
                        :class="{ active: index === 0 }"
                      >
                        <img
                          :src="getImageUrl(image)"
                          class="d-block w-100"
                          style="height: 250px; object-fit: contain"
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
                  </div>

                  <!-- Item Details -->
                  <div class="item-details">
                    <h5 class="fw-bold">
                      {{ selectedBid?.SalvageItem?.name }}
                    </h5>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Part Type:</span>
                      <span class="fw-medium">{{
                        selectedBid?.SalvageItem?.partType
                      }}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Condition:</span>
                      <span class="fw-medium">{{
                        selectedBid?.SalvageItem?.condition || "N/A"
                      }}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Part Number:</span>
                      <span class="fw-medium">{{
                        selectedBid?.SalvageItem?.partNumber || "N/A"
                      }}</span>
                    </div>
                    <div v-if="selectedBid?.SalvageItem?.description">
                      <p class="text-muted mb-1">Description:</p>
                      <p class="fw-medium">
                        {{ selectedBid.SalvageItem.description }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Column - Bid Details -->
            <div class="col-md-6">
              <div class="card h-100 border-0">
                <div class="card-header bg-light">
                  <h6 class="mb-0 fw-bold">Bid Information</h6>
                </div>
                <div class="card-body">
                  <div class="bid-details">
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Bid Amount:</span>
                      <span class="fw-bold text-primary"
                        >Rwf {{ formatCurrency(selectedBid?.bidAmount) }}</span
                      >
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Status:</span>
                      <span
                        :class="`badge bg-${getStatusBadge(
                          selectedBid?.status
                        )}`"
                      >
                        {{ formatStatus(selectedBid?.status) }}
                      </span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Date Placed:</span>
                      <span class="fw-medium">{{
                        formatDate(selectedBid?.createdAt)
                      }}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Last Updated:</span>
                      <span class="fw-medium">{{
                        formatDate(selectedBid?.updatedAt)
                      }}</span>
                    </div>

                    <!-- Additional Bid Information -->
                    <div class="additional-info mt-4 pt-3 border-top">
                      <h6 class="fw-bold mb-3">Additional Information</h6>

                      <div v-if="selectedBid?.notes" class="mb-3">
                        <p class="text-muted mb-1">Notes:</p>
                        <p class="fw-medium">{{ selectedBid.notes }}</p>
                      </div>

                      <div
                        v-if="
                          selectedBid?.status === 'REJECTED' &&
                          selectedBid?.rejectionReason
                        "
                        class="mb-3"
                      >
                        <p class="text-muted mb-1">Rejection Reason:</p>
                        <p class="fw-medium text-danger">
                          {{ selectedBid.rejectionReason }}
                        </p>
                      </div>

                      <div v-if="selectedBid?.Processor" class="mb-3">
                        <p class="text-muted mb-1">Processed By:</p>
                        <p class="fw-medium">
                          {{ selectedBid.Processor.names }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button
            v-if="selectedBid?.status === 'PENDING'"
            @click="confirmWithdrawBid(selectedBid.id)"
            class="btn btn-outline-danger me-auto"
          >
            <i class="ri-close-line"></i> Withdraw Bid
          </button>
          <button
            type="button"
            class="btn btn-secondary"
            data-bs-dismiss="modal"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Full Image Modal -->
  <div
    id="imageModal"
    class="modal fade"
    tabindex="-1"
    role="dialog"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered modal-xl">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Image Preview</h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body text-center">
          <img
            :src="fullImageUrl"
            alt="Full size preview"
            class="img-fluid"
            style="max-height: 80vh"
          />
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-secondary"
            data-bs-dismiss="modal"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { SalvageBidService } from "../../services/Salvage/SalvageBidService";
import Swal from "sweetalert2";
// import { Modal } from "bootstrap";

export default {
  name: "AdminAllBids",

  data() {
    return {
      bids: [],
      searchTerm: "",
      searchStatus: "",
      isFormDisabled: false,
      selectedBid: null,
      rejectReason: "",
      selectedBuyer: null,
      selectedItem: null,
      fullImageUrl: "",
      pagination: {
        currentPage: 0,
        itemsPerPage: 10,
        totalItems: 0,
        totalPages: 1,
      },
      modals: {
        rejectModal: null,
        buyerModal: null,
        detailsModal: null,
        itemModal: null,
        imageModal: null,
      },
    };
  },

  computed: {
    filteredBids() {
      const searchTerm = this.searchTerm.toLowerCase();
      return this.bids.filter((bid) => {
        const matchesSearch =
          String(bid.bidAmount).includes(searchTerm) ||
          (bid.Buyer &&
            (bid.Buyer.name.toLowerCase().includes(searchTerm) ||
              bid.Buyer.email.toLowerCase().includes(searchTerm))) ||
          (bid.SalvageItem &&
            bid.SalvageItem.name.toLowerCase().includes(searchTerm));

        const matchesStatus = this.searchStatus
          ? bid.status === this.searchStatus
          : true;

        return matchesSearch && matchesStatus;
      });
    },

    currentBids() {
      const startIndex =
        this.pagination.currentPage * this.pagination.itemsPerPage;
      return this.filteredBids.slice(
        startIndex,
        startIndex + this.pagination.itemsPerPage
      );
    },

    maxPage() {
      return (
        Math.ceil(this.filteredBids.length / this.pagination.itemsPerPage) - 1
      );
    },

    pageButtons() {
      const totalPages = Math.ceil(
        this.filteredBids.length / this.pagination.itemsPerPage
      );
      return Array.from({ length: totalPages }, (_, index) => index);
    },
  },

  methods: {
    formatCurrency(value) {
      if (value === null || value === undefined) return "0.00";
      const num =
        typeof value === "string"
          ? parseFloat(value.replace(/[^0-9.-]/g, ""))
          : Number(value);
      return isNaN(num) ? "0.00" : num.toFixed(2);
    },

    formatDate(dateString) {
      if (!dateString) return "N/A";
      const date = new Date(dateString);
      return date.toLocaleDateString() + " " + date.toLocaleTimeString();
    },

    formatStatus(status) {
      if (!status) return "N/A";
      const statusMap = {
        PENDING: "Pending",
        ACCEPTED: "Accepted",
        REJECTED: "Rejected",
        WITHDRAWN: "Withdrawn",
      };
      return statusMap[status] || status;
    },

    getStatusBadge(status) {
      switch (status) {
        case "PENDING":
          return "warning";
        case "ACCEPTED":
          return "success";
        case "REJECTED":
          return "danger";
        case "WITHDRAWN":
          return "secondary";
        default:
          return "light";
      }
    },

    getImagesArray(images) {
      if (!images) return [];
      try {
        if (Array.isArray(images)) return images;

        if (typeof images === "string") {
          let cleaned = images.replace(/^"|"$/g, "").replace(/\\"/g, '"');

          try {
            const parsed = JSON.parse(cleaned);
            return Array.isArray(parsed) ? parsed : [parsed];
          } catch (e) {
            if (cleaned.includes(",")) {
              return cleaned
                .split(",")
                .map((img) => img.trim().replace(/^"|"$/g, ""));
            }
            return [cleaned];
          }
        }
        return [];
      } catch (e) {
        console.error("Error parsing images:", e);
        return [];
      }
    },

    getImageUrl(imagePath) {
      if (!imagePath) return require("@/assets/images/products/img-5.png");

      const cleanPath = String(imagePath)
        .replace(/^"|"$/g, "")
        .replace(/^\/|\/$/g, "")
        .trim();

      if (cleanPath.startsWith("http") || cleanPath.startsWith("data:")) {
        return cleanPath;
      }

      return `${import.meta.env.VITE_API_URL}/uploads/${cleanPath}`;
    },

    handleImageError(event) {
      event.target.src = require("@/assets/images/products/img-5.png");
    },

    async fetchBids() {
      try {
        this.isFormDisabled = true;
        const response = await SalvageBidService.getAllBids(
          this.pagination.currentPage + 1,
          this.pagination.itemsPerPage,
          this.searchStatus
        );

        if (response?.success) {
          this.bids = response.data || [];
          this.pagination = {
            currentPage: response.pagination.currentPage - 1,
            itemsPerPage: response.pagination.itemsPerPage,
            totalItems: response.pagination.totalItems,
            totalPages: response.pagination.totalPages,
          };
        } else {
          this.bids = [];
        }
      } catch (error) {
        console.error("Error fetching bids:", error);
        Swal.fire("Error", "Failed to fetch bids", "error");
        this.bids = [];
      } finally {
        this.isFormDisabled = false;
      }
    },

    changePage(page) {
      if (page >= 0 && page <= this.maxPage) {
        this.pagination.currentPage = page;
      }
    },

    clearSearch() {
      this.searchTerm = "";
      this.searchStatus = "";
      this.pagination.currentPage = 0;
    },

    goBack() {
      this.$router.push("/admin/dashboard");
    },

    async acceptBid(bidId) {
      try {
        const result = await Swal.fire({
          title: "Are you sure?",
          text: "This will accept the bid and mark the item as sold.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, accept bid!",
          cancelButtonText: "No, cancel!",
        });

        if (result.isConfirmed) {
          await SalvageBidService.acceptBid(bidId);
          Swal.fire("Success!", "Bid has been accepted", "success");
          this.fetchBids();
        }
      } catch (error) {
        Swal.fire("Error", "Failed to accept bid", "error");
      }
    },

    showRejectModal(bid) {
      this.selectedBid = bid;
      this.rejectReason = "";
      this.$nextTick(() => {
        if (!this.modals.rejectModal) {
          this.modals.rejectModal = new bootstrap.Modal(
            document.getElementById("rejectModal"),
            { backdrop: "static" }
          );
        }
        this.modals.rejectModal.show();
      });
    },

    async rejectBid() {
      try {
        if (!this.selectedBid) return;
        await SalvageBidService.rejectBid(
          this.selectedBid.id,
          this.rejectReason
        );
        Swal.fire("Success!", "Bid has been rejected", "success");
        this.modals.rejectModal.hide();
        this.fetchBids();
      } catch (error) {
        Swal.fire("Error", "Failed to reject bid", "error");
      }
    },

    viewBuyer(buyer) {
      this.selectedBuyer = buyer;
      this.$nextTick(() => {
        if (!this.modals.buyerModal) {
          this.modals.buyerModal = new bootstrap.Modal(
            document.getElementById("buyerModal"),
            { backdrop: "static" }
          );
        }
        this.modals.buyerModal.show();
      });
    },

    viewItem(item) {
      this.selectedBid = {
        id: "ITEM_VIEW",
        SalvageItem: item,
        status: "N/A",
        bidAmount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      this.$nextTick(() => {
        if (!this.modals.detailsModal) {
          this.modals.detailsModal = new bootstrap.Modal(
            document.getElementById("detailsModal"),
            { backdrop: "static" }
          );
        }
        this.modals.detailsModal.show();
      });
    },

    showFullImage(image) {
      this.fullImageUrl = this.getImageUrl(image);
      this.$nextTick(() => {
        if (!this.modals.imageModal) {
          this.modals.imageModal = new bootstrap.Modal(
            document.getElementById("imageModal"),
            { backdrop: "static" }
          );
        }
        this.modals.imageModal.show();
      });
    },

    confirmWithdrawBid(bidId) {
      Swal.fire({
        title: "Withdraw Bid?",
        text: "Are you sure you want to withdraw this bid?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, withdraw",
        cancelButtonText: "Cancel",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            await SalvageBidService.cancelBid(bidId);
            Swal.fire("Success", "Bid has been withdrawn", "success");
            this.fetchBids();
          } catch (error) {
            Swal.fire("Error", "Failed to withdraw bid", "error");
          }
        }
      });
    },
  },

  watch: {
    searchStatus() {
      this.fetchBids();
    },
  },

  mounted() {
    this.fetchBids();
  },

  beforeUnmount() {
    // Clean up modal instances
    Object.values(this.modals).forEach((modal) => {
      if (modal) {
        modal.dispose();
      }
    });
  },
};
</script>

<style scoped>
/* Keep all existing styles the same */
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
  padding: 30px;
  padding-top: 50px;
  border-radius: 10px;
  background-color: #ffffff;
}

.documented_table {
  display: none;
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

.buyer-info p {
  margin-bottom: 0;
  padding: 8px;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.item-images {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.image-thumbnail {
  width: 100px;
  height: 100px;
  overflow: hidden;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.image-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.image-thumbnail:hover img {
  transform: scale(1.05);
}

.modal-header.bg-light {
  background-color: #f8f9fa !important;
  border-bottom: 1px solid #e9ecef;
}

.card-header.bg-light {
  background-color: #f8f9fa !important;
  border-bottom: 1px solid #e9ecef;
}

.carousel-control-prev,
.carousel-control-next {
  background-color: rgba(0, 0, 0, 0.2);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  top: 50%;
  transform: translateY(-50%);
}

.carousel-control-prev {
  left: 15px;
}

.carousel-control-next {
  right: 15px;
}

.item-details h5 {
  color: #333;
  margin-bottom: 1rem;
}

.additional-info {
  border-top: 1px solid #eee;
}

.modal-footer {
  border-top: 1px solid #e9ecef;
}

@media (max-width: 768px) {
  .modal-dialog {
    margin: 0.5rem auto;
  }

  .carousel-inner img {
    height: 200px !important;
  }
}
</style>
