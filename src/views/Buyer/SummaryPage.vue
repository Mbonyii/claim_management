<template>
  <div class="page">
    <div class="mb-4" style="margin-top:20px">
      <h1 class="heading">Buyer Dashboard</h1>
      <p class="subheading">View your bidding and purchase activity</p>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2">Loading your dashboard data...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
      <button @click="fetchStats" class="btn btn-sm btn-outline-danger ms-3">
        Retry
      </button>
    </div>

    <!-- Content -->
    <div v-else>
      <!-- Card Container -->
      <div class="card-cont">
        <BuyerSummaryCard />
      </div>

      <!-- Recent Activity Section -->
      <div class="row mt-4">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h5 class="card-title mb-0">Recent Bids</h5>
              <router-link to="/buyer/dashboard/bids" class="btn btn-sm btn-outline-primary">
                View All
              </router-link>
            </div>
            <div class="card-body">
              <div v-if="statsData?.currentBids?.length">
                <div v-for="bid in statsData.currentBids.slice(0, 5)" :key="bid.id" class="d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div>
                    <h6 class="mb-0">{{ bid.SalvageItem?.name }}</h6>
                    <small class="text-muted">{{ bid.SalvageItem?.partType }}</small>
                    <br>
                    <small class="text-info">Rwf {{ bid.bidAmount }}</small>
                  </div>
                  <div class="text-end">
                    <span :class="`badge bg-${getStatusColor(bid.status)}`">
                      {{ bid.status }}
                    </span>
                    <br>
                    <small class="text-muted">{{ formatDate(bid.bidDate) }}</small>
                  </div>
                </div>
              </div>
              <p v-else class="text-muted">No active bids</p>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h5 class="card-title mb-0">Recent Purchases</h5>
              <router-link to="/buyer/dashboard/bids" class="btn btn-sm btn-outline-primary">
                View All
              </router-link>
            </div>
            <div class="card-body">
              <div v-if="statsData?.purchaseHistory?.length">
                <div v-for="purchase in statsData.purchaseHistory.slice(0, 5)" :key="purchase.id" class="d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div>
                    <h6 class="mb-0">{{ purchase.SalvageItem?.name }}</h6>
                    <small class="text-muted">{{ purchase.SalvageItem?.partType }}</small>
                  </div>
                  <div class="text-end">
                    <strong>Rwf {{ purchase.salePrice }}</strong>
                    <br>
                    <span :class="`badge bg-${getPaymentStatusColor(purchase.paymentStatus)}`">
                      {{ purchase.paymentStatus }}
                    </span>
                    <br>
                    <small class="text-muted">{{ formatDate(purchase.saleDate) }}</small>
                  </div>
                </div>
              </div>
              <p v-else class="text-muted">No recent purchases</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Recommendations Section -->
      <div class="row mt-4" v-if="statsData?.recommendedItems?.length">
        <div class="col-12">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title mb-0">Recommended for You</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div v-for="item in statsData.recommendedItems.slice(0, 4)" :key="item.id" class="col-md-3 col-sm-6 mb-3">
                  <div class="card h-100">
                    <img v-if="item.images && item.images[0]" :src="item.images[0]" class="card-img-top" :alt="item.name" style="height: 150px; object-fit: cover;">
                    <div class="card-body">
                      <h6 class="card-title">{{ item.name }}</h6>
                      <p class="card-text text-muted small mb-1">{{ item.partType }}</p>
                      <p class="card-text mb-1">
                        <strong>Rwf {{ item.estimatedValue || item.reservePrice }}</strong>
                      </p>
                      <span :class="`badge bg-${getConditionColor(item.condition)}`">
                        {{ item.condition }}
                      </span>
                    </div>
                    <div class="card-footer bg-transparent">
                      <router-link :to="`/open-to-bid/details/${item.id}`" class="btn btn-sm btn-primary w-100">
                        View Details
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BuyerSummaryCard from "./summarycard.vue";
import { BuyerStatsService } from "../../services/Buyer/buyerStatsService";

export default {
  components: {
    BuyerSummaryCard
  },
  data() {
    return {
      loading: true,
      error: null,
      statsData: null,
      refreshInterval: null
    };
  },
  methods: {
    async fetchStats() {
      try {
        this.loading = true;
        this.error = null;
        const data = await BuyerStatsService.getSalvageStats();
        this.statsData = data;
      } catch (err) {
        this.error = err.message || "Failed to load dashboard data";
        console.error("Error fetching buyer stats:", err);
      } finally {
        this.loading = false;
      }
    },

    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString();
    },

    getStatusColor(status) {
      const statusColors = {
        PENDING: 'warning',
        ACCEPTED: 'success',
        REJECTED: 'danger',
        EXPIRED: 'secondary',
        WITHDRAWN: 'info'
      };
      return statusColors[status] || 'secondary';
    },

    getPaymentStatusColor(status) {
      const statusColors = {
        PENDING: 'warning',
        PARTIAL: 'info',
        COMPLETED: 'success',
        REFUNDED: 'secondary'
      };
      return statusColors[status] || 'secondary';
    },

    getConditionColor(condition) {
      const conditionColors = {
        NEW: 'success',
        USED_GOOD: 'primary',
        USED_DAMAGED: 'warning',
        REFURBISHED: 'info',
        CORE: 'secondary'
      };
      return conditionColors[condition] || 'secondary';
    }
  },
  async mounted() {
    await this.fetchStats();
    
    // Refresh data every 5 minutes
    this.refreshInterval = setInterval(this.fetchStats, 5 * 60 * 1000);
  },
  beforeUnmount() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }
};
</script>

<style scoped>
.page {
  padding: 20px;
  width: 100%;
}

.card-cont {
  margin-bottom: 30px;
}

.card {
  margin-bottom: 20px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
}

.card-header {
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  padding: 15px 20px;
}

.card-body {
  padding: 20px;
}

.border-bottom {
  border-bottom: 1px solid #f1f3f4 !important;
}

.border-bottom:last-child {
  border-bottom: none !important;
}

.badge {
  font-size: 0.75em;
}
</style>