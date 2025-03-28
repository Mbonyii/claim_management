<template>
  <div class="page">
    <div class="mb-4" style="margin-top:20px">
      <h1 class="heading">Dashboard</h1>
      <p class="subheading">View dashboard details</p>
    </div>

    <!-- Card Container -->
    <div class="card-cont">
      <Summarycard
        :title="company.title"
        :value="company.value"
        :description="company.des"
        :percentage="company.percent"
        style="display: flex; width:100%; "
      />
    </div>

    <!-- Charts Section -->
    <div style=" width:98%;padding:10px">
      <Chart />
    </div>

    
</div>

</template>

<script>
import Summarycard from "./summarycard.vue";
import Chart from "./Chart.vue";
import PieChart from "./PieChart.vue";

export default {
  data() {
    return {
      company: {
        title: "company",
        value: "23",
        des: "Number of companies created",
        percent: "23.5%",
      },
      latestCompanies: [
        // Add company details here
      ],
    };
  },
  components: {
    Summarycard,
    Chart,
    PieChart,
  },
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


</style>
