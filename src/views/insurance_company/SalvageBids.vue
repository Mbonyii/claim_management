<template>
  <div class="page">
    <div
      class="d-flex justify-content-between align-items-center mb-4"
      style="margin-top: 20px"
    >
      <div>
        <h1 style="font-size: 22px; margin-top: 20px">
          Insurance Claim Bids for Item #{{ itemId }}
        </h1>
        <p style="margin-bottom: 20px">
          View and manage bids for this insurance claim item
        </p>
      </div>
      <button @click="goBack" class="btn btn-secondary">
        <i class="ri-arrow-left-line"></i> Back to Claims
      </button>
    </div>

    <div class="table_body">
      <!-- Search and Filter -->
      <div class="d-flex justify-content-between mb-4" id="wrap-func-module">
        <div class="d-flex wrapped-children" style="gap: 10px">
          <input
            v-model="searchTerm"
            type="text"
            class="form-control"
            style="min-width: 200px"
            placeholder="Search by amount, buyer..."
            :disabled="isFormDisabled"
          />
          <select
            v-model="searchStatus"
            class="form-control"
            style="min-width: 150px"
            :disabled="isFormDisabled"
          >
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="REJECTED">Rejected</option>
            <option value="WITHDRAWN">Withdrawn</option>
          </select>
        </div>

        <!-- Clear Search Button -->
        <button
          @click="clearSearch"
          class="btn btn-secondary ms-3 wrapped-children"
          v-if="searchTerm || searchStatus"
        >
          Clear Search
        </button>
      </div>

      <!-- Table -->
      <table class="table align-middle table-nowrap mt-10">
        <thead
          style="
            text-align: center;
            background-color: #e8e9e5;
            margin-top: 30px;
          "
        >
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Bid Amount</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
            <th scope="col">Notes</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="bid in currentBids"
            :key="bid.id"
            style="text-align: center"
          >
            <th scope="row">{{ bid.id }}</th>
            <td>Rwf {{ formatCurrency(bid.bidAmount) }}</td>
            <td>{{ formatDate(bid.bidDate) }}</td>
            <td>
              <span :class="`badge bg-${getStatusBadge(bid.status)}`">
                {{ bid.status }}
              </span>
            </td>
            <td>{{ bid.notes || "N/A" }}</td>
            <td>
              <div
                class="hstack gap-3 fs-15"
                style="text-align: center; margin: auto"
              >
                <a
                  v-if="bid.status === 'PENDING'"
                  href="javascript:void(0);"
                  @click="acceptBid(bid.id)"
                  class="link-success"
                  title="Accept Bid"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75eea931;
                    padding-top: 5px;
                  "
                  :disabled="isLoadingAccept"
                >
                  <i v-if="!isLoadingAccept" class="ri-check-line"></i>
                  <span
                    v-else
                    class="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                </a>

                <a
                  v-if="bid.status === 'PENDING'"
                  href="javascript:void(0);"
                  @click="showRejectModal(bid)"
                  class="link-danger"
                  title="Reject Bid"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #c06d7852;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-close-line"></i>
                </a>

                <!-- View Buyer Info Button -->
                <a
                  href="javascript:void(0);"
                  @click="viewBuyer(bid.Buyer)"
                  class="link-info"
                  title="View Buyer"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75e5ee31;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-user-line"></i>
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Mobile View -->
      <div class="documented_table">
        <div class="rowz" v-for="bid in currentBids" :key="bid.id">
          <h4>
            ID: <span>{{ bid.id }}</span>
          </h4>
          <h4>
            Bid Amount: <span>Rwf {{ formatCurrency(bid.bidAmount) }}</span>
          </h4>
          <h4>
            Date: <span>{{ formatDate(bid.bidDate) }}</span>
          </h4>
          <h4>
            Status:
            <span :class="`badge bg-${getStatusBadge(bid.status)}`">{{
              bid.status
            }}</span>
          </h4>
          <h4>
            Notes: <span>{{ bid.notes || "N/A" }}</span>
          </h4>
          <h4 style="display: flex">
            Actions:
            <div
              class="hstack gap-3 fs-15"
              style="text-align: center; margin: auto"
            >
              <a
                v-if="bid.status === 'PENDING'"
                href="javascript:void(0);"
                @click="acceptBid(bid.id)"
                class="link-success"
                title="Accept Bid"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #75eea931;
                  padding-top: 5px;
                "
                :disabled="isLoadingAccept"
              >
                <i v-if="!isLoadingAccept" class="ri-check-line"></i>
                <span
                  v-else
                  class="spinner-border spinner-border-sm"
                  role="status"
                  aria-hidden="true"
                ></span>
              </a>
              <a
                v-if="bid.status === 'PENDING'"
                href="javascript:void(0);"
                @click="showRejectModal(bid)"
                class="link-danger"
                title="Reject Bid"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #c06d7852;
                  padding-top: 5px;
                "
              >
                <i class="ri-close-line"></i>
              </a>
              <a
                href="javascript:void(0);"
                @click="viewBuyer(bid.Buyer)"
                class="link-info"
                title="View Buyer"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #75e5ee31;
                  padding-top: 5px;
                "
              >
                <i class="ri-user-line"></i>
              </a>
            </div>
          </h4>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <span
          >Showing {{ page * itemsPerPage + 1 }} -
          {{ Math.min((page + 1) * itemsPerPage, filteredBids.length) }}
          of {{ filteredBids.length }} results</span
        >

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

      <!-- Reject Bid Modal -->
      <div
        id="rejectModal"
        class="modal fade"
        tabindex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Reject Bid #{{ selectedBid?.id }}</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <label for="rejectReason" class="form-label"
                  >Reason for Rejection</label
                >
                <textarea
                  id="rejectReason"
                  class="form-control"
                  v-model="rejectReason"
                  placeholder="Enter reason for rejecting this bid"
                  rows="3"
                ></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button @click="rejectBid" type="button" class="btn btn-danger">
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Buyer Info Modal -->
      <div
        id="buyerModal"
        class="modal fade"
        tabindex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Buyer Information</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div v-if="selectedBuyer" class="buyer-info">
                <div class="mb-3">
                  <label class="form-label">Name:</label>
                  <p>{{ selectedBuyer.name }}</p>
                </div>
                <div class="mb-3">
                  <label class="form-label">Email:</label>
                  <p>{{ selectedBuyer.email }}</p>
                </div>
                <div class="mb-3">
                  <label class="form-label">Phone:</label>
                  <p>{{ selectedBuyer.phone || "N/A" }}</p>
                </div>
                <div class="mb-3">
                  <label class="form-label">Company:</label>
                  <p>{{ selectedBuyer.company || "N/A" }}</p>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { SalvageItemService } from "../../services/Salvage/SalvageItemService";
