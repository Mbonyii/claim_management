<template>
  <div class="page">
    <!-- Title and Subtitle -->
    <div class="mb-4" style="margin-top: 20px">
      <h1 style="font-size: 22px; margin-top: 20px">
        Salvage Items Management
      </h1>
      <p style="margin-bottom: 20px">Manage salvage parts inventory</p>
    </div>

    <div class="table_body">
      <!-- Search and Add Button -->
      <div class="d-flex justify-content-between mb-4" id="wrap-func-module">
        <div class="d-flex wrapped-children" style="gap: 10px">
          <input
            v-model="searchTerm"
            type="text"
            class="form-control"
            style="min-width: 200px"
            placeholder="Search by name, part number..."
            :disabled="isFormDisabled"
          />
          <select
            v-model="searchCondition"
            class="form-control"
            style="min-width: 150px"
            :disabled="isFormDisabled"
          >
            <option value="">All Conditions</option>
            <option value="NEW">New</option>
            <option value="USED_GOOD">Used - Good</option>
            <option value="USED_DAMAGED">Used - Damaged</option>
            <option value="REFURBISHED">Refurbished</option>
            <option value="CORE">Core</option>
          </select>
          <select
            v-model="searchPartType"
            class="form-control"
            style="min-width: 150px"
            :disabled="isFormDisabled"
          >
            <option value="">All Part Types</option>
            <option value="Engine">Engine</option>
            <option value="Transmission">Transmission</option>
            <option value="Bumper">Bumper</option>
            <option value="Door">Door</option>
            <option value="Other">Other</option>
          </select>
          <select
            v-model="searchStatus"
            class="form-control"
            style="min-width: 150px"
            :disabled="isFormDisabled"
          >
            <option value="">All Statuses</option>
            <option value="AVAILABLE">Available</option>
            <option value="OPEN_TO_BID">Open to Bid</option>
            <option value="SOLD">Sold</option>
          </select>
        </div>

        <!-- Clear Search Button -->
        <button
          @click="clearSearch"
          class="btn btn-secondary ms-3 wrapped-children"
          v-if="searchTerm || searchCondition || searchPartType || searchStatus"
        >
          Clear Search
        </button>

        <!-- Add New Salvage Button -->
        <button
          @click="showModal('add')"
          class="btn btn-primary wrapped-children"
          :disabled="isFormDisabled"
        >
          <i class="ri-add-line"></i> Add New Salvage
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
            <th scope="col">Image</th>
            <th scope="col">Name</th>
            <th scope="col">Part Type</th>
            <th scope="col">Part Number</th>
            <th scope="col">Condition</th>
            <th scope="col">Value</th>
            <th scope="col">Status</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in currentSalvageItems"
            :key="item.id"
            style="text-align: center"
          >
            <th scope="row">{{ item.id }}</th>
            <td>
              <img
                :src="getImageUrl(item.images)"
                alt="Salvage Item"
                style="
                  width: 60px;
                  height: 60px;
                  object-fit: cover;
                  border-radius: 5px;
                "
              />
            </td>
            <td>{{ item.name }}</td>
            <td>{{ item.partType }}</td>
            <td>{{ item.partNumber || "N/A" }}</td>
            <td>
              <span :class="`badge bg-${getConditionBadge(item.condition)}`">
                {{ item.condition }}
              </span>
            </td>
            <td>Rwf {{ formatCurrency(item.estimatedValue) }}</td>
            <td>
              <span v-if="item.isSold" class="badge bg-danger">Sold</span>
              <span v-else-if="item.isOpenToBid" class="badge bg-warning"
                >Open to Bid</span
              >
              <span v-else class="badge bg-success">Available</span>
            </td>
            <td style="display: flex">
              <div
                class="hstack gap-3 fs-15"
                style="text-align: center; margin: auto"
              >
                <template v-if="!item.isSold">
                  <a
                    href="javascript:void(0);"
                    @click="showModal('update', item)"
                    class="link-primary"
                    title="Update Item"
                    style="
                      height: 30px;
                      width: 30px;
                      border-radius: 5px;
                      background-color: #75a9ee31;
                      padding-top: 5px;
                    "
                  >
                    <i class="ri-pencil-line"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    @click="confirmDelete(item.id)"
                    class="link-danger"
                    title="Delete Item"
                    style="
                      height: 30px;
                      width: 30px;
                      border-radius: 5px;
                      background-color: #c06d7852;
                      padding-top: 5px;
                    "
                  >
                    <i class="ri-delete-bin-5-line"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    @click="toggleBidStatus(item)"
                    class="link-info"
                    title="Toggle Bid Status"
                    style="
                      height: 30px;
                      width: 30px;
                      border-radius: 5px;
                      background-color: #75e5ee31;
                      padding-top: 5px;
                    "
                  >
                    <i class="ri-auction-line"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    @click="markAsSold(item)"
                    class="link-success"
                    title="Mark as Sold"
                    style="
                      height: 30px;
                      width: 30px;
                      border-radius: 5px;
                      background-color: #75eea931;
                      padding-top: 5px;
                    "
                  >
                    <i class="ri-money-dollar-circle-line"></i>
                  </a>
                </template>

                <a
                  href="javascript:void(0);"
                  @click="viewBids(item)"
                  class="link-dark"
                  title="View Bids"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #e2e3e531;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-list-check"></i>
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Mobile View -->
      <div class="documented_table">
        <div class="rowz" v-for="item in currentSalvageItems" :key="item.id">
          <h4>
            ID: <span>{{ item.id }}</span>
          </h4>
          <h4>
            Image:
            <span>
              <img
                :src="getImageUrl(item.images)"
                alt="Salvage Item"
                style="
                  width: 60px;
                  height: 60px;
                  object-fit: cover;
                  border-radius: 5px;
                "
                @error="handleImageError"
              />
            </span>
          </h4>
          <h4>
            Name: <span>{{ item.name }}</span>
          </h4>
          <h4>
            Part Type: <span>{{ item.partType }}</span>
          </h4>
          <h4>
            Part Number: <span>{{ item.partNumber || "N/A" }}</span>
          </h4>
          <h4>
            Condition:
            <span :class="`badge bg-${getConditionBadge(item.condition)}`">{{
              item.condition
            }}</span>
          </h4>
          <h4>
            Value: <span>Rwf {{ item.estimatedValue.toFixed(2) }}</span>
          </h4>
          <h4>
            Status:
            <span>
              <span v-if="item.isSold" class="badge bg-danger">Sold</span>
              <span v-else-if="item.isOpenToBid" class="badge bg-warning"
                >Open to Bid</span
              >
              <span v-else class="badge bg-success">Available</span>
            </span>
          </h4>
          <h4 style="display: flex">
            Action:
            <div
              class="hstack gap-3 fs-15"
              style="text-align: center; margin: auto"
            >
              <template v-if="!item.isSold">
                <a
                  href="javascript:void(0);"
                  @click="showModal('update', item)"
                  class="link-primary"
                  title="Update Item"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75a9ee31;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-pencil-line"></i>
                </a>
                <a
                  href="javascript:void(0);"
                  @click="confirmDelete(item.id)"
                  class="link-danger"
                  title="Delete Item"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #c06d7852;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-delete-bin-5-line"></i>
                </a>
                <a
                  href="javascript:void(0);"
                  @click="toggleBidStatus(item)"
                  class="link-info"
                  title="Toggle Bid Status"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75e5ee31;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-auction-line"></i>
                </a>
                <a
                  href="javascript:void(0);"
                  @click="markAsSold(item)"
                  class="link-success"
                  title="Mark as Sold"
                  style="
                    height: 30px;
                    width: 30px;
                    border-radius: 5px;
                    background-color: #75eea931;
                    padding-top: 5px;
                  "
                >
                  <i class="ri-money-dollar-circle-line"></i>
                </a>
              </template>

              <a
                href="javascript:void(0);"
                @click="viewBids(item)"
                class="link-dark"
                title="View Bids"
                style="
                  height: 30px;
                  width: 30px;
                  border-radius: 5px;
                  background-color: #e2e3e531;
                  padding-top: 5px;
                "
              >
                <i class="ri-list-check"></i>
              </a>
            </div>
          </h4>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-4">
        <span
          >Showing {{ page * itemsPerPage + 1 }} -
          {{ Math.min((page + 1) * itemsPerPage, filteredSalvageItems.length) }}
          of {{ filteredSalvageItems.length }} results</span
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

      <!-- Salvage Item Modal -->
      <div
        id="salvageModal"
        class="modal fade"
        tabindex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">
                {{ isUpdating ? "Update Salvage Item" : "Add Salvage Item" }}
              </h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <form
                @submit.prevent="handleSubmit"
                enctype="multipart/form-data"
              >
                <!-- Images Section -->
                <div class="mb-3">
                  <label class="form-label">Images (Max 5)</label>
                  <div class="d-flex flex-wrap gap-2 mb-3">
                    <div
                      v-for="(image, index) in previewImages"
                      :key="index"
                      class="image-preview-wrapper"
                    >
                      <img
                        :src="image.url || image"
                        class="image-preview"
                        @click="removeImage(index)"
                      />
                    </div>
                    <div
                      v-if="previewImages.length < 5"
                      class="image-upload-btn"
                      @click="triggerImageInput"
                    >
                      <i class="ri-add-line"></i>
                    </div>
                  </div>
                  <input
                    type="file"
                    ref="imageInput"
                    multiple
                    accept="image/*"
                    style="display: none"
                    @change="handleImageChange"
                    name="images"
                  />
                </div>

                <!-- Item Details -->
                <div class="row">
                  <div class="col-md-6">
                    <!-- Name -->
                    <div class="mb-3">
                      <label for="name" class="form-label"
                        >Name <span class="text-danger">*</span></label
                      >
                      <input
                        type="text"
                        id="name"
                        class="form-control"
                        v-model="formData.name"
                        placeholder="Enter item name"
                        :disabled="isFormDisabled"
                        required
                      />
                    </div>

                    <!-- Part Type -->
                    <div class="mb-3">
                      <label for="partType" class="form-label"
                        >Part Type <span class="text-danger">*</span></label
                      >
                      <select
                        id="partType"
                        class="form-control"
                        v-model="formData.partType"
                        :disabled="isFormDisabled"
                        required
                      >
                        <option value="">Select Part Type</option>
                        <option value="Engine">Engine</option>
                        <option value="Transmission">Transmission</option>
                        <option value="Bumper">Bumper</option>
                        <option value="Door">Door</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <!-- Condition -->
                    <div class="mb-3">
                      <label for="condition" class="form-label"
                        >Condition <span class="text-danger">*</span></label
                      >
                      <select
                        id="condition"
                        class="form-control"
                        v-model="formData.condition"
                        :disabled="isFormDisabled"
                        required
                      >
                        <option value="NEW">New</option>
                        <option value="USED_GOOD">Used - Good</option>
                        <option value="USED_DAMAGED">Used - Damaged</option>
                        <option value="REFURBISHED">Refurbished</option>
                        <option value="CORE">Core</option>
                      </select>
                    </div>
                  </div>

                  <div class="col-md-6">
                    <!-- Part Number -->
                    <div class="mb-3">
                      <label for="partNumber" class="form-label"
                        >Part Number (Optional)</label
                      >
                      <input
                        type="text"
                        id="partNumber"
                        class="form-control"
                        v-model="formData.partNumber"
                        placeholder="Enter part number"
                        :disabled="isFormDisabled"
                      />
                    </div>

                    <!-- Estimated Value -->
                    <div class="mb-3">
                      <label for="estimatedValue" class="form-label"
                        >Estimated Value
                        <span class="text-danger">*</span></label
                      >
                      <div class="input-group">
                        <span class="input-group-text">$</span>
                        <input
                          type="number"
                          id="estimatedValue"
                          class="form-control"
                          v-model.number="formData.estimatedValue"
                          placeholder="Enter estimated value"
                          :disabled="isFormDisabled"
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                    </div>

                    <!-- Quantity -->
                    <div class="mb-3">
                      <label for="quantity" class="form-label"
                        >Quantity <span class="text-danger">*</span></label
                      >
                      <input
                        type="number"
                        id="quantity"
                        class="form-control"
                        v-model.number="formData.quantity"
                        placeholder="Enter quantity"
                        :disabled="isFormDisabled"
                        min="1"
                        required
                      />
                    </div>
                  </div>
                </div>

                <!-- Bid Status Section -->
                <div class="mb-3">
                  <div class="form-check form-switch">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      id="isOpenToBid"
                      v-model="formData.isOpenToBid"
                      :disabled="formData.isSold || isFormDisabled"
                    />
                    <label class="form-check-label" for="isOpenToBid">
                      Open to Bidding
                    </label>
                  </div>

                  <!-- Conditional fields for bidding -->
                  <div
                    v-if="formData.isOpenToBid"
                    class="mt-3 p-3 border rounded bg-light"
                  >
                    <!-- Reserve Price -->
                    <div class="mb-3">
                      <label for="reservePrice" class="form-label"
                        >Reserve Price <span class="text-danger">*</span></label
                      >
                      <div class="input-group">
                        <span class="input-group-text">$</span>
                        <input
                          type="number"
                          id="reservePrice"
                          class="form-control"
                          v-model.number="formData.reservePrice"
                          placeholder="Enter reserve price"
                          :disabled="isFormDisabled"
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                      <small class="text-muted"
                        >Minimum acceptable price for this item</small
                      >
                    </div>

                    <!-- Unit Price (if different from estimated value) -->
                    <div class="mb-3">
                      <label for="unitPrice" class="form-label"
                        >Unit Price (Optional)</label
                      >
                      <div class="input-group">
                        <span class="input-group-text">$</span>
                        <input
                          type="number"
                          id="unitPrice"
                          class="form-control"
                          v-model.number="formData.unitPrice"
                          placeholder="Enter price per unit"
                          :disabled="isFormDisabled"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <small class="text-muted"
                        >Price per unit if different from estimated value</small
                      >
                    </div>
                  </div>
                </div>

                <!-- Notes -->
                <div class="mb-3">
                  <label for="notes" class="form-label">Notes (Optional)</label>
                  <textarea
                    id="notes"
                    class="form-control"
                    v-model="formData.notes"
                    placeholder="Enter any additional notes"
                    :disabled="isFormDisabled"
                    rows="3"
                  ></textarea>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                @click="handleSubmit"
                type="button"
                class="btn btn-primary"
                :disabled="isFormDisabled"
              >
                {{ isUpdating ? "Update Item" : "Add Item" }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mark as Sold Modal -->
      <div
        id="soldModal"
        class="modal fade"
        tabindex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Mark Item as Sold</h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <label for="salePrice" class="form-label"
                  >Sale Price <span class="text-danger">*</span></label
                >
                <div class="input-group">
                  <span class="input-group-text">$</span>
                  <input
                    type="number"
                    id="salePrice"
                    class="form-control"
                    v-model.number="saleData.salePrice"
                    placeholder="Enter sale price"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>
              <div class="mb-3">
                <label for="buyerId" class="form-label"
                  >Buyer ID (Optional)</label
                >
                <input
                  type="text"
                  id="buyerId"
                  class="form-control"
                  v-model="saleData.buyerId"
                  placeholder="Enter buyer ID"
                />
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
              <button
                @click="confirmMarkAsSold"
                type="button"
                class="btn btn-primary"
                :disabled="!saleData.salePrice"
              >
                Confirm Sale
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
import Swal from "sweetalert2";

export default {
  data() {
    return {
      defaultImage: require("../../assets/images/products/img-5.png"),
      salvageItems: [],
      formData: {
        name: "",
        partType: "",
        partNumber: "",
        condition: "USED_GOOD",
        estimatedValue: 0,
        quantity: 1,

        unitPrice: null,
        notes: "",
        isOpenToBid: false,
        reservePrice: null,
        images: [],
      },
      saleData: {
        salePrice: 0,
        buyerId: null,
      },
      isUpdating: false,
      isFormDisabled: false,
      searchTerm: "",
      searchCondition: "",
      searchPartType: "",
      searchStatus: "",
      page: 0,
      itemsPerPage: 10,
      pageButtons: [],
      previewImages: [],
      selectedItemId: null,
      selectedItemForSale: null,
      originalItem: {},
    };
  },
  computed: {
    apiUrl() {
      return import.meta.env.VITE_API_URL;
    },
    filteredSalvageItems() {
      const searchTerm = this.searchTerm.toLowerCase();
      return this.salvageItems
        .map((item) => ({
          ...item,
          estimatedValue:
            typeof item.estimatedValue === "string"
              ? parseFloat(item.estimatedValue)
              : item.estimatedValue,
        }))
        .filter(
          (item) =>
            item.name.toLowerCase().includes(searchTerm) ||
            (item.partNumber &&
              item.partNumber.toLowerCase().includes(searchTerm))
        )
        .filter((item) => {
          if (!this.searchCondition) return true;
          return item.condition === this.searchCondition;
        })
        .filter((item) => {
          if (!this.searchPartType) return true;
          return item.partType === this.searchPartType;
        })
        .filter((item) => {
          if (!this.searchStatus) return true;
          if (this.searchStatus === "AVAILABLE") {
            return !item.isSold && !item.isOpenToBid;
          } else if (this.searchStatus === "OPEN_TO_BID") {
            return item.isOpenToBid && !item.isSold;
          } else if (this.searchStatus === "SOLD") {
            return item.isSold;
          }
          return true;
        });
    },
    currentSalvageItems() {
      const startIndex = this.page * this.itemsPerPage;
      return this.filteredSalvageItems.slice(
        startIndex,
        startIndex + this.itemsPerPage
      );
    },
    maxPage() {
      return (
        Math.ceil(this.filteredSalvageItems.length / this.itemsPerPage) - 1
      );
    },
  },
  methods: {
    getImageUrl(images) {
      if (!images) return this.defaultImage;

      try {
        // Handle the specific format you're seeing
        if (
          typeof images === "string" &&
          images.includes("[") &&
          images.includes("]")
        ) {
          // Remove extra quotes and slashes
          const cleaned = images.replace(/^"|"$/g, "").replace(/\\/g, "");

          // Decode the URI component
          const decoded = decodeURIComponent(cleaned);

          // Parse the JSON array
          const imageArray = JSON.parse(decoded);

          // Get the first image and clean it up
          if (imageArray.length > 0) {
            const firstImage = imageArray[0]
              .replace(/^"|"$/g, "")
              .replace(/^\//, "");
            return `${this.apiUrl}/uploads/${firstImage}`;
          }
        }
        // Handle normal array case
        else if (Array.isArray(images)) {
          const firstImage = images[0];
          return `${this.apiUrl}/uploads/${firstImage}`;
        }
        // Handle single string case
        else if (typeof images === "string") {
          return `${this.apiUrl}/uploads/${images
            .replace(/^"|"$/g, "")
            .replace(/^\//, "")}`;
        }

        return this.defaultImage;
      } catch (e) {
        console.error("Error parsing images:", e);
        return this.defaultImage;
      }
    },

    viewBids(item) {
      this.$router.push(`/dashboard/salvage/bids/${item.id}`);
    },
    handleImageError(event) {
      event.target.src = this.defaultImage;
      console.log(event);
    },

    async fetchSalvageItems() {
      try {
        const response = await SalvageItemService.getAllSalvageItems();
        if (response.data) {
          this.salvageItems = Array.isArray(response.data)
            ? response.data
            : [response.data];
        } else {
          this.salvageItems = [];
        }
        this.setPagination();
      } catch (error) {
        console.error("Error fetching salvage items:", error);
        Swal.fire("Error", "Failed to fetch salvage items", "error");
        this.salvageItems = [];
      }
    },

    formatCurrency(value) {
      const num = typeof value === "string" ? parseFloat(value) : value;
      return num.toFixed(2);
    },

    setPagination() {
      const totalPages = Math.ceil(
        this.filteredSalvageItems.length / this.itemsPerPage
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
      this.searchCondition = "";
      this.searchPartType = "";
      this.searchStatus = "";
      this.page = 0;
      this.setPagination();
    },

    getConditionBadge(condition) {
      switch (condition) {
        case "NEW":
          return "primary";
        case "USED_GOOD":
          return "success";
        case "USED_DAMAGED":
          return "warning";
        case "REFURBISHED":
          return "info";
        case "CORE":
          return "secondary";
        default:
          return "light";
      }
    },

    handleImageChange(event) {
      const files = event.target.files;
      if (files && files.length > 0) {
        const remainingSlots = 5 - this.previewImages.length;
        if (remainingSlots <= 0) return;

        const filesToAdd = Array.from(files).slice(0, remainingSlots);

        filesToAdd.forEach((file) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            this.previewImages.push({
              file: file,
              url: e.target.result,
            });
            this.formData.images.push(file);
          };
          reader.readAsDataURL(file);
        });
      }
    },

    removeImage(index) {
      this.previewImages.splice(index, 1);
      this.formData.images.splice(index, 1);
    },

    triggerImageInput() {
      this.$refs.imageInput.click();
    },

    showModal(action, item = null) {
      this.resetForm();

      if (action === "update" && item) {
        this.selectedItemId = item.id;
        this.isUpdating = true;
        this.originalItem = {
          ...item,
          estimatedValue: parseFloat(item.estimatedValue || 0),
          quantity: parseInt(item.quantity || 1),
          unitPrice: item.unitPrice ? parseFloat(item.unitPrice) : null,
          reservePrice: item.reservePrice
            ? parseFloat(item.reservePrice)
            : null,
        };

        // Map all fields from the item to formData
        this.formData = {
          name: item.name,
          partType: item.partType,
          partNumber: item.partNumber || "",
          condition: item.condition,
          estimatedValue: parseFloat(item.estimatedValue || 0),
          quantity: parseInt(item.quantity || 1),
          unitPrice: item.unitPrice ? parseFloat(item.unitPrice) : null,
          notes: item.notes || "",
          isOpenToBid: item.isOpenToBid || false,
          reservePrice: item.reservePrice
            ? parseFloat(item.reservePrice)
            : null,
          images: [],
        };

        // Handle images - simplified and more reliable approach
        this.previewImages = [];
        if (item.images) {
          try {
            let imagesArray = [];

            // Handle different image formats
            if (typeof item.images === "string") {
              // Try to parse if it's a JSON string
              try {
                imagesArray = JSON.parse(item.images);
              } catch (e) {
                // If not JSON, treat as single image string
                imagesArray = [item.images];
              }
            } else if (Array.isArray(item.images)) {
              imagesArray = item.images;
            }

            // Process each image
            imagesArray.forEach((img) => {
              if (img) {
                // Clean up the image path
                const cleanedImg = img
                  .replace(/^"|"$/g, "")
                  .replace(/^\/|\\/g, "");
                this.previewImages.push({
                  url: `${this.apiUrl}/uploads/${cleanedImg}`,
                });
              }
            });
          } catch (e) {
            console.error("Error processing images:", e);
          }
        }
      } else {
        this.isUpdating = false;
      }

      const modal = new bootstrap.Modal(
        document.getElementById("salvageModal"),
        {
          backdrop: "static",
        }
      );
      modal.show();
    },

    resetForm() {
      this.formData = {
        name: "",
        partType: "",
        partNumber: "",
        condition: "USED_GOOD",
        estimatedValue: 0,
        quantity: 1,
        unitPrice: null,
        notes: "",
        isOpenToBid: false,
        reservePrice: null,
        images: [],
      };
      this.previewImages = [];
      this.selectedItemId = null;
      this.originalItem = {};
    },

    validateForm() {
      // Required fields check
      if (
        !this.formData.name ||
        !this.formData.partType ||
        !this.formData.estimatedValue
      ) {
        Swal.fire("Error", "Please fill in all required fields", "error");
        return false;
      }

      // Quantity validation
      if (this.formData.quantity < 1) {
        Swal.fire("Error", "Quantity must be at least 1", "error");
        return false;
      }

      // Bidding validation
      if (this.formData.isOpenToBid) {
        if (!this.formData.reservePrice || this.formData.reservePrice <= 0) {
          Swal.fire(
            "Error",
            "Please enter a valid reserve price when opening to bids",
            "error"
          );
          return false;
        }
      }

      return true;
    },

    async handleSubmit() {
      try {
        if (!this.validateForm()) return;

        this.isFormDisabled = true;
        const formData = new FormData();

        // Helper function to compare values properly
        const hasChanged = (field, isNumber = false) => {
          if (!this.isUpdating) return true;

          const originalValue = this.originalItem[field];
          const newValue = this.formData[field];

          if (isNumber) {
            return parseFloat(originalValue || 0) !== parseFloat(newValue || 0);
          }
          return String(originalValue || "") !== String(newValue || "");
        };

        // Append all fields - only include changed fields if updating
        if (hasChanged("partType")) {
          formData.append("partType", this.formData.partType);
        }
        if (hasChanged("name")) {
          formData.append("name", this.formData.name);
        }
        if (hasChanged("estimatedValue", true)) {
          formData.append(
            "estimatedValue",
            this.formData.estimatedValue.toString()
          );
        }
        if (hasChanged("condition")) {
          formData.append("condition", this.formData.condition);
        }
        if (hasChanged("quantity", true)) {
          formData.append("quantity", this.formData.quantity.toString());
        }
        if (hasChanged("partNumber") && this.formData.partNumber) {
          formData.append("partNumber", this.formData.partNumber);
        }
        if (hasChanged("notes") && this.formData.notes) {
          formData.append("notes", this.formData.notes);
        }
        if (hasChanged("isOpenToBid")) {
          formData.append("isOpenToBid", this.formData.isOpenToBid.toString());
        }
        if (hasChanged("reservePrice", true) && this.formData.reservePrice) {
          formData.append(
            "reservePrice",
            this.formData.reservePrice.toString()
          );
        }
        if (hasChanged("unitPrice", true) && this.formData.unitPrice) {
          formData.append("unitPrice", this.formData.unitPrice.toString());
        }

        // Append only new images that were added
        this.formData.images.forEach((image) => {
          if (image instanceof File) {
            formData.append("images", image);
          }
        });

        // For debugging - log what's being sent
        console.log("Form data being sent:");
        for (let [key, value] of formData.entries()) {
          console.log(key, value);
        }

        let response;
        if (this.isUpdating) {
          response = await SalvageItemService.updateSalvageItem(
            this.selectedItemId,
            formData
          );
        } else {
          response = await SalvageItemService.createSalvageItem(formData);
        }

        Swal.fire({
          title: "Success!",
          text: `Item has been ${
            this.isUpdating ? "updated" : "added"
          } successfully`,
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => {
          const modalElement = document.getElementById("salvageModal");
          const modal = bootstrap.Modal.getInstance(modalElement);
          modal.hide();
          this.fetchSalvageItems();
        });
      } catch (error) {
        console.error("Error submitting form:", error);
        Swal.fire({
          title: "Error!",
          text:
            error.response?.data?.message ||
            "An error occurred while processing your request",
          icon: "error",
          confirmButtonText: "OK",
        });
      } finally {
        this.isFormDisabled = false;
      }
    },

    confirmDelete(itemId) {
      Swal.fire({
        title: "Are you sure?",
        text: "This action cannot be undone!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            await SalvageItemService.deleteSalvageItem(itemId);
            Swal.fire(
              "Deleted!",
              "Salvage item has been deleted successfully",
              "success"
            );
            this.fetchSalvageItems();
          } catch (error) {
            Swal.fire(
              "Error",
              "Something went wrong, please try again later.",
              "error"
            );
          }
        }
      });
    },

    markAsSold(item) {
      this.selectedItemForSale = item;
      this.saleData = {
        salePrice: item.estimatedValue,
        buyerId: null,
      };

      const modal = new bootstrap.Modal(document.getElementById("soldModal"), {
        backdrop: "static",
      });
      modal.show();
    },

    async confirmMarkAsSold() {
      try {
        await SalvageItemService.markAsSold(
          this.selectedItemForSale.id,
          this.saleData.salePrice,
          this.saleData.buyerId
        );

        Swal.fire("Success!", "Item has been marked as sold", "success");
        this.fetchSalvageItems();

        const modalElement = document.getElementById("soldModal");
        if (modalElement) {
          const modal = bootstrap.Modal.getInstance(modalElement);
          modal.hide();
        }
      } catch (error) {
        Swal.fire("Error", "Failed to mark item as sold", "error");
      }
    },

    async toggleBidStatus(item) {
      try {
        const response = await SalvageItemService.toggleBidStatus(
          item.id,
          !item.isOpenToBid,
          item.reservePrice || item.estimatedValue
        );

        Swal.fire(
          "Success!",
          `Item is now ${
            response.data.isOpenToBid ? "open" : "closed"
          } to bids`,
          "success"
        );
        this.fetchSalvageItems();
      } catch (error) {
        Swal.fire("Error", "Failed to toggle bid status", "error");
      }
    },
  },
  mounted() {
    this.fetchSalvageItems();
  },
};
</script>

<style scoped>
/* Your existing styles remain the same */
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

.image-preview-wrapper {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid #ddd;
}

.image-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: pointer;
}

.image-upload-btn {
  width: 80px;
  height: 80px;
  border: 2px dashed #ddd;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 24px;
  color: #aaa;
}

.image-upload-btn:hover {
  border-color: #6259ca;
  color: #6259ca;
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
</style>
