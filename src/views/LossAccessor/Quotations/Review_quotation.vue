<template>
  <div class="page">
    <!-- Title and Subtitle -->
    <div class="mb-4" style="margin-top: 20px">
      <h1 style="font-size: 22px; margin-top: 20px">Quotation Management</h1>
      <p style="margin-bottom: 20px">Manage quotation details</p>
    </div>

    <div class="table_body">
      <!-- Search and Add Quotation Button -->
      <div class="d-flex justify-content-between mb-4" style="">
        <div class="d-flex">
          <input
            v-model="searchName"
            type="text"
            class="form-control me-3"
            placeholder="Search by customer..."
            :disabled="isFormDisabled"
          />
          <input
            v-model="searchDate"
            type="date"
            class="form-control"
            placeholder="Search by date"
            :disabled="isFormDisabled"
          />
        </div>

        <!-- Clear Search Button -->
        <button
          @click="clearSearch"
          class="btn btn-secondary ms-3"
          v-if="searchName || searchDate"
        >
          Clear Search
        </button>
      </div>

      <!-- Table -->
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
            <th scope="col">Claim number</th>
            <th scope="col">Car Plate Nmber</th>

            <th scope="col">Client Name</th>
            <th scope="col">Quotation Amount</th>

            <th scope="col">Due Date</th>
            <th scope="col">DeadLine Date</th>

            <th scope="col">Status</th>
            <th scope="col" colspan="3">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="quotation in currentQuotations"
            :key="quotation.id"
            style="text-align: center"
          >
            <th scope="row">{{ quotation.id }}</th>
            <td>{{ quotation.claimNumber }}</td>
            <td>{{ quotation.vehiclePlate }}</td>
            <td>{{ quotation.customerName }}</td>
            <td>{{ quotation.quotationValue || currency }} Rwf</td>

            <td>
              {{
                new Date(quotation.createdAt)
                  .toLocaleDateString("en-GB")
                  .replace(/\//g, "-")
              }}
            </td>
            <td>
              {{
                new Date(quotation.deadlineDate)
                  .toLocaleDateString("en-GB")
                  .replace(/\//g, "-")
              }}
            </td>
            <td>{{ quotation.complite_status }}</td>

            <td>
              <router-link
                :to="{
                  name: 'review-Accessor-quotation_detail',
                  params: { id: hashId(quotation.id) },
                }"
                class="view-more-button"
                title="View More"
              >
                <i class="ri-eye-line"></i>
              </router-link>
            </td>
            <td>
              <router-link
                v-if="
                  quotation.complite_status === 'SUBMITTED' ||
                  quotation.complite_status === 'COMPLETED'
                "
                :to="{
                  name: 'review-Accessor-report',
                  params: { id: hashId(quotation.id) },
                }"
                class="view-report-button"
                title="View More"
              >
                <i class="ri-file-text-line"></i>
              </router-link>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <div>
          <span
            >Showing {{ page * itemsPerPage + 1 }} -
            {{
              Math.min((page + 1) * itemsPerPage, filteredQuotations.length)
            }}
            of {{ filteredQuotations.length }} results</span
          >
        </div>
        <div id="pagination-container">
          <button
            @click="changePage(page - 1)"
            :disabled="page === 0 || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Previous
          </button>
          <button
            style="width: 30px"
            v-for="(buttonPage, index) in pageButtons"
            :key="index"
            :class="['btn btn-sm', { 'btn-primary': page === index }]"
            @click="changePage(index)"
            :disabled="isFormDisabled"
          >
            {{ index + 1 }}
          </button>
          <button
            @click="changePage(page + 1)"
            :disabled="page === maxPage || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Next
          </button>
        </div>
      </div>
    </div>

    <!-- new documented table -->

    <div class="documented_table" style="margin-top: 20px">
      <div
        class="rowz"
        v-for="quotation in currentQuotations"
        :key="quotation.id"
      >
        <h4>
          Id : <span>{{ quotation.id }}</span>
        </h4>
        <h4>
          Company Name : <span>{{ quotation.claimNumber }}</span>
        </h4>
        <h4>
          Email : <span>{{ quotation.vehiclePlate }}</span>
        </h4>
        <h4>
          Phone Number : <span>{{ quotation.customerName }}</span>
        </h4>
        <h4>
          Quotation Amount:
          <span> {{ quotation.quotationValue || currency }} </span> Rwf
        </h4>
        <h4>
          Due Date :
          <span>
            {{
              new Date(quotation.createdAt)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")
            }}
          </span>
        </h4>
        <h4>
          DeadLine Date :
          <span>
            {{
              new Date(quotation.deadlineDate)
                .toLocaleDateString("en-GB")
                .replace(/\//g, "-")
            }}
          </span>
        </h4>
        <h4>
          Status : <span> {{ quotation.complite_status }} </span>
        </h4>

        <h4 style="display: flex">
          <div
            class="hstack gap-3 fs-15"
            style="text-align: center; margin: auto"
          >
            <!-- View More Button -->
            <router-link
              :to="{
                name: 'review-Accessor-quotation_detail',
                params: { id: hashId(quotation.id) },
              }"
              class="link-primary"
              title="View More"
              style="
                height: 30px;
                width: 30px;
                border-radius: 5px;
                background-color: #75a9ee31;
                padding-top: 5px;
              "
            >
              <i class="ri-eye-line"></i>
            </router-link>

            <router-link
                v-if="
                  quotation.complite_status === 'SUBMITTED' ||
                  quotation.complite_status === 'COMPLETED'
                "
                :to="{
                  name: 'review-Accessor-report',
                  params: { id: hashId(quotation.id) },
                }"
                class="view-report-button"
                title="View More"
              >
                <i class="ri-file-text-line"></i>
              </router-link>
          </div>
        </h4>
        <!-- Pagination -->
      </div>
      <div class="d-flex justify-content-between align-items-center mt-4">
        <div>
          <span
            >Showing {{ page * itemsPerPage + 1 }} -
            {{
              Math.min((page + 1) * itemsPerPage, filteredQuotations.length)
            }}
            of {{ filteredQuotations.length }} results</span
          >
        </div>
        <div id="pagination-container">
          <button
            @click="changePage(page - 1)"
            :disabled="page === 0 || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Previous
          </button>
          <button
            style="width: 30px"
            v-for="(buttonPage, index) in pageButtons"
            :key="index"
            :class="['btn btn-sm', { 'btn-primary': page === index }]"
            @click="changePage(index)"
            :disabled="isFormDisabled"
          >
            {{ index + 1 }}
          </button>
          <button
            @click="changePage(page + 1)"
            :disabled="page === maxPage || isFormDisabled"
            class="btn btn-sm btn-secondary"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Pagination -->
