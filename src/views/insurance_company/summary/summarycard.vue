<template>
  <div class="card-holder">
    <!-- Looping over the cards array -->
    <div v-for="(card, index) in cards" :key="index" class="card-animate">
      <!-- Use router-link to make the card clickable -->
      <router-link :to="card.link" class="nav-link" exact-active-class="active">
        <div class="card-body d-flex align-items-center">
          <div class="avatar-sm flex-shrink-0">
            <span :class="'avatar-title ' + card.iconBg + ' rounded-2 fs-2'">
              <i :class="card.icon"></i>
            </span>
          </div>
          <div style="margin-left: 20px;">
            <p class="text-uppercase fw-medium text-muted mb-2">
              {{ card.title }}
            </p>
            <div class="d-flex align-items-center mb-3">
              <h4 class="mb-0">{{ card.value }}</h4>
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
import { QuotationService } from '../../../services/Company/quotation';

export default {
  data() {
    return {
      cards: [],
    };
  },
  methods: {
    async fetchCounts() {
      try {
        const response = await QuotationService.CompanyCount();
        console.log("Fetched counts:", response); // Debugging log

        const { totalCompanyQuotations, completedTasks, pendingTasks, lossAccessorCount, submitedTasks } = response;

        // Populate the cards array with the fetched data
        this.cards = [
          {
            title: "Total loss accessor",
            value: lossAccessorCount,
            description: "Tasks loss accessor works within company",
            icon: "ri-user-line text-warning",
            iconBg: "bg-warning-subtle text-warning",
            link: "/insurance_company/dashboard/review-accessor", // Added link
          },
          {
            title: "Total claims tasks",
            value: totalCompanyQuotations,
            description: "Number company claims",
            icon: "ri-stack-line text-primary",
            iconBg: "bg-primary-subtle text-primary",
            link: "/insurance_company/dashboard/claim-management", // Added link
          },
          {
          title: "Pending Tasks",
          value: pendingTasks,
          description: "Total claim Accessor waiting for completion",
          icon: "ri-time-line text-danger",
          iconBg: "bg-danger-subtle text-danger",
          link: "/insurance_company/dashboard/claim-management?status=pending", // Added link with status parameter
        },
        {
          title: "Completed Tasks",
          value: completedTasks,
          description: "Tasks claim submitted by loss accessor",
          icon: "ri-briefcase-2-line text-warning",
          iconBg: "bg-warning-subtle text-warning",
          link: "/insurance_company/dashboard/claim-management?status=completed", // Added link with status parameter
        },
        {
          title: "Submited Tasks",
          value: submitedTasks,
          description: "Tasks claim submitted by loss accessor",
          icon: "ri-save-line text-primary",
          iconBg: "bg-primary-subtle text-primary",
          link: "/insurance_company/dashboard/claim-management?status=submitted", // Added link with status parameter
        },
        ];
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    },
  },
  mounted() {
    this.fetchCounts(); // Fetch data when component is mounted
  },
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

.nav-link {
  text-decoration: none; /* Remove underline from links */
  color: inherit; /* Inherit text color */
}

@media (max-width: 670px) {
  .card-animate {
    width: 100%;
  }
}
</style>