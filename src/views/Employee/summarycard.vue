<template>
  <div class="card-holder">
    <!-- Looping over the cards array -->
    <div v-for="(card, index) in cards" :key="index" class="card-animate">
      <router-link :to="card.link" class="nav-link" exact-active-class="active">
        <div class="card-body d-flex align-items-center">
          <div class="avatar-sm flex-shrink-0">
            <span :class="'avatar-title ' + card.iconBg + ' rounded-2 fs-2'">
              <i :class="card.icon"></i>
            </span>
          </div>
          <div style="margin-left: 20px">
            <p class="text-uppercase fw-medium text-muted mb-2">
              {{ card.title }}
            </p>
            <div class="d-flex align-items-center mb-3">
              <h4 class="mb-0">{{ card.value }}</h4>
              <span v-if="card.trend" :class="'badge ms-2 ' + card.trendClass">
                <i :class="card.trendIcon"></i> {{ card.trend }}
              </span>
            </div>
            <p class="text-muted mb-0">
              {{ card.description }}
            </p>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script>
import { EmployeeStatsService } from "../../services/Employee/employeeStatsService";

export default {
  data() {
    return {
      cards: [],
      loading: false,
      error: null
    };
  },
  methods: {
    async fetchCounts() {
      try {
        this.loading = true;
        const stats = await EmployeeStatsService.getSalvageSummary();
        
        this.cards = [
          {
            title: "My Submitted Items",
            value: stats.submittedItems || 0,
            description: "Total salvage items I've submitted",
            icon: "ri-stack-line text-primary",
            iconBg: "bg-primary-subtle text-primary",
            link: "/employee/dashboard/review-salvages",
            trend: "+8%",
            trendClass: "bg-success",
            trendIcon: "ri-arrow-up-line"
          },
          {
            title: "My Open Bids",
            value: stats.submittedOpenBidItems || 0,
            description: "My items currently open for bidding",
            icon: "ri-auction-line text-danger",
            iconBg: "bg-danger-subtle text-danger",
            link: "/employee/dashboard/review-salvages",
            trend: "+3%",
            trendClass: "bg-success",
            trendIcon: "ri-arrow-up-line"
          },
          {
            title: "My Sales This Month",
            value: stats.employeeSalesThisMonth || 0,
            description: "Items I've sold this month",
            icon: "ri-money-dollar-circle-line text-success",
            iconBg: "bg-success-subtle text-success",
            link: "/employee/dashboard/review-salvages",
            trend: "+15%",
            trendClass: "bg-success",
            trendIcon: "ri-arrow-up-line"
          },
          {
            title: "Bids to Process",
            value: stats.pendingBidsProcessed || 0,
            description: "Bids awaiting my review",
            icon: "ri-time-line text-warning",
            iconBg: "bg-warning-subtle text-warning",
            link: "/employee/dashboard/review-salvages",
            trend: "+5%",
            trendClass: "bg-success",
            trendIcon: "ri-arrow-up-line"
          },
          {
            title: "My Sold Items",
            value: stats.submittedSoldItems || 0,
            description: "My submitted items that have been sold",
            icon: "ri-checkbox-circle-line text-secondary",
            iconBg: "bg-secondary-subtle text-secondary",
            link: "/employee/dashboard/review-salvages",
            trend: "+10%",
            trendClass: "bg-success",
            trendIcon: "ri-arrow-up-line"
          }
        ];
      } catch (error) {
        console.error("Error fetching employee counts:", error);
        this.error = "Failed to load dashboard data";
        
        // Fallback cards with placeholder data
        this.cards = this.getFallbackCards();
      } finally {
        this.loading = false;
      }
    },

    getFallbackCards() {
      return [
        {
          title: "My Submitted Items",
          value: "0",
          description: "Total salvage items I've submitted",
          icon: "ri-stack-line text-primary",
          iconBg: "bg-primary-subtle text-primary",
          link: "/employee/dashboard/review-salvages"
        },
        {
          title: "My Open Bids",
          value: "0",
          description: "My items currently open for bidding",
          icon: "ri-auction-line text-danger",
          iconBg: "bg-danger-subtle text-danger",
          link: "/employee/dashboard/review-salvages"
        },
        {
          title: "My Sales This Month",
          value: "0",
          description: "Items I've sold this month",
          icon: "ri-money-dollar-circle-line text-success",
          iconBg: "bg-success-subtle text-success",
          link: "/employee/dashboard/review-salvages"
        },
      ];
    },

    formatCurrency(amount) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(amount);
    }
  },
  mounted() {
    this.fetchCounts();
    
    // Refresh data every 2 minutes
    setInterval(this.fetchCounts, 2 * 60 * 1000);
  }
};
</script>
<style scoped>
.card-holder {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px 0px;
  width: 100%;
}

.card-animate {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background-color: rgb(250, 250, 250);
  flex: 1 1 400px;
  border: 1px solid rgb(225, 225, 225);
  border-radius: 6px;
}

.card-animate:hover {
  transform: translateY(-5px);
  box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.1);
}

.avatar-title {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 48px;
  width: 48px;
}

.card-body {
  width: 100%;
  padding: 20px;
}

.badge {
  font-size: 0.75em;
  padding: 0.25em 0.5em;
}

@media (max-width: 670px) {
  .card-animate {
    width: 100%;
  }
}
</style>