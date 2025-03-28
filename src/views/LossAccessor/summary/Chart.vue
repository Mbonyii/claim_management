<script>
import axios from 'axios';
import Chart from 'chart.js/auto';
import { QuotationService } from '../../../services/LossAccessor/quotation';

export default {
    data() {
        return {
            chart: null,
            monthlyData: []
        };
    },
    methods: {
        async fetchData() {
            try {
                // Fetch data from the backend
                const response = await QuotationService.ChartCount();

                // Update monthlyData with the new response structure
                this.monthlyData = response.monthlyData;
                console.log(response.monthlyData);

                // Define month names for the chart labels
                const months = [
                    "January", "February", "March", "April", "May", "June",
                    "July", "August", "September", "October", "November", "December"
                ];

                // Prepare data for the chart
                const totalQuotations = this.monthlyData.map(item => item.totalQuotations);
                const completedQuotations = this.monthlyData.map(item => item.completedQuotations);
                const submittedQuotations = this.monthlyData.map(item => item.submittedQuotations);
                const pendingQuotations = this.monthlyData.map(item => item.pendingQuotations);

                // Display the chart with the updated data
                this.displayChart(months, totalQuotations, completedQuotations, submittedQuotations, pendingQuotations);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        },

        displayChart(months, totalData, completedData, submittedData, pendingData) {
            // Destroy the existing chart if it exists
            if (this.chart) this.chart.destroy();

            // Get the chart context
            const ctx = document.getElementById('chart').getContext('2d');

            // Create a new chart
            this.chart = new Chart(ctx, {
                type: "bar",
                data: {
                    labels: months,
                    datasets: [
                        {
                            label: "Total Quotations",
                            data: totalData,
                            backgroundColor: 'rgba(54, 162, 235, 0.8)', // Blue
                            borderColor: 'rgba(54, 162, 235, 1)',
                            borderWidth: 1
                        },
                        {
                            label: "Completed Quotations",
                            data: completedData,
                            backgroundColor: 'rgba(75, 192, 192, 0.8)', // Green
                            borderColor: 'rgba(75, 192, 192, 1)',
                            borderWidth: 1
                        },
                        {
                            label: "Submitted Quotations",
                            data: submittedData,
                            backgroundColor: 'rgba(255, 206, 86, 0.8)', // Yellow
                            borderColor: 'rgba(255, 206, 86, 1)',
                            borderWidth: 1
                        },
                        {
                            label: "Pending Quotations",
                            data: pendingData,
                            backgroundColor: 'rgba(255, 99, 132, 0.8)', // Red
                            borderColor: 'rgba(255, 99, 132, 1)',
                            borderWidth: 1
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                font: {
                                    size: 14,
                                    weight: 'bold'
                                }
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(0, 0, 0, 0.7)',
                            titleColor: '#fff',
                            bodyColor: '#fff',
                            borderColor: '#fff',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        x: {
                            stacked: false // Ensure x-axis is not stacked
                        },
                        y: {
                            stacked: false, // Ensure y-axis is not stacked
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1,
                                precision: 0
                            }
                        }
                    }
                }
            });
        }
    },
    mounted() {
        // Fetch data when the component is mounted
        this.fetchData();
    }
};
</script>

<template>
    <div class="chart-container">
        <canvas id="chart"></canvas>
    </div>
</template>

<style scoped>
.chart-container {
    width: 100%;
    margin: 5px auto;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

canvas {
    width: 100% !important;
    height: 450px !important;
    border-radius: 10px;
}
</style>