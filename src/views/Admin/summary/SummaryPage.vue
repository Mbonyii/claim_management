<template>
  <div class="page">
    <div class="mb-4" style="margin-top:20px">
      <h1 style="font-size:22px;margin-top:20px">dashboard</h1>
      <p style="margin-bottom:20px">view dashboard details</p>
    </div>
    <div class="card-cont" >
      <!-- the summary card for companies -->
      <Summarycard
        :title="company.title"
        :value="company.value"
        :description="company.des"
        :percentage="company.percent"
        class="card"
      />
      <!-- the summary card for modules -->
   
    </div>
    <div class="chart-cont" >
      <Chart /> <!-- the bar chart component of number of companies created  -->
      <PieChart /> <!-- the pie chart component of modules -->
    </div>

    <div class="table_body">
      <h1 style="padding: 20px ;" >latest companies</h1>

      <!-- the starting of latest companies created table  -->
      <table class="table align-middle table-nowrap mt-10" id="c">
        <thead
          style="
            text-align: center;
            background-color: #e8e9e5;
            margin-top: 30px;
          "
        >
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Company Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone Number</th>
            <th scope="col">Number of social media</th>
            <th scope="col">Number of branches</th>
            <th scope="col">Joining Date</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="company in latestCompanies"
            :key="company.id"
            style="text-align: center"
          >
            <th scope="row">{{ company.id }}</th>
            <td>{{ company.companyName }}</td>
            <td>{{ company.email }}</td>
            <td>{{ company.phoneNumber }}</td>

            <td>
              {{
                company.socialMedia && company.socialMedia.length > 0
                  ? company.socialMedia.length + " Social Media Used"
                  : "No Social Media Used"
              }}
            </td>

            <td>
              {{
                company.branches && company.branches.length > 0
                  ? company.branches.length + " Branches Used"
                  : "No Branches Used"
              }}
            </td>

            <td>
              {{
                new Date(company.createdAt)
                  .toLocaleDateString("en-GB")
                  .replace(/\//g, "-")
              }}
            </td>

            
          </tr>
        </tbody>
      </table>
      <!-- the end of latest companies table -->

      <!-- the responsive table of latest companies -->
      <div class="documented_table">
        <div class="rowz" v-for="company in latestCompanies" :key="company.id">
          <h4>
            Id : <span>{{ company.id }}</span>
          </h4>
          <h4>
            Company Name : <span>{{ company.companyName }}</span>
          </h4>
          <h4>
            Email : <span>{{ company.email }}</span>
          </h4>
          <h4>
            Phone Number : <span>{{ company.phoneNumber }}</span>
          </h4>
          <h4>
            Number of social media :
            <span>{{
              company.socialMedia && company.socialMedia.length > 0
                ? company.socialMedia.length + " Social Media Used"
                : "No Social Media Used"
            }}</span>
          </h4>
          <h4>
            Number of branches :
            <span>{{
              company.branches && company.branches.length > 0
                ? company.branches.length + " Branches Used"
                : "No Branches Used"
            }}</span>
          </h4>
          <h4>
            Joining Date :
            <span>{{
              new Date(company.createdAt)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")
            }}</span>
          </h4>
        </div>
      </div>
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
        des: "the number of companies  created",
        percent: "23.5%",
      },
      modules: {
        title: "modules",
        value: "4",
        des: "the number of module created",
        percent: "50.5%",
      },
      latestCompanies: [
        {
          id:2,
          companyName:"britam",
          email:"britam@gmail.com",
          phoneNumber:"07838455555",
          branches:[
            "nyabugogo",
            "nyamirambo"
          ],
          socialMedia:[
            "nyabugogo",
            "nyamirambo"
          ],
          createdAt: "25/12/2024"
        },
        {
          id:3,
          companyName:"soras",
          email:"soras@gmail.com",
          phoneNumber:"07838455555",
          branches:[
            "nyabugogo",
          ],
          socialMedia:[
            "nyabugogo",
            "nyamirambo"
          ],
          createdAt: "27/12/2024"
        },
        {
          id:2,
          companyName:"mua insurrance",
          email:"mua@gmail.com",
          phoneNumber:"07838455555",
          branches:[
            "nyabugogo",
            "nyamirambo"
          ],
          socialMedia:[
            "nyabugogo"
          ],
          createdAt: "29/12/2024"
        },
      ]
    };
  },
  components: {
    Summarycard,
    Chart,
    PieChart
  },
};
</script>

<style scoped>
.page {
  padding: 20px;
  width: 100%;
  text-transform: capitalize;
}

#pagination-container button {
  margin-right: 10px;
}

.pagination .btn-primary {
  background-color: #6259ca;
  border-color: #007bff;
}

.table tbody tr:nth-child(odd) {
  background-color: #f3f6f6;
}

.table_body {
  /* border:2px solid red; */
  padding: 30px;
  padding-top: 50px;
  border-radius: 10px;
  background-color: #ffffff;
  text-transform: capitalize;
}

/* Add custom styles here */
.avatar-wrapper {
  position: relative;
  display: inline-block;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #ddd;
  margin-bottom: 10px;
}
.avatar-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.documented_table {
  display: none;
}

@media (max-width: 1561px) {
  .table_body {
    width: 100%;
  }
}

@media (max-width: 1361px) {
  table {
    display: none;
  }
  .documented_table {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    flex-direction: column;
    gap: 10px;
  }

  .rowz {
    padding: 10px;
    border: 1px solid #e2e2e2;
    border-radius: 10px;
    width: 75%;
    font-size: clamp(10px, 17px, 2rem);
    background-color: rgb(255, 255, 255);
    text-align: left;
  }
  .rowz h4 {
    width: 100%;

    font-size: clamp(14px, 17px, 23px);
  }

  .rowz h4 span {
    font-size: clamp(13px, 16px, 18px);
    color: rgb(126, 126, 126);
  }
}

@media (max-width: 1027px) {
  .rowz {
    width: 100%;
  }
  .documented_table {
    align-items: flex-start;
    width: 100%;
  }
  .wrapped-children {
    flex: 1 1 300px;
  }
  #wrap-func-module {
    gap: 10px;
  }
}

#wrap-func-module {
  display: flex;

  flex-wrap: wrap;
}


.chart-cont{
  display: flex;
  align-items: start;
  gap: 80px;
  padding: 30px;
  flex-wrap: wrap;
  justify-content: space-between;
  background: white;
  box-shadow: 0px 0px 10px  #e2e2e2;
  margin-bottom: 30px;
  border-radius: 10px;
}
</style>