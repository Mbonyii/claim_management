<template>
  <div class="page">
    <div class="mb-4" style="margin-top:20px">
      <h1 class="heading">Dashboard</h1>
      <p class="subheading">View dashboard details</p>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2">Loading dashboard data...</p>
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
        <Summarycard />
      </div>

      <!-- Charts Section -->
      <!-- <div style="width:98%;padding:10px">
        <Chart :statsData="statsData" />
      </div> -->

    </div>
  </div>
</template>

<script>
import Summarycard from "./summarycard.vue";
import Chart from "./Chart.vue";
import { EmployeeStatsService } from "../../services/Employee/employeeStatsService";

export default {
  components: {
    Summarycard,
    Chart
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
        const data = await EmployeeStatsService.getSalvageSummary();
        this.statsData = data;
      } catch (err) {
        this.error = err.message || "Failed to load dashboard data";
        console.error("Error fetching stats:", err);
      } finally {
        this.loading = false;
      }
    },

    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString();
    },

    formatCurrency(amount) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(amount);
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
  text-transform: capitalize;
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
</style>