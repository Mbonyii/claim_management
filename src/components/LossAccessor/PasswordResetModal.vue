<template>
    <!-- Password Reset Modal -->
    <div v-if="showModal" class="modal fade show d-block" style="background: rgba(0, 0, 0, 0.5);">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Reset Password</h5>
          </div>
          <div class="modal-body">
            <p>Please change your default password before continuing.</p>
            <div class="mb-3">
              <label for="newPassword" class="form-label">New Password</label>
              <input v-model="newPassword" type="password" id="newPassword" class="form-control" />
            </div>
            <div class="mb-3">
              <label for="confirmPassword" class="form-label">Confirm Password</label>
              <input v-model="confirmPassword" type="password" id="confirmPassword" class="form-control" />
            </div>
            <p v-if="passwordError" class="text-danger">{{ passwordError }}</p>
          </div>
          <div class="modal-footer">
            <button @click="updatePassword" class="btn btn-primary">Update Password</button>
          </div>
        </div>
      </div>
    </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import Swal from 'sweetalert2'; // Import SweetAlert2

const API_URL =
    import.meta.env.VITE_API_URL;

const showModal = ref(false);
const newPassword = ref("");
const confirmPassword = ref("");
const passwordError = ref("");

const checkDefaultPassword = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/LossAccessor/auth/profile`, {
      withCredentials: true, // Ensure cookies are sent
    });

    if (response.data.isDefaultPassword) {
      showModal.value = true;
    }
  } catch (error) {
    console.error("Error checking default password:", error);
    if (error.response?.status === 401) {
      // Redirect to login page if unauthorized
      // window.location.href = "/login";
    }
  }
};



const updatePassword = async () => {
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = "Passwords do not match!";
    return;
  }

  if (newPassword.value.length < 8) {
    passwordError.value = "Password must be at least 8 characters long!";
    return;
  }

  try {
    const response = await axios.put(
      `${API_URL}/api/LossAccessor/auth/reset-password`,
      { newPassword: newPassword.value },
      { withCredentials: true } // Ensure cookies are sent
    );

    if (response.status === 200) {
      // Show success message using SweetAlert2
      Swal.fire({
        title: 'Success!',
        text: 'Password updated successfully!',
        icon: 'success',
        confirmButtonText: 'OK'
      });

      // Clear inputs and error message
      newPassword.value = "";
      confirmPassword.value = "";
      passwordError.value = "";

      // Close the modal
      showModal.value = false;

      // Redirect or reload the page (optional)
      // window.location.reload();
    }
  } catch (error) {
    console.error("Error updating password:", error);

    // Show error message using SweetAlert2
    Swal.fire({
      title: 'Error!',
      text: 'Failed to update password. Please try again.',
      icon: 'error',
      confirmButtonText: 'OK'
    });

    passwordError.value = "Failed to update password. Please try again.";
  }
};

onMounted(() => {
  checkDefaultPassword();
});
</script>

<style scoped>
.modal.show {
  display: block;
}
</style>
