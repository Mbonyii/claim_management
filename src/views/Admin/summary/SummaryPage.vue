<template>
  <div class="page">
    <div class="page-header">
      <h1 class="heading">Dashboard</h1>
      <p class="subheading">View dashboard details</p>
    </div>

    <!-- Summary Cards Section -->
    <div class="card-section">
      <Summarycard />
    </div>

    <!-- Charts Section
    <div class="charts-section">
      <Chart />
      <PieChart />
    </div> -->
  </div>
</template>

<script>
import Summarycard from "./summarycard.vue";
import Chart from "./Chart.vue";
import PieChart from "./PieChart.vue";

export default {

  components: {
    Summarycard,
    Chart,
    PieChart
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB").replace(/\//g, "-");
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

.page-header {
  margin-bottom: 30px;
}

.heading {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #2c3e50;
}

.subheading {
  color: #7f8c8d;
  margin-bottom: 0;
}

.card-section {
  margin-bottom: 30px;
}

.charts-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
  margin-bottom: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  padding: 24px;
}

.companies-section {
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  padding: 24px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #2c3e50;
}

.table-container {
  overflow-x: auto;
}

.companies-table {
  width: 100%;
  border-collapse: collapse;
}

.companies-table th {
  background-color: #f8f9fa;
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;
  color: #2c3e50;
  border-bottom: 2px solid #e9ecef;
}

.companies-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #e9ecef;
}

.companies-table tbody tr:nth-child(odd) {
  background-color: #f8f9fa;
}

.companies-table tbody tr:hover {
  background-color: #e9ecef;
}

.mobile-companies-list {
  display: none;
}

.company-card {
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.info-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.info-row:last-child {
  margin-bottom: 0;
}

.label {
  font-weight: 600;
  color: #2c3e50;
}

.value {
  color: #7f8c8d;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .charts-section {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page {
    padding: 16px;
  }
  
  .charts-section {
    padding: 16px;
    gap: 16px;
  }
  
  .companies-section {
    padding: 16px;
  }
  
  .companies-table {
    display: none;
  }
  
  .mobile-companies-list {
    display: block;
  }
}

@media (max-width: 480px) {
  .heading {
    font-size: 20px;
  }
  
  .section-title {
    font-size: 18px;
  }
  
  .info-row {
    flex-direction: column;
  }
  
  .value {
    margin-top: 4px;
  }
}
</style>