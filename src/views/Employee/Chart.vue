<template>
  <div class="chart-container">
    <div class="card">
      <div class="card-header">
        <h5 class="card-title mb-0">Sales Performance</h5>
      </div>
      <div class="card-body">
        <canvas ref="chartCanvas" width="400" height="200"></canvas>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue';
import Chart from 'chart.js/auto';

export default {
  name: 'DashboardChart',
  props: {
    statsData: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props) {
    const chartCanvas = ref(null);
    let chartInstance = null;

    const initChart = () => {
      if (chartCanvas.value && props.statsData) {
        if (chartInstance) {
          chartInstance.destroy();
        }

        const ctx = chartCanvas.value.getContext('2d');
        chartInstance = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
              label: 'Sales Revenue',
              data: [12000, 19000, 15000, 25000, 22000, 30000],
              borderColor: '#0ab39c',
              backgroundColor: 'rgba(10, 179, 156, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                position: 'top',
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: function(value) {
                    return 'Rwf ' + value.toLocaleString();
                  }
                }
              }
            }
          }
        });
      }
    };

    onMounted(initChart);
    watch(() => props.statsData, initChart);

    return {
      chartCanvas
    };
  }
};
</script>

<style scoped>
.chart-container {
  width: 100%;
}
</style>