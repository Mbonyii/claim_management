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
import { QuotationService } from "../../../services/LossAccessor/quotation";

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
        const {
          totalCompanyQuotations,
          totalSubmitedCompanyQuotations,
          totalPendingCompanyQuotations,
          totalCompletedCompanyQuotations,
          completedTasks,
          pendingTasks,
        } = response.data;

        // Populate the cards array with the fetched data
        this.cards = [
          {
            title: "Total Assigned Tasks",
            value: totalCompanyQuotations,
            description: "Number of all tasks assigned by insurance company",
            icon: "ri-stack-line text-primary",
            iconBg: "bg-primary-subtle text-primary",
            link: "/LossAccessor/dashboard/quotations", // Link for Total Assigned Tasks
          },
          {
            title: "Pending Tasks",
            value: totalPendingCompanyQuotations,
            description:
              "Tasks (quotation) you assigned to you by Insurance company waiting to be worked on",
            icon: "ri-time-line text-danger",
            iconBg: "bg-danger-subtle text-danger",
            link: "/LossAccessor/dashboard/quotations?status=pending", // Link for Pending Tasks
          },
          {
            title: "Completed Tasks",
            value: totalCompletedCompanyQuotations,
            description:
              "Tasks (quotation) you submitted and has been marked completed by Insurance company",
            icon: "ri-briefcase-2-line text-warning",
            iconBg: "bg-warning-subtle text-warning",
            link: "/LossAccessor/dashboard/quotations?status=completed", // Link for Completed Tasks
          },
          {
            title: "Submited Tasks",
            value: totalSubmitedCompanyQuotations,
            description:
              "Tasks (quotation) you submitted and under review by the Insurance company waiting for approval",
            icon: "ri-save-line text-primary",
            iconBg: "bg-info-subtle text-info",
            link: "/LossAccessor/dashboard/quotations?status=submitted", // Link for Pending Tasks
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
  /* border: 1px solid; */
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

.row {
  /* display: flex; */
  flex-wrap: wrap;
  gap: 1rem; /* Adjust the gap between cards */
}

.col-md-6,
.col-lg-3 {
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
}

.card-body {
  /* display: flex; */
  width: 100%;
  padding: 20px;
  /* border:2px solid red; */
}

@media (max-width: 670px) {
  .card-animate {
    width: 100%;
  }
}
</style>