</template>

<script>
import { QuotationService } from "../../../services/LossAccessor/quotation"; // Import your quotation service
import Swal from "sweetalert2"; // SweetAlert for notifications

export default {
  data() {
    return {
      quotations: [],
      isFormDisabled: false,
      searchName: "",
      searchDate: "",
      page: 0,
      itemsPerPage: 5,
      pageButtons: [],
    };
  },
  computed: {
    filteredQuotations() {
      const searchTerm = this.searchName.trim().toLowerCase();
      const searchDate = this.searchDate;

      return this.quotations.filter((q) => {
        // Ensure the fields exist and are strings before calling toLowerCase()
        const claimNumber = q.claimNumber
          ? q.claimNumber.toString().toLowerCase()
          : "";
        const customerName = q.customerName
          ? q.customerName.toString().toLowerCase()
          : "";
        const vehiclePlate = q.vehiclePlate
          ? q.vehiclePlate.toString().toLowerCase()
          : "";
        const quotationValue = q.quotationValue
          ? q.quotationValue.toString().toLowerCase()
          : "";

        const matchesName =
          claimNumber.includes(searchTerm) ||
          customerName.includes(searchTerm) ||
          vehiclePlate.includes(searchTerm) ||
          quotationValue.includes(searchTerm);

        const matchesDate = searchDate
          ? new Date(q.createdAt).toISOString().split("T")[0] === searchDate
          : true;

        return matchesName && matchesDate;
      });
    },
    currentQuotations() {
      const startIndex = this.page * this.itemsPerPage;
      return this.filteredQuotations.slice(
        startIndex,
        startIndex + this.itemsPerPage
      );
    },
    maxPage() {
      return Math.ceil(this.filteredQuotations.length / this.itemsPerPage) - 1;
    },
  },
  methods: {
    hashId(id) {
      return btoa(id); // Encodes the ID to a Base64 string
    },
    async fetchQuotations(status = null) {
      try {
        const response = await QuotationService.fetchQuotations();
        let quotations = Array.isArray(response.data) ? response.data : [];
        console.log("Quotations before filtering:", quotations); // Debugging log

        // Filter by status only if the status parameter is provided
        if (status === "completed") {
          quotations = quotations.filter(
            (quotation) => quotation.complite_status === "COMPLETED"
          );
        } else if (status === "submitted") {
          quotations = quotations.filter(
            (quotation) => quotation.complite_status === "SUBMITTED"
          );
        } else if (status === "pending") {
          quotations = quotations.filter(
            (quotation) => quotation.complite_status === "PENDING"
          );
        }

        console.log("Quotations after filtering:", quotations); // Debugging log

        // Sort by id in descending order
        this.quotations = quotations.sort((a, b) => b.id - a.id);

        this.setPagination();
      } catch (error) {
        console.error("Error fetching quotations:", error);
      }
    },
    setPagination() {
      const totalPages = Math.ceil(
        this.filteredQuotations.length / this.itemsPerPage
      );
      this.pageButtons = Array.from(
        { length: totalPages },
        (_, index) => index
      );
    },
    changePage(page) {
      if (page >= 0 && page <= this.maxPage) {
        this.page = page;
      }
    },
    clearSearch() {
      this.searchName = "";
      this.searchDate = "";
    },
  },
  mounted() {
    const status = this.$route.query.status; // Get the status from the URL
    console.log("Status from URL (mounted):", status); // Debugging log
    this.fetchQuotations(status); // Pass the status directly
  },
  watch: {
    "$route.query.status": function (newStatus) {
      console.log("Status from URL (watch):", newStatus); // Debugging log
      this.fetchQuotations(newStatus); // Pass the new status directly
    },
  },
};
</script>

