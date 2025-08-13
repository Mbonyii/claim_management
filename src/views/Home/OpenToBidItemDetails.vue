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
              <div class="card-header">
                <router-link
                  to="/open-to-bid"
                  class="btn btn-sm btn-outline-secondary me-2"
                >
                  <i class="ri-arrow-left-line"></i> Back to Items
                </router-link>
                <h4 class="card-title mb-0 d-inline-block ms-2">
                  Item Details
                </h4>
              </div>

              <div class="card-body">
                <div v-if="loading" class="text-center py-4">
                  <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                  </div>
                </div>

                <div v-else-if="error" class="alert alert-danger">
                  {{ error }}
                </div>

                <div v-else class="row">
                  <!-- Left Column - Images -->
                  <div class="col-md-6">
                    <div class="card-img-container position-relative">
                      <div
                        class="image-carousel"
                        :style="{
                          transform: `translateX(-${currentImageIndex * 100}%)`,
                        }"
                      >
                        <div
                          v-for="(img, idx) in itemImages"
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
                        v-if="itemImages.length > 1"
                        class="carousel-counter"
                      >
                        {{ currentImageIndex + 1 }}/{{ itemImages.length }}
                      </div>
                      <div
                        v-if="itemImages.length === 0"
                        class="no-image-placeholder"
                      >
                        <i class="ri-image-line"></i>
                        <span>No Image</span>
                      </div>

                      <!-- Carousel Controls -->
                      <div
                        v-if="itemImages.length > 1"
                        class="carousel-controls"
                      >
                        <button
                          class="carousel-control prev"
                          @click="prevImage"
                          :disabled="currentImageIndex === 0"
                        >
                          <i class="ri-arrow-left-line"></i>
                        </button>
                        <button
                          class="carousel-control next"
                          @click="nextImage"
                          :disabled="
                            currentImageIndex === itemImages.length - 1
                          "
                        >
                          <i class="ri-arrow-right-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Right Column - Details -->
                  <div class="col-md-6">
                    <h2 class="mb-3">{{ item.name }}</h2>
                    <p class="text-muted mb-4">
                      {{ item.partType }} - {{ item.partNumber }}
                    </p>

                    <div class="mb-4">
                      <h5>Description</h5>
                      <p>{{ item.notes || "No description provided" }}</p>
                    </div>

                    <div class="row">
                      <div class="col-md-6 mb-3">
                        <h5>Condition</h5>
                        <p>{{ formatCondition(item.condition) }}</p>
                      </div>
                      <div class="col-md-6 mb-3">
                        <h5>Quantity</h5>
                        <p>{{ item.quantity }}</p>
                      </div>
                      <div class="col-md-6 mb-3">
                        <h5>Reserve Price</h5>
                        <p>Rwf {{ formatCurrency(item.reservePrice) }}</p>
                      </div>
                      <div class="col-md-6 mb-3">
                        <h5>Estimated Value</h5>
                        <p>Rwf {{ formatCurrency(item.estimatedValue) }}</p>
                      </div>
                      <div class="col-md-6 mb-3">
                        <h5>Extracted Date</h5>
                        <p>{{ formatDate(item.extractedDate) }}</p>
                      </div>
                      <div class="col-md-6 mb-3">
                        <h5>Listed Date</h5>
                        <p>
                          {{
                            item.listedDate
                              ? formatDate(item.listedDate)
                              : "Not listed"
                          }}
                        </p>
                      </div>
                    </div>

                    <div class="mt-4" v-if="item.Submitter">
                      <h5>Submitted By</h5>
                      <p>
                        {{ item.Submitter.names }} ({{ item.Submitter.email }})
                      </p>
                      <h5>From</h5>
                      <p>
                        {{ item.Submitter.company.companyName }}
                      </p>
                    </div>

                    <div class="d-flex gap-3 mt-5">
                      <button
                        class="btn btn-primary flex-grow-1"
                        @click="handleBidClick"
                        :disabled="!isBuyerLoggedIn"
                      >
                        Place Bid
                      </button>
                      <router-link
                        to="/open-to-bid"
                        class="btn btn-outline-secondary flex-grow-1"
                      >
                        Back to List
                      </router-link>
                    </div>

                    <div
                      v-if="!isBuyerLoggedIn"
                      class="alert alert-warning mt-3"
                    >
                      You need to
                      <router-link to="/buyer">login</router-link> as a buyer to
                      place a bid.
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
    <div class="footer-wrapper">
      <div class="container footer-content">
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
      <div class="footer-bottom">
        &copy; {{ new Date().getFullYear() }}
        {{ isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal" }}. All rights
        reserved.
      </div>
    </div>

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
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SalvageItemService } from "@/services/Salvage/SalvageItemService";
import { SalvageBidService } from "@/services/Salvage/SalvageBidService"; // Add this import
import Swal from "sweetalert2";

export default {
  name: "OpenToBidItemDetails",
  setup() {
    const route = useRoute();
    const router = useRouter();
    const item = ref(null);
    const loading = ref(true);
    const error = ref(null);
    const currentImageIndex = ref(0);

    // Bid modal related
    const bidModal = ref(null);
    const currentItemId = ref(null); // Add this
    const bidAmount = ref(0);
    const minBidAmount = ref(0);
    const bidding = ref(false);

    const isBuyerLoggedIn = computed(() => {
      return !!localStorage.getItem("buyer");
    });

    const handleLogout = () => {
      localStorage.removeItem("buyer");
      window.location.reload();
    };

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

    const formatDate = (dateString) => {
      if (!dateString) return "N/A";
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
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

    const itemImages = computed(() => {
      if (!item.value?.images) return [];

      try {
        let imageArray = [];

        if (typeof item.value.images === "string") {
          const cleaned = item.value.images
            .replace(/^"|"$/g, "")
            .replace(/\\/g, "");
          try {
            imageArray = JSON.parse(cleaned);
          } catch {
            imageArray = [cleaned];
          }
        } else if (Array.isArray(item.value.images)) {
          imageArray = item.value.images;
        }

        return imageArray
          .map((img) => {
            const cleanedImg = img.replace(/^"|"$/g, "").replace(/^\//, "");
            return cleanedImg.startsWith("http")
              ? cleanedImg
              : `${import.meta.env.VITE_API_URL}/uploads/${cleanedImg}`;
          })
          .filter((img) => img);
      } catch (e) {
        console.error("Error parsing images:", e);
        return [];
      }
    });

    const fetchItem = async () => {
      try {
        loading.value = true;
        error.value = null;
        const response = await SalvageItemService.getOpenToBidItem(
          route.params.id
        );
        item.value = response.data;
      } catch (err) {
        console.error("Error fetching item:", err);
        error.value = err.message || "Failed to fetch item details";
      } finally {
        loading.value = false;
      }
    };

    const prevImage = () => {
      if (currentImageIndex.value > 0) {
        currentImageIndex.value--;
      }
    };

    const nextImage = () => {
      if (currentImageIndex.value < itemImages.value.length - 1) {
        currentImageIndex.value++;
      }
    };

    const handleImageError = (event) => {
      event.target.src = require("@/assets/images/products/img-5.png");
    };

    const validateBidAmount = () => {
      // Add this function
      return bidAmount.value >= minBidAmount.value;
    };

    const handleBidClick = () => {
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

      if (!item.value) return;

      currentItemId.value = item.value.id;
      minBidAmount.value = parseFloat(item.value.reservePrice) || 0;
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

        // Call API to place bid using the SalvageBidService
        const response = await SalvageBidService.createBid(
          currentItemId.value,
          bidAmount.value
        );

        Swal.fire({
          title: "Success!",
          text: "Your bid has been placed successfully",
          icon: "success",
        });

        bidModal.value.hide();
        fetchItem(); // Refresh item data
      } catch (error) {
        console.error("Error placing bid:", error);
        let errorMessage = "Failed to place bid";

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

    onMounted(() => {
      fetchItem();
    });

    return {
      item,
      loading,
      error,
      currentImageIndex,
      itemImages,
      isBuyerLoggedIn,
      formatCurrency,
      formatDate,
      formatCondition,
      prevImage,
      nextImage,
      handleImageError,
      handleBidClick,
      submitBid,
      bidAmount,
      minBidAmount,
      bidding,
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

.footer-logo {
  font-size: 24px;
  font-weight: 700;
  color: white;
  margin-bottom: 15px;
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

/* Additional styles for details page */
.carousel-controls {
  position: absolute;
  top: 50%;
  width: 100%;
  display: flex;
  justify-content: space-between;
  transform: translateY(-50%);
  padding: 0 10px;
}

.carousel-control {
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.carousel-control:hover {
  background: rgba(0, 0, 0, 0.8);
}

.carousel-control:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Make image carousel taller on details page */
.card-img-container {
  height: 400px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .card-img-container {
    height: 300px;
  }
}

.footer-wrapper {
  width: 100%;
  background-color: #222;
  color: #aaa;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 50px 20px 20px;
}

.footer-links a {
  color: #aaa;
  margin-left: 15px;
  text-decoration: none;
}

.footer-links a:hover {
  color: #fff;
}

.footer-bottom {
  text-align: center;
  padding: 10px;
  font-size: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
