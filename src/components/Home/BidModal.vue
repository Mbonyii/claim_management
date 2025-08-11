<template>
  <div class="modal fade" id="bidModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Place a Bid</h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="submitBid">
            <div class="mb-3">
              <label for="bidAmount" class="form-label"
                >Your Bid Amount (Rwf)</label
              >
              <input
                type="number"
                class="form-control"
                id="bidAmount"
                v-model="bidAmount"
                :min="minBidAmount"
                step="0.01"
                required
              />
              <div class="form-text">
                Minimum bid: Rwf {{ formatCurrency(minBidAmount) }}
              </div>
            </div>
            <div class="d-flex justify-content-end">
              <button
                type="button"
                class="btn btn-outline-secondary me-2"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" :disabled="bidding">
                <span v-if="bidding">
                  <span
                    class="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Processing...
                </span>
                <span v-else>Submit Bid</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import Swal from "sweetalert2";

export default {
  name: "BidModal",
  props: {
    minBidAmount: {
      type: Number,
      required: true,
    },
  },
  emits: ["submit-bid"],
  setup(props, { emit }) {
    const bidAmount = ref(props.minBidAmount);
    const bidding = ref(false);

    const formatCurrency = (value) => {
      const num = typeof value === "string" ? parseFloat(value) : value;
      return num.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    };

    const submitBid = async () => {
      try {
        bidding.value = true;
        emit("submit-bid", bidAmount.value);
      } catch (error) {
        console.error("Error placing bid:", error);
        Swal.fire({
          title: "Error",
          text: error.message || "Failed to place bid",
          icon: "error",
        });
      } finally {
        bidding.value = false;
      }
    };

    return {
      bidAmount,
      bidding,
      formatCurrency,
      submitBid,
    };
  },
};
</script>

<style scoped>
/* Modal styles can be inherited from Bootstrap */
</style>