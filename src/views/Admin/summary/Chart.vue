<script>
import axios from 'axios';
import Chart from 'chart.js/auto'; // Import the chart.js library
const API_URL =
    import.meta.env.VITE_API_URL;
export default {
    data() {
        return {
            chart: null, // Store the chart instance for updates
        };
    },
    methods: {
        async fetchCompanyData() {
            try {
                // Fetch the data from the backend
                const response = await axios.get(`${API_URL}/api/admin/company/companiesbymonth`);
                const data = response.data;

                // Process the data for the chart
                const months = [
                    "January", "February", "March", "April", "May", "June",
                    "July", "August", "September", "October", "November", "December"
                ];
                const counts = Array(12).fill(0); // Initialize counts for all months

                // Populate counts based on the response data
                data.forEach(item => {
                    const monthIndex = parseInt(item.month, 10) - 1; // Adjust for 0-based index
                    counts[monthIndex] = parseInt(item.count, 10);
                });

                // Display the chart
                this.displayBarChart(months, counts);
            } catch (error) {
                console.error("Error fetching company data:", error);
            }
        },displayBarChart(months, counts) {
    // Destroy existing chart if any
    if (this.chart) {
        this.chart.destroy();
    }

    // Create a new chart with enhanced design
    const ctx = document.getElementById('barChart').getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(54, 162, 235, 0.8)');
    gradient.addColorStop(1, 'rgba(75, 192, 192, 0.2)');

    this.chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: months,
            datasets: [
                {
                    label: "Number of Companies Created",
                    data: counts,
                    backgroundColor: gradient, // Add gradient background
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1,
                    hoverBackgroundColor: 'rgba(75, 192, 192, 0.8)', // Highlight on hover
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Companies: ${context.raw}`;
                        }
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Darker tooltips
                    titleColor: '#fff',
                    bodyColor: '#fff',
                },
                legend: {
                    labels: {
                        font: {
                            size: 14,
                            weight: 'bold',
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutBounce', // Smooth bounce effect
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0, // Remove fractional points
                        font: {
                            size: 12
                        },
                        color: '#4B5563' // Slightly darker y-axis labels
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)', // Faint grid lines
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12
                        },
                        color: '#4B5563'
                    },
                    grid: {
                        display: false // Hide horizontal grid lines
                    }
                }
            }
        }
    });
}
    },
    mounted() {
        this.fetchCompanyData(); // Fetch and display the data when the component mounts
    }
};
</script>
<template>
    <div class="chart">
        <canvas id="barChart"></canvas> <!-- Canvas element to display the bar chart -->
    </div>
</template>
<style scoped>
.chart {
    width: 80%;
    max-width: 900px;
    height: 500px; /* Increased height for better visibility */
    margin: auto;
    background: #f9fafb; /* Light background for contrast */
    border-radius: 12px; /* Smooth rounded corners */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Subtle shadow for elevation */
    padding: 20px; /* Padding for better layout */
}
</style>
