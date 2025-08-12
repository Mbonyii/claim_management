<template>
  <div class="page">
    <!-- Title and Subtitle -->
    <div class="mb-4">
      <h1 style="font-size: 22px; margin-top: 20px">Bids on My Items</h1>
      <p style="margin-bottom: 20px">
        View and manage bids on your salvage items
      </p>
    </div>

    <div class="table_body">
      <!-- Search and Filters -->
      <div class="d-flex justify-content-between mb-4" id="wrap-func-module">
        <div class="d-flex wrapped-children">
          <input
            v-model="searchTerm"
            type="text"
            class="form-control me-3"
            placeholder="Search by item name..."
          />
          <select v-model="filterStatus" class="form-control">
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        <!-- Clear Filters Button -->
        <button
          @click="clearFilters"
          class="btn btn-secondary ms-3 wrapped-children"
          v-if="searchTerm || filterStatus"
        >
          Clear Filters
        </button>
      </div>

      <!-- Desktop Table View -->
      <table class="table align-middle table-nowrap mt-10">
        <thead style="text-align: center; background-color: #e8e9e5">
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Bidder</th>
            <th scope="col">Bid Amount</th>
            <th scope="col">Status</th>
            <th scope="col">Date Placed</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="bid in currentBids"
            :key="bid.id"
            style="text-align: center"
          >
            <td>
              <div class="d-flex align-items-center" v-if="bid.SalvageItem">
                <img
                  :src="getItemImage(bid.SalvageItem?.images)"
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
                    @click="showDetailsModal(bid)"
                    class="text-primary fw-bold border-0 bg-transparent p-0 text-start"
                  >
                    {{ bid.SalvageItem.name }}
                  </button>
                  <p class="text-muted small mb-0">
                    {{ bid.SalvageItem.partType }} -
                    {{ bid.SalvageItem.partNumber || "N/A" }}
                  </p>
                </div>
              </div>
              <div v-else class="text-muted">Item not available</div>
            </td>
            <td>
              <span v-if="bid.Buyer">
                {{ bid.Buyer.name || bid.Buyer.email }}
              </span>
              <span v-else class="text-muted">Unknown</span>
            </td>
            <td>Rwf {{ formatCurrency(bid.bidAmount) }}</td>
            <td>
              <span :class="`badge bg-${getStatusBadge(bid.status)}`">
                {{ formatStatus(bid.status) }}
              </span>
              <p
                v-if="bid.status === 'REJECTED' && bid.rejectionReason"
                class="small text-muted mt-1"
              >
                Reason: {{ bid.rejectionReason }}
              </p>
            </td>
            <td>{{ formatDate(bid.createdAt) }}</td>
            <td>
              <div class="hstack gap-2 justify-content-center">
                <button
                  v-if="bid.status === 'PENDING'"
                  @click="acceptBid(bid.id)"
                  class="btn btn-sm btn-success"
                  title="Accept Bid"
                >
                  <i class="ri-check-line"></i> Accept
                </button>
                <button
                  v-if="bid.status === 'PENDING'"
                  @click="showRejectModal(bid)"
                  class="btn btn-sm btn-outline-danger"
                  title="Reject Bid"
                >
                  <i class="ri-close-line"></i> Reject
                </button>
                <button
                  @click="showDetailsModal(bid)"
                  class="btn btn-sm btn-outline-primary"
                  title="View Details"
                >
                  <i class="ri-eye-line"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Mobile View -->
      <div class="documented_table">
        <div class="rowz" v-for="bid in currentBids" :key="bid.id">
          <h4>
            Item:
            <span v-if="bid.SalvageItem">
              <button
                @click="showDetailsModal(bid)"
                class="text-primary border-0 bg-transparent p-0 text-start"
              >
                {{ bid.SalvageItem.name }}
              </button>
              <p class="text-muted small mb-0">
                {{ bid.SalvageItem.partType }} -
                {{ bid.SalvageItem.partNumber || "N/A" }}
              </p>
            </span>
            <span v-else class="text-muted">Item not available</span>
          </h4>
          <h4>
            Bidder:
            <span v-if="bid.Buyer" class="text-muted">
              {{ bid.Buyer.name || bid.Buyer.email }}
            </span>
            <span v-else class="text-muted">Unknown</span>
          </h4>
          <h4>
            Image:
            <span>
              <img
                :src="getItemImage(bid.SalvageItem?.images)"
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
            Bid Amount: <span>Rwf {{ formatCurrency(bid.bidAmount) }}</span>
          </h4>
          <h4>
            Status:
            <span :class="`badge bg-${getStatusBadge(bid.status)}`">
              {{ formatStatus(bid.status) }}
            </span>
            <p
              v-if="bid.status === 'REJECTED' && bid.rejectionReason"
              class="small text-muted mt-1"
            >
              Reason: {{ bid.rejectionReason }}
            </p>
          </h4>
          <h4>
            Date Placed: <span>{{ formatDate(bid.createdAt) }}</span>
          </h4>
          <h4 style="display: flex">
            Actions:
            <div class="hstack gap-2">
              <button
                v-if="bid.status === 'PENDING'"
                @click="acceptBid(bid.id)"
                class="btn btn-sm btn-success"
                title="Accept Bid"
              >
                <i class="ri-check-line"></i>
              </button>
              <button
                v-if="bid.status === 'PENDING'"
                @click="showRejectModal(bid)"
                class="btn btn-sm btn-outline-danger"
                title="Reject Bid"
              >
                <i class="ri-close-line"></i>
              </button>
              <button
                @click="showDetailsModal(bid)"
                class="btn btn-sm btn-outline-primary"
                title="View Details"
              >
                <i class="ri-eye-line"></i>
              </button>
            </div>
          </h4>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <span>
          Showing {{ page * itemsPerPage + 1 }} -
          {{ Math.min((page + 1) * itemsPerPage, filteredBids.length) }}
          of {{ filteredBids.length }} bids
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
              <h5 class="modal-title">Bid Details</h5>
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
                            selectedBid?.SalvageItem?.images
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
                          getImagesArray(selectedBid?.SalvageItem?.images)
                            .length
                        }}
                        images
                      </div>
                    </div>

                    <!-- Item Info -->
                    <h6 class="mt-3">{{ selectedBid?.SalvageItem?.name }}</h6>
                    <p class="text-muted small mb-1">
                      {{ selectedBid?.SalvageItem?.partType }} -
                      {{ selectedBid?.SalvageItem?.condition || "N/A" }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <h6>Bid Information</h6>
                    <table class="table table-sm">
                      <tbody>
                        <tr>
                          <th>Bid Amount:</th>
                          <td>
                            Rwf {{ formatCurrency(selectedBid?.bidAmount) }}
                          </td>
                        </tr>
                        <tr>
                          <th>Status:</th>
                          <td>
                            <span
                              :class="`badge bg-${getStatusBadge(
                                selectedBid?.status
                              )}`"
                            >
                              {{ formatStatus(selectedBid?.status) }}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <th>Date Placed:</th>
                          <td>{{ formatDate(selectedBid?.createdAt) }}</td>
                        </tr>
                        <tr>
                          <th>Last Updated:</th>
                          <td>{{ formatDate(selectedBid?.updatedAt) }}</td>
                        </tr>
                        <tr v-if="selectedBid?.notes">
                          <th>Notes:</th>
                          <td>{{ selectedBid?.notes }}</td>
                        </tr>
                        <tr
                          v-if="
                            selectedBid?.status === 'REJECTED' &&
                            selectedBid?.rejectionReason
                          "
                        >
                          <th>Rejection Reason:</th>
                          <td>{{ selectedBid?.rejectionReason }}</td>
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
                          selectedBid?.SalvageItem?.images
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
                        getImagesArray(selectedBid?.SalvageItem?.images).length
                      }}
                      images
                    </div>
                  </div>

                  <!-- Item Info -->
                  <h6 class="mt-3">{{ selectedBid?.SalvageItem?.name }}</h6>
                  <p class="text-muted small mb-3">
                    {{ selectedBid?.SalvageItem?.partType }} -
                    {{ selectedBid?.SalvageItem?.condition || "N/A" }}
                  </p>
                </div>

                <!-- Bid Info List -->
                <div class="mb-3">
                  <h6>Bid Information</h6>
                  <div class="list-group">
                    <div class="list-group-item">
                      <strong>Bid Amount:</strong> Rwf
                      {{ formatCurrency(selectedBid?.bidAmount) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Status:</strong>
                      <span
                        :class="`badge bg-${getStatusBadge(
                          selectedBid?.status
                        )}`"
                      >
                        {{ formatStatus(selectedBid?.status) }}
                      </span>
                    </div>
                    <div class="list-group-item">
                      <strong>Date Placed:</strong>
                      {{ formatDate(selectedBid?.createdAt) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Last Updated:</strong>
                      {{ formatDate(selectedBid?.updatedAt) }}
                    </div>
                    <div v-if="selectedBid?.notes" class="list-group-item">
                      <strong>Notes:</strong> {{ selectedBid?.notes }}
                    </div>
                    <div
                      v-if="
                        selectedBid?.status === 'REJECTED' &&
                        selectedBid?.rejectionReason
                      "
                      class="list-group-item"
                    >
                      <strong>Rejection Reason:</strong>
                      {{ selectedBid?.rejectionReason }}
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
            </div>
          </div>
        </div>
      </div>

      <!-- Reject Modal -->
      <div class="modal fade" id="rejectModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Reject Bid</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <label for="rejectionReason" class="form-label"
                  >Reason for rejection</label
                >
                <textarea
                  v-model="rejectionReason"
                  class="form-control"
                  id="rejectionReason"
                  rows="3"
                  placeholder="Enter reason for rejecting this bid..."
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
              <button
                type="button"
                class="btn btn-danger"
                @click="rejectBid(selectedBid?.id)"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from "vue";
import { SalvageBidService } from "@/services/Salvage/SalvageBidService";
import Swal from "sweetalert2";

export default {
  name: "EmployeeBids",
  setup() {
    const bids = ref([]);
    const loading = ref(true);
    const searchTerm = ref("");
    const filterStatus = ref("");
    const page = ref(0);
    const itemsPerPage = ref(10);
    const selectedBid = ref(null);
    const rejectionReason = ref("");
    const defaultImage = require("@/assets/images/products/img-5.png");

    const fetchBids = async () => {
      try {
        loading.value = true;
        const response = await SalvageBidService.getEmployeeBiddedItems();
        bids.value = response.data || [];
      } catch (error) {
        console.error("Error fetching bids:", error);
        Swal.fire("Error", "Failed to fetch bids on your items", "error");
        bids.value = [];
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

    const acceptBid = async (bidId) => {
      try {
        await SalvageBidService.acceptBid(bidId);
        Swal.fire("Success", "Bid has been accepted", "success");
        fetchBids();
      } catch (error) {
        Swal.fire("Error", error.message || "Failed to accept bid", "error");
      }
    };

    const showRejectModal = (bid) => {
      selectedBid.value = bid;
      rejectionReason.value = "";
      const modal = new bootstrap.Modal(document.getElementById("rejectModal"));
      modal.show();
    };

    const rejectBid = async (bidId) => {
      try {
        if (!rejectionReason.value.trim()) {
          Swal.fire("Warning", "Please provide a rejection reason", "warning");
          return;
        }

        await SalvageBidService.rejectBid(bidId, rejectionReason.value);
        Swal.fire("Success", "Bid has been rejected", "success");

        // Close modal
        const modal = bootstrap.Modal.getInstance(
          document.getElementById("rejectModal")
        );
        modal.hide();

        fetchBids();
      } catch (error) {
        Swal.fire("Error", error.message || "Failed to reject bid", "error");
      }
    };

    const showDetailsModal = (bid) => {
      selectedBid.value = bid;
      const modal = new bootstrap.Modal(
        document.getElementById("detailsModal")
      );
      modal.show();
    };
    const formatStatus = (status) => {
      const statusMap = {
        PENDING: "Pending",
        ACCEPTED: "Accepted",
        REJECTED: "Rejected",
        WITHDRAWN: "Withdrawn",
      };
      return statusMap[status] || status;
    };

    const getStatusBadge = (status) => {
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
          return "info";
      }
    };

    const getItemImage = (images) => {
      if (!images) return defaultImage;

      try {
        let imageArray = [];
        let cleanedImages = images;

        // If it's a string with escaped quotes, clean it first
        if (typeof cleanedImages === "string") {
          // Remove outer quotes if they exist
          cleanedImages = cleanedImages.replace(/^"|"$/g, "");

          // Replace escaped quotes with regular quotes
          cleanedImages = cleanedImages.replace(/\\"/g, '"');

          // Try to parse as JSON
          try {
            imageArray = JSON.parse(cleanedImages);
          } catch (parseError) {
            // If parsing fails, try to handle as a single image string
            if (cleanedImages.startsWith("[") && cleanedImages.endsWith("]")) {
              // Handle cases like "[image1.jpg,image2.jpg]"
              imageArray = cleanedImages
                .slice(1, -1)
                .split(",")
                .map((img) => img.trim().replace(/^"|"$/g, ""));
            } else {
              // Treat as single image
              imageArray = [cleanedImages];
            }
          }
        } else if (Array.isArray(images)) {
          imageArray = images;
        }

        // Ensure we have an array and it's not empty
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

    const filteredBids = computed(() => {
      const term = searchTerm.value.toLowerCase();
      return bids.value.filter((bid) => {
        if (!bid.SalvageItem) return false;

        if (term && !bid.SalvageItem.name.toLowerCase().includes(term)) {
          return false;
        }

        if (filterStatus.value && bid.status !== filterStatus.value) {
          return false;
        }

        return true;
      });
    });

    const currentBids = computed(() => {
      const start = page.value * itemsPerPage.value;
      return filteredBids.value.slice(start, start + itemsPerPage.value);
    });

    const maxPage = computed(
      () => Math.ceil(filteredBids.value.length / itemsPerPage.value) - 1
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
      filterStatus.value = "";
      page.value = 0;
    };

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

    onMounted(() => {
      fetchBids();
    });

    return {
      bids,
      loading,
      searchTerm,
      filterStatus,
      page,
      currentBids,
      filteredBids,
      itemsPerPage,
      maxPage,
      rejectionReason,
      visiblePages,
      selectedBid,
      formatCurrency,
      formatDate,
      formatStatus,
      getStatusBadge,
      getItemImage,
      handleImageError,
      changePage,
      clearFilters,
      showDetailsModal,
      getImagesArray,
      getImageUrl,
      acceptBid,
      showRejectModal,
      rejectBid,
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

/* Payment modal styles */
.modal-content {
  border-radius: 10px;
}

.modal-header {
  border-bottom: 1px solid #e9ecef;
}

.modal-footer {
  border-top: 1px solid #e9ecef;
}
</style>
