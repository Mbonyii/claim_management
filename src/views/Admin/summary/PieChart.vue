<template>
    <div class="chart" >
        <canvas id="pieChart" ></canvas> <!--canvas element to display the pie chart -->
    </div>
    <!--  -->
</template>

<script>
import Chart from 'chart.js/auto'; // import the chart.js library
export default {
    methods:{
        async PiechartDisplay(){ // method to display the pie chart
            try {
                const months = [ // labels which were used in the chart
                    "bidding",
                    "insurance",
                    "loss accessor",
                    "quotation"
                ]
                const counts=[ 6,5,2,5] // data which was used in the chart
                new Chart(
                    document.getElementById('pieChart'),
                    {
                        type:"pie", // type of the chart
                        data:{ // data which was used in the chart
                            labels:months,
                            datasets:[
                                {
                                    label:"the number of modules created",
                                    data:counts,
                                }
                            ]
                        }
                    }
                )
            } catch (error) {
                console.log(error.message)
            }
        }
    },
    mounted(){
        this.PiechartDisplay() // call the method to display the pie chart
    }
}
</script>

<style>
.chart{
    width:350px;
    /* height: 450px; */
}
</style>