<style scoped>
.page {
  padding: 20px;
  width: 100%;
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
#modal {
  margin-right: 120px;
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
  #modal {
    margin: auto;
  }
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

.view-more-button {
  gap: 10px;
  padding: 8px 10px;
  background-color: #f77428ab; /* Orange background */
  color: white;
  width: 30px;
  /* margin-right:-100px; */
  border-radius: 8px;
  text-decoration: none; /* Remove default link styles */
  font-size: 13px;
  font-weight: 500;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.view-more-button:hover {
  background-color: #ff8c00; /* Darker orange on hover */
  transform: scale(1.05); /* Slight scaling effect on hover */
}

.view-more-button i {
  font-size: 14px; /* Icon size */
}

.view-more-button span {
  font-size: 12px; /* Text size */
}

.view-report-button {
  gap: 10px;
  padding: 8px 10px;
  background-color: #403994; /* Orange background */
  color: white;
  width: 30px;
  /* margin-right:-100px; */
  border-radius: 8px;
  text-decoration: none; /* Remove default link styles */
  font-size: 13px;
  font-weight: 500;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.view-report-button:hover {
  background-color: #665cd4; /* Darker orange on hover */
  transform: scale(1.05); /* Slight scaling effect on hover */
}

.view-report-button i {
  font-size: 14px; /* Icon size */
}

.view-report-button span {
  font-size: 12px; /* Text size */
}
</style>