import { SalvageBidService } from "../../services/Salvage/SalvageBidService";
import Swal from "sweetalert2";

export default {
  name: "InsuranceClaimBids",
  data() {
    return {
      itemId: null,
      bids: [],
      searchTerm: "",
      searchStatus: "",
      page: 0,
      itemsPerPage: 10,
      pageButtons: [],
      isFormDisabled: false,
      selectedBid: null,
      rejectReason: "",
      selectedBuyer: null,
      isLoadingAccept: false,
    };
  },
  computed: {
    filteredBids() {
      const searchTerm = this.searchTerm.toLowerCase();
      return this.bids.filter((bid) => {
        // Search by amount or buyer name/email
        const matchesSearch =
          String(bid.bidAmount).includes(searchTerm) ||
          (bid.Buyer &&
            (bid.Buyer.name.toLowerCase().includes(searchTerm) ||
              bid.Buyer.email.toLowerCase().includes(searchTerm)));

        // Filter by status if selected
        const matchesStatus = this.searchStatus
          ? bid.status === this.searchStatus
          : true;

        return matchesSearch && matchesStatus;
      });
    },
    currentBids() {
      const startIndex = this.page * this.itemsPerPage;
      return this.filteredBids.slice(
        startIndex,
        startIndex + this.itemsPerPage
      );
    },
    maxPage() {
      return Math.ceil(this.filteredBids.length / this.itemsPerPage) - 1;
    },
  },
  methods: {
    formatCurrency(value) {
      if (value === null || value === undefined) return "0.00";

      const num =
        typeof value === "string"
          ? parseFloat(value.replace(/[^0-9.-]/g, ""))
          : Number(value);

      return isNaN(num) ? "0.00" : num.toFixed(2);
    },
    formatDate(dateString) {
      if (!dateString) return "N/A";
      const date = new Date(dateString);
      return date.toLocaleDateString() + " " + date.toLocaleTimeString();
    },
    getStatusBadge(status) {
      switch (status) {
        case "PENDING":
          return "warning";
        case "ACCEPTED":
          return "success";
        case "REJECTED":
          return "danger";
        case "WITHDRAWN":
          return "secondary";
        default:
          return "light";
      }
    },
    setPagination() {
      const totalPages = Math.ceil(
        this.filteredBids.length / this.itemsPerPage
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
      this.searchTerm = "";
      this.searchStatus = "";
      this.page = 0;
      this.setPagination();
    },
    goBack() {
      this.$router.push("/insurance_company/dashboard/salvage/all");
    },
    async fetchBids() {
      try {
        this.isFormDisabled = true;
        const response = await SalvageItemService.getItemBids(this.itemId);
        if (response && response.data && response.data.bids) {
          this.bids = response.data.bids || [];
        } else {
          this.bids = [];
        }
        this.setPagination();
      } catch (error) {
        console.error("Error fetching bids:", error);
        Swal.fire("Error", "Failed to fetch bids", "error");
        this.bids = [];
      } finally {
        this.isFormDisabled = false;
      }
    },
    async acceptBid(bidId) {
      try {
        const result = await Swal.fire({
          title: "Are you sure?",
          text: "This will accept the bid and mark the claim item as settled.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, accept bid!",
          cancelButtonText: "No, cancel!",
        });

        if (result.isConfirmed) {
          this.isLoadingAccept = true;
          await SalvageBidService.acceptBid(bidId);
          await Swal.fire("Success!", "Bid has been accepted", "success");
          await this.fetchBids();
        }
      } catch (error) {
        Swal.fire("Error", "Failed to accept bid", "error");
      } finally {
        this.isLoadingAccept = false;
      }
    },
    showRejectModal(bid) {
      this.selectedBid = bid;
      this.rejectReason = "";
      const modal = new bootstrap.Modal(
        document.getElementById("rejectModal"),
        {
          backdrop: "static",
        }
      );
      modal.show();
    },
    async rejectBid() {
      try {
        if (!this.selectedBid) return;

        await SalvageBidService.rejectBid(
          this.selectedBid.id,
          this.rejectReason
        );
        Swal.fire("Success!", "Bid has been rejected", "success");

        const modalElement = document.getElementById("rejectModal");
        const modal = bootstrap.Modal.getInstance(modalElement);
        modal.hide();

        this.fetchBids();
      } catch (error) {
        Swal.fire("Error", "Failed to reject bid", "error");
      }
    },
    viewBuyer(buyer) {
      this.selectedBuyer = buyer;
      const modal = new bootstrap.Modal(document.getElementById("buyerModal"), {
        backdrop: "static",
      });
      modal.show();
    },
  },
  mounted() {
    this.itemId = this.$route.params.id;
    if (this.itemId) {
      this.fetchBids();
    } else {
      Swal.fire("Error", "No claim item ID provided", "error");
      this.goBack();
    }
  },
};
</script>

<style scoped>
/* Keep all existing styles the same */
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
  padding: 30px;
  padding-top: 50px;
  border-radius: 10px;
  background-color: #ffffff;
}

.documented_table {
  display: none;
}

.badge {
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.bg-primary {
  background-color: #6259ca;
}
.bg-success {
  background-color: #28a745;
}
.bg-warning {
  background-color: #ffc107;
  color: #212529;
}
.bg-danger {
  background-color: #dc3545;
}
.bg-info {
  background-color: #17a2b8;
}
.bg-secondary {
  background-color: #6c757d;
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

.buyer-info p {
  margin-bottom: 0;
  padding: 8px;
  background-color: #f8f9fa;
  border-radius: 4px;
}
</style>
