<template>
  <div class="page">
    <!-- Title and Subtitle -->
    <div class="mb-4">
      <h1 style="font-size: 22px; margin-top: 20px">My Purchases</h1>
      <p style="margin-bottom: 20px">View your purchase history</p>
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
          <select v-model="filterPaymentStatus" class="form-control">
            <option value="">All Payment Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="PAID">Paid</option>
            <option value="FAILED">Failed</option>
          </select>
        </div>

        <!-- Clear Filters Button -->
        <button
          @click="clearFilters"
          class="btn btn-secondary ms-3 wrapped-children"
          v-if="searchTerm || filterPaymentStatus"
        >
          Clear Filters
        </button>
      </div>

      <!-- Desktop Table View -->
      <table class="table align-middle table-nowrap mt-10">
        <thead style="text-align: center; background-color: #e8e9e5">
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Quantity</th>
            <th scope="col">Price</th>
            <th scope="col">Total</th>
            <th scope="col">Payment Status</th>
            <th scope="col">Payment Method</th>
            <th scope="col">Purchase Date</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="purchase in currentPurchases"
            :key="purchase.id"
            style="text-align: center"
          >
            <td>
              <div class="d-flex align-items-center" v-if="purchase.SalvageItem">
                <img
                  :src="getItemImage(purchase.SalvageItem?.images)"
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
                    @click="showDetailsModal(purchase)"
                    class="text-primary fw-bold border-0 bg-transparent p-0 text-start"
                  >
                    {{ purchase.SalvageItem.name }}
                  </button>
                  <p class="text-muted small mb-0">
                    {{ purchase.SalvageItem.partType }} -
                    {{ purchase.SalvageItem.partNumber || "N/A" }}
                  </p>
                </div>
              </div>
              <div v-else class="text-muted">Item not available</div>
            </td>
            <td>{{ purchase.quantitySold }}</td>
            <td>Rwf {{ formatCurrency(purchase.salePrice) }}</td>
            <td>Rwf {{ formatCurrency(purchase.salePrice * purchase.quantitySold) }}</td>
            <td>
              <span :class="`badge bg-${getPaymentStatusBadge(purchase.paymentStatus)}`">
                {{ formatPaymentStatus(purchase.paymentStatus) }}
              </span>
            </td>
            <td>{{ formatPaymentMethod(purchase.paymentMethod) }}</td>
            <td>{{ formatDate(purchase.saleDate || purchase.createdAt) }}</td>
            <td>
              <div class="hstack gap-2 justify-content-center">
                <button
                  @click="showDetailsModal(purchase)"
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
        <div class="rowz" v-for="purchase in currentPurchases" :key="purchase.id">
          <h4>
            Item:
            <span v-if="purchase.SalvageItem">
              <button
                @click="showDetailsModal(purchase)"
                class="text-primary border-0 bg-transparent p-0 text-start"
              >
                {{ purchase.SalvageItem.name }}
              </button>
              <p class="text-muted small mb-0">
                {{ purchase.SalvageItem.partType }} -
                {{ purchase.SalvageItem.partNumber || "N/A" }}
              </p>
            </span>
            <span v-else class="text-muted">Item not available</span>
          </h4>
          <h4>
            Image:
            <span>
              <img
                :src="getItemImage(purchase.SalvageItem?.images)"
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
            Quantity: <span>{{ purchase.quantitySold }}</span>
          </h4>
          <h4>
            Price: <span>Rwf {{ formatCurrency(purchase.salePrice) }}</span>
          </h4>
          <h4>
            Total: <span>Rwf {{ formatCurrency(purchase.salePrice * purchase.quantitySold) }}</span>
          </h4>
          <h4>
            Payment Status:
            <span :class="`badge bg-${getPaymentStatusBadge(purchase.paymentStatus)}`">
              {{ formatPaymentStatus(purchase.paymentStatus) }}
            </span>
          </h4>
          <h4>
            Payment Method: <span>{{ formatPaymentMethod(purchase.paymentMethod) }}</span>
          </h4>
          <h4>
            Purchase Date: <span>{{ formatDate(purchase.saleDate || purchase.createdAt) }}</span>
          </h4>
          <h4 style="display: flex">
            Actions:
            <div class="hstack gap-2">
              <button
                @click="showDetailsModal(purchase)"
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
          {{ Math.min((page + 1) * itemsPerPage, filteredPurchases.length) }}
          of {{ filteredPurchases.length }} purchases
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
              <h5 class="modal-title">Purchase Details</h5>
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
                            selectedPurchase?.SalvageItem?.images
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
                          getImagesArray(selectedPurchase?.SalvageItem?.images)
                            .length
                        }}
                        images
                      </div>
                    </div>

                    <!-- Item Info -->
                    <h6 class="mt-3">{{ selectedPurchase?.SalvageItem?.name }}</h6>
                    <p class="text-muted small mb-1">
                      {{ selectedPurchase?.SalvageItem?.partType }} -
                      {{ selectedPurchase?.SalvageItem?.condition || "N/A" }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <h6>Purchase Information</h6>
                    <table class="table table-sm">
                      <tbody>
                        <tr>
                          <th>Quantity:</th>
                          <td>{{ selectedPurchase?.quantitySold }}</td>
                        </tr>
                        <tr>
                          <th>Unit Price:</th>
                          <td>Rwf {{ formatCurrency(selectedPurchase?.salePrice) }}</td>
                        </tr>
                        <tr>
                          <th>Total Amount:</th>
                          <td>Rwf {{ formatCurrency(selectedPurchase?.salePrice * selectedPurchase?.quantitySold) }}</td>
                        </tr>
                        <tr>
                          <th>Payment Status:</th>
                          <td>
                            <span
                              :class="`badge bg-${getPaymentStatusBadge(
                                selectedPurchase?.paymentStatus
                              )}`"
                            >
                              {{ formatPaymentStatus(selectedPurchase?.paymentStatus) }}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <th>Payment Method:</th>
                          <td>{{ formatPaymentMethod(selectedPurchase?.paymentMethod) }}</td>
                        </tr>
                        <tr>
                          <th>Purchase Date:</th>
                          <td>{{ formatDate(selectedPurchase?.saleDate || selectedPurchase?.createdAt) }}</td>
                        </tr>
                        <tr>
                          <th>Transaction Reference:</th>
                          <td>{{ selectedPurchase?.transactionReference || 'N/A' }}</td>
                        </tr>
                        <tr v-if="selectedPurchase?.notes">
                          <th>Notes:</th>
                          <td>{{ selectedPurchase?.notes }}</td>
                        </tr>
                        <tr>
                          <th>Sold By:</th>
                          <td>{{ selectedPurchase?.SalesPerson?.username || 'N/A' }}</td>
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
                          selectedPurchase?.SalvageItem?.images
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
                        getImagesArray(selectedPurchase?.SalvageItem?.images).length
                      }}
                      images
                    </div>
                  </div>

                  <!-- Item Info -->
                  <h6 class="mt-3">{{ selectedPurchase?.SalvageItem?.name }}</h6>
                  <p class="text-muted small mb-3">
                    {{ selectedPurchase?.SalvageItem?.partType }} -
                    {{ selectedPurchase?.SalvageItem?.condition || "N/A" }}
                  </p>
                </div>

                <!-- Purchase Info List -->
                <div class="mb-3">
                  <h6>Purchase Information</h6>
                  <div class="list-group">
                    <div class="list-group-item">
                      <strong>Quantity:</strong> {{ selectedPurchase?.quantitySold }}
                    </div>
                    <div class="list-group-item">
                      <strong>Unit Price:</strong> Rwf {{ formatCurrency(selectedPurchase?.salePrice) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Total Amount:</strong> Rwf {{ formatCurrency(selectedPurchase?.salePrice * selectedPurchase?.quantitySold) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Payment Status:</strong>
                      <span
                        :class="`badge bg-${getPaymentStatusBadge(
                          selectedPurchase?.paymentStatus
                        )}`"
                      >
                        {{ formatPaymentStatus(selectedPurchase?.paymentStatus) }}
                      </span>
                    </div>
                    <div class="list-group-item">
                      <strong>Payment Method:</strong> {{ formatPaymentMethod(selectedPurchase?.paymentMethod) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Purchase Date:</strong> {{ formatDate(selectedPurchase?.saleDate || selectedPurchase?.createdAt) }}
                    </div>
                    <div class="list-group-item">
                      <strong>Transaction Reference:</strong> {{ selectedPurchase?.transactionReference || 'N/A' }}
                    </div>
                    <div v-if="selectedPurchase?.notes" class="list-group-item">
                      <strong>Notes:</strong> {{ selectedPurchase?.notes }}
                    </div>
                    <div class="list-group-item">
                      <strong>Sold By:</strong> {{ selectedPurchase?.SalesPerson?.username || 'N/A' }}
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
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from "vue";
import { SoldSalvageService } from "@/services/Salvage/SoldSalvageService";
import Swal from "sweetalert2";

export default {
  name: "BuyerPurchases",
  setup() {
    const purchases = ref([]);
    const loading = ref(true);
    const searchTerm = ref("");
    const filterPaymentStatus = ref("");
    const page = ref(0);
    const itemsPerPage = ref(10);
    const selectedPurchase = ref(null);
    const defaultImage = require("@/assets/images/products/img-5.png");

    const fetchPurchases = async () => {
      try {
        loading.value = true;
        const response = await SoldSalvageService.getBuyerPurchases();
        purchases.value = response.data || [];
      } catch (error) {
        console.error("Error fetching purchases:", error);
        Swal.fire("Error", "Failed to fetch your purchases", "error");
        purchases.value = [];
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

    const formatPaymentStatus = (status) => {
      const statusMap = {
        PENDING: "Pending",
        PAID: "Paid",
        FAILED: "Failed",
      };
      return statusMap[status] || status;
    };

    const getPaymentStatusBadge = (status) => {
      switch (status) {
        case "PENDING":
          return "warning";
        case "PAID":
          return "success";
        case "FAILED":
          return "danger";
        default:
          return "info";
      }
    };

    const formatPaymentMethod = (method) => {
      const methodMap = {
        CASH: "Cash",
        MTN_MOMO: "MTN Mobile Money",
        AIRTEL_MONEY: "Airtel Money",
        BANK_TRANSFER: "Bank Transfer",
        CARD: "Card Payment",
      };
      return methodMap[method] || method;
    };

    const showDetailsModal = (purchase) => {
      selectedPurchase.value = purchase;
      const modal = new bootstrap.Modal(
        document.getElementById("detailsModal")
      );
      modal.show();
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

    const filteredPurchases = computed(() => {
      const term = searchTerm.value.toLowerCase();
      return purchases.value.filter((purchase) => {
        if (!purchase.SalvageItem) return false;

        if (term && !purchase.SalvageItem.name.toLowerCase().includes(term)) {
          return false;
        }

        if (filterPaymentStatus.value && purchase.paymentStatus !== filterPaymentStatus.value) {
          return false;
        }

        return true;
      });
    });

    const currentPurchases = computed(() => {
      const start = page.value * itemsPerPage.value;
      return filteredPurchases.value.slice(start, start + itemsPerPage.value);
    });

    const maxPage = computed(
      () => Math.ceil(filteredPurchases.value.length / itemsPerPage.value) - 1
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
      fetchPurchases();
    });

    return {
      purchases,
      loading,
      searchTerm,
      filterPaymentStatus,
      page,
      currentPurchases,
      filteredPurchases,
      maxPage,
      visiblePages,
      selectedPurchase,
      itemsPerPage,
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
      getImagesArray,
      getImageUrl,
    };
  },
};
</script>

<style scoped>
/* Reuse styles from your existing table_body styles */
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
</style>