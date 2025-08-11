<template>
  <div class="landing-page">
    <!-- Navigation -->
    <nav class="navbar">
      <div class="container">
        <div class="logo">
          <router-link to="/">
            {{ isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal" }}
          </router-link>
        </div>
        <div class="nav-links">
          <template v-if="!isBuyerLoggedIn">
            <router-link to="/buyer" class="nav-link">Login</router-link>
            <router-link to="/buyer/register" class="nav-link btn-primary">
              Register
            </router-link>
          </template>
          <template v-else>
            <router-link to="/buyer/dashboard" class="nav-link">
              Dashboard
            </router-link>
            <button @click="handleLogout" class="nav-link btn-primary">
              Logout
            </button>
          </template>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <section class="bidding-section">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <div class="card">
              <div
                class="card-header d-flex justify-content-between align-items-center"
              >
                <h4 class="card-title mb-0">Items Open to Bid</h4>
                <!-- Search and Filters -->
                <div class="d-flex gap-2">
                  <input
                    v-model="searchTerm"
                    type="text"
                    class="form-control form-control-sm"
                    placeholder="Search..."
                    style="width: 200px"
                  />
                  <select
                    v-model="filterCondition"
                    class="form-select form-select-sm"
                    style="width: 150px"
                  >
                    <option value="">All Conditions</option>
                    <option value="NEW">New</option>
                    <option value="USED_GOOD">Used - Good</option>
                    <option value="USED_DAMAGED">Used - Damaged</option>
                    <option value="REFURBISHED">Refurbished</option>
                    <option value="CORE">Core</option>
                  </select>
                  <select
                    v-model="filterPartType"
                    class="form-select form-select-sm"
                    style="width: 150px"
                  >
                    <option value="">All Types</option>
                    <option value="Engine">Engine</option>
                    <option value="Transmission">Transmission</option>
                    <option value="Bumper">Bumper</option>
                    <option value="Door">Door</option>
                  </select>
                </div>
              </div>
              <div class="card-body">
                <div v-if="loading" class="text-center py-4">
                  <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                  </div>
                </div>

                <div v-else>
                  <div
                    v-if="filteredItems.length === 0"
                    class="text-center py-4"
                  >
                    <p>No items match your search criteria.</p>
                  </div>

                  <div v-else class="row">
                    <div
                      v-for="item in paginatedItems"
                      :key="item.id"
                      class="col-md-4 mb-4"
                    >
                      <div class="card h-100">
                        <!-- Image Carousel -->
                        <div class="card-img-container position-relative">
                          <div
                            class="image-carousel"
                            :style="{
                              transform: `translateX(-${
                                currentImageIndex[item.id] * 100
                              }%)`,
                            }"
                          >
                            <div
                              v-for="(img, idx) in getItemImages(item.images)"
                              :key="idx"
                              class="carousel-slide"
                            >
                              <img
                                :src="img"
                                alt="Item image"
                                class="carousel-image"
                                @error="handleImageError"
                              />
                            </div>
                          </div>
                          <div
                            v-if="getItemImages(item.images).length > 1"
                            class="carousel-counter"
                          >
                            {{ (currentImageIndex[item.id] || 0) + 1 }}/{{
                              getItemImages(item.images).length
                            }}
                          </div>
                          <div
                            v-if="getItemImages(item.images).length === 0"
                            class="no-image-placeholder"
                          >
                            <i class="ri-image-line"></i>
                            <span>No Image</span>
                          </div>
                        </div>

                        <div class="card-body">
                          <h5 class="card-title">{{ item.name }}</h5>
                          <p class="card-text text-muted">
                            {{ item.partType }} - {{ item.partNumber }}
                          </p>
                          <ul class="list-group list-group-flush mb-3">
                            <li class="list-group-item">
                              <strong>Condition:</strong>
                              {{ formatCondition(item.condition) }}
                            </li>
                            <li class="list-group-item">
                              <strong>Quantity:</strong> {{ item.quantity }}
                            </li>
                            <li class="list-group-item">
                              <strong>Reserve Price:</strong> Rwf
                              {{ formatCurrency(item.reservePrice) }}
                            </li>
                            <li class="list-group-item">
                              <strong>Estimated Value:</strong> Rwf
                              {{ formatCurrency(item.estimatedValue) }}
                            </li>
                          </ul>

                          <div class="d-flex justify-content-between">
                            <router-link
                              :to="`/open-to-bid/details/${item.id}`"
                              class="btn btn-sm btn-outline-primary"
                            >
                              View Details
                            </router-link>
                            <button
                              class="btn btn-sm btn-primary"
                              @click="handleBidClick(item.id)"
                            >
                              Place Bid
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Pagination -->
                  <div class="row mt-4" v-if="totalPages > 1">
                    <div class="col-12">
                      <nav aria-label="Page navigation">
                        <ul class="pagination justify-content-center">
                          <li
                            class="page-item"
                            :class="{ disabled: currentPage === 1 }"
                          >
                            <button
                              class="page-link"
                              @click="changePage(currentPage - 1)"
                            >
                              Previous
                            </button>
                          </li>
                          <li
                            v-for="page in visiblePages"
                            :key="page"
                            class="page-item"
                            :class="{ active: page === currentPage }"
                          >
                            <button class="page-link" @click="changePage(page)">
                              {{ page }}
                            </button>
                          </li>
                          <li
                            class="page-item"
                            :class="{ disabled: currentPage === totalPages }"
                          >
                            <button
                              class="page-link"
                              @click="changePage(currentPage + 1)"
                            >
                              Next
                            </button>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-logo">
            {{ isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal" }}
          </div>
          <div class="footer-links">
            <router-link to="/about">About Us</router-link>
            <router-link to="/contact">Contact</router-link>
            <router-link to="/privacy">Privacy Policy</router-link>
            <router-link to="/terms">Terms of Service</router-link>
          </div>
        </div>
        <div class="copyright">
          &copy; {{ new Date().getFullYear() }}
          {{ isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal" }}. All rights
          reserved.
        </div>
      </div>
    </footer>

    <!-- Bid Modal -->
    <div class="modal fade" id="bidModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Place a Bid</h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitBid">
              <div class="mb-3">
                <label class="form-label">Item Details</label>
                <div class="card mb-3">
                  <div class="card-body">
                    <h6>{{ currentBidItem?.name }}</h6>
                    <p class="text-muted small mb-1">
                      {{ currentBidItem?.partType }} -
                      {{ currentBidItem?.partNumber }}
                    </p>
                    <p class="small mb-1">
                      <strong>Condition:</strong>
                      {{ formatCondition(currentBidItem?.condition) }}
                    </p>
                    <p class="small mb-0">
                      <strong>Reserve Price:</strong> Rwf
                      {{ formatCurrency(currentBidItem?.reservePrice) }}
                    </p>
                  </div>
                </div>
              </div>

              <div class="mb-3">
                <label for="bidAmount" class="form-label"
                  >Your Bid Amount (Rwf)</label
                >
                <input
                  type="number"
                  class="form-control"
                  id="bidAmount"
                  v-model="bidAmount"
                  :min="minBidAmount"
                  step="0.01"
                  required
                />
                <div class="form-text">
                  Minimum bid: Rwf {{ formatCurrency(minBidAmount) }}
                </div>
              </div>
              <div class="d-flex justify-content-end">
                <button
                  type="button"
                  class="btn btn-outline-secondary me-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="bidding"
                >
                  <span v-if="bidding">
                    <span
                      class="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Processing...
                  </span>
                  <span v-else>Submit Bid</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed, watch, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { SalvageItemService } from "@/services/Salvage/SalvageItemService";
import { SalvageBidService } from "@/services/Salvage/SalvageBidService";
import Swal from "sweetalert2";

export default {
  name: "OpenToBidItems",
  setup() {
    const router = useRouter();
    const items = ref([]);
    const loading = ref(true);
    const searchTerm = ref("");
    const filterCondition = ref("");
    const filterPartType = ref("");
    const currentPage = ref(1);
    const itemsPerPage = ref(20);
    const rotationIntervals = ref({});

    // Bid modal related
    const bidModal = ref(null);
    const currentItemId = ref(null);
    const bidAmount = ref(0);
    const minBidAmount = ref(0);
    const bidding = ref(false);

    // Track current image index for each item's carousel
    const currentImageIndex = ref({});

    // Format currency as Rwf
    const formatCurrency = (value) => {
      if (value === undefined || value === null || value === "") {
        return "0.00";
      }

      const num = typeof value === "string" ? parseFloat(value) : value;

      if (isNaN(num)) {
        return "0.00";
      }

      return num.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    };

    // Get all images for an item
    const getItemImages = (images) => {
      if (!images) return [];

      try {
        let imageArray = [];

        if (typeof images === "string") {
          // Clean the string and parse JSON if possible
          const cleaned = images.replace(/^"|"$/g, "").replace(/\\/g, "");
          try {
            imageArray = JSON.parse(cleaned);
          } catch {
            // If not JSON, treat as single image
            imageArray = [cleaned];
          }
        } else if (Array.isArray(images)) {
          imageArray = images;
        }

        // Process each image to get full URL
        return imageArray
          .map((img) => {
            const cleanedImg = img.replace(/^"|"$/g, "").replace(/^\//, "");
            return cleanedImg.startsWith("http")
              ? cleanedImg
              : `${import.meta.env.VITE_API_URL}/uploads/${cleanedImg}`;
          })
          .filter((img) => img); // Filter out empty/null images
      } catch (e) {
        console.error("Error parsing images:", e);
        return [];
      }
    };

    const isBuyerLoggedIn = computed(() => {
      return !!localStorage.getItem("buyer");
    });

    // Add logout function
    const handleLogout = () => {
      localStorage.removeItem("buyer");
      window.location.reload();
    };

    // Auto-rotate images for carousel
    const startImageRotation = (itemId, imageCount) => {
      if (imageCount <= 1) return;

      clearInterval(rotationIntervals.value[itemId]);

      rotationIntervals.value[itemId] = setInterval(() => {
        currentImageIndex.value = {
          ...currentImageIndex.value,
          [itemId]: ((currentImageIndex.value[itemId] || 0) + 1) % imageCount,
        };
      }, 3000); // Rotate every 3 seconds
    };

    const formatCondition = (condition) => {
      const conditionMap = {
        CORE: "Core",
        USED_GOOD: "Used - Good",
        USED_DAMAGED: "Used - Damaged",
        NEW: "New",
        REFURBISHED: "Refurbished",
      };
      return conditionMap[condition] || condition;
    };

    const fetchItems = async () => {
      try {
        loading.value = true;
        const response = await SalvageItemService.getOpenToBidItems();

        // Update based on your API response structure
        items.value = response.data || [];
      } catch (error) {
        console.error("Error fetching items:", error);
        items.value = [];
        Swal.fire({
          title: "Error",
          text: error.message || "Failed to fetch items open to bid",
          icon: "error",
        });
      } finally {
        loading.value = false;
      }
    };

    // Filter items based on search and filters
    const filteredItems = computed(() => {
      const term = searchTerm.value.toLowerCase();
      return items.value.filter((item) => {
        // Search term filter
        if (term && !item.name.toLowerCase().includes(term)) {
          return false;
        }

        // Condition filter
        if (filterCondition.value && item.condition !== filterCondition.value) {
          return false;
        }

        // Part type filter
        if (filterPartType.value && item.partType !== filterPartType.value) {
          return false;
        }

        return true;
      });
    });

    // Pagination
    const totalPages = computed(() =>
      Math.ceil(filteredItems.value.length / itemsPerPage.value)
    );
    const paginatedItems = computed(() => {
      const start = (currentPage.value - 1) * itemsPerPage.value;
      return filteredItems.value.slice(start, start + itemsPerPage.value);
    });
    const visiblePages = computed(() => {
      const maxVisible = 5;
      const pages = [];
      let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2));
      let end = Math.min(totalPages.value, start + maxVisible - 1);

      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      return pages;
    });

    const changePage = (newPage) => {
      if (newPage >= 1 && newPage <= totalPages.value) {
        currentPage.value = newPage;
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    const validateBidAmount = () => {
      return bidAmount.value >= minBidAmount.value;
    };

    const currentBidItem = ref(null);

    const handleBidClick = (itemId) => {
      const buyer = JSON.parse(localStorage.getItem("buyer"));
      if (!buyer) {
        Swal.fire({
          title: "Login Required",
          text: "You need to login as a buyer to place a bid",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Login",
          cancelButtonText: "Cancel",
        }).then((result) => {
          if (result.isConfirmed) {
            router.push("/buyer");
          }
        });
        return;
      }
      const item = items.value.find((i) => i.id === itemId);
      if (!item) return;

      currentItemId.value = itemId;
      currentBidItem.value = item;
      minBidAmount.value = parseFloat(item.reservePrice) || 0;
      bidAmount.value = minBidAmount.value;

      if (!bidModal.value) {
        bidModal.value = new bootstrap.Modal(
          document.getElementById("bidModal")
        );
      }
      bidModal.value.show();
    };

    const submitBid = async () => {
      if (!validateBidAmount()) {
        Swal.fire({
          title: "Invalid Bid",
          text: `Your bid must be at least Rwf ${formatCurrency(
            minBidAmount.value
          )}`,
          icon: "error",
        });
        return;
      }
      try {
        bidding.value = true;

        // Call API to place bid using the new service
        const response = await SalvageBidService.createBid(
          currentItemId.value,
          bidAmount.value
        );

        // Show success message
        Swal.fire({
          title: "Success!",
          text: "Your bid has been placed successfully",
          icon: "success",
        });

        // Close modal and refresh data
        bidModal.value.hide();
        fetchItems();
      } catch (error) {
        console.error("Error placing bid:", error);
        let errorMessage = "Failed to place bid";

        // Handle specific error cases
        if (error.message.includes("at least")) {
          errorMessage = error.message;
        } else if (error.message.includes("not available")) {
          errorMessage = "This item is no longer available for bidding";
        }

        Swal.fire({
          title: "Error",
          text: errorMessage,
          icon: "error",
        });
      } finally {
        bidding.value = false;
      }
    };

    const handleImageError = (event) => {
      event.target.src = require("@/assets/images/products/img-5.png");
    };

    // Setup image rotation when items change
    watch(
      paginatedItems,
      (newItems) => {
        newItems.forEach((item) => {
          const images = getItemImages(item.images);
          if (images.length > 1) {
            startImageRotation(item.id, images.length);
          }
        });
      },
      { immediate: true }
    );

    onMounted(() => {
      fetchItems();
    });

    onBeforeUnmount(() => {
      // Cleanup rotation intervals
      Object.values(rotationIntervals.value).forEach((interval) => {
        clearInterval(interval);
      });
    });

    return {
      items,
      loading,
      searchTerm,
      filterCondition,
      filterPartType,
      filteredItems,
      paginatedItems,
      currentPage,
      totalPages,
      visiblePages,
      currentImageIndex,
      formatCurrency,
      getItemImages,
      formatCondition,
      changePage,
      handleBidClick,
      submitBid,
      bidAmount,
      minBidAmount,
      bidding,
      currentBidItem,
      validateBidAmount,
      handleImageError,
      isBuyerLoggedIn,
      handleLogout,
    };
  },
};
</script>
<style scoped>
.landing-page {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Navigation */
.navbar {
  padding: 20px 0;
  position: fixed;
  width: 100%;
  background-color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.navbar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  font-size: 24px;
  font-weight: 700;
  color: #6259ca;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-link {
  color: #333;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: #6259ca;
}

.btn-primary {
  background-color: #6259ca;
  color: white;
  border: 2px solid #6259ca;
}

.btn-primary:hover {
  background-color: #4f48a5;
  border-color: #4f48a5;
}

.btn-outline-primary {
  background-color: transparent;
  color: #6259ca;
  border: 2px solid #6259ca;
}

.btn-outline-primary:hover {
  background-color: #6259ca;
  color: white;
}

/* Bidding Section */
.bidding-section {
  padding: 150px 0 80px;
  background: linear-gradient(135deg, #f8f9ff 0%, #eef0ff 100%);
}

.card {
  transition: transform 0.2s;
  margin-bottom: 20px;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.card-img-container {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  overflow: hidden;
}

.card-img-container img {
  max-height: 100%;
  width: auto;
  object-fit: contain;
}

.no-image-placeholder {
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  color: #6c757d;
}

.no-image-placeholder i {
  font-size: 48px;
  margin-bottom: 10px;
}

/* Footer */
.footer {
  padding: 50px 0 20px;
  background-color: #222;
  color: #aaa;
  width: 100%;
  margin: 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
}

.footer-logo {
  font-size: 24px;
  font-weight: 700;
  color: white;
  margin-bottom: 15px;
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  color: #aaa;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: white;
}

.copyright {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #444;
}

/* Responsive Design */
@media (max-width: 768px) {
  .bidding-section {
    padding: 120px 0 60px;
  }

  .footer-content {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }

  .footer-links {
    flex-direction: column;
    gap: 10px;
  }
}
/* Image Carousel Styles */
.card-img-container {
  height: 200px;
  position: relative;
  overflow: hidden;
  background-color: #f8f9fa;
}

.image-carousel {
  display: flex;
  height: 100%;
  transition: transform 0.5s ease;
}

.carousel-slide {
  min-width: 100%;
  height: 100%;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.carousel-counter {
  position: absolute;
  top: 5px;
  right: 5px;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 10px;
  z-index: 1;
}

.no-image-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #6c757d;
}

.no-image-placeholder i {
  font-size: 48px;
  margin-bottom: 10px;
}

/* Form controls in header */
.form-control-sm,
.form-select-sm {
  height: calc(1.5em + 0.5rem + 2px);
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}

.nav-links button {
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.nav-links button.btn-primary {
  background-color: #6259ca;
  color: white;
  border: 2px solid #6259ca;
}

.nav-links button.btn-primary:hover {
  background-color: #4f48a5;
  border-color: #4f48a5;
}
</style>
