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
            <label for="currentPassword" class="form-label">Current Password</label>
            <input 
              v-model="currentPassword" 
              type="password" 
              id="currentPassword" 
              class="form-control" 
              placeholder="Enter your current password"
              required
            />
          </div>
          <div class="mb-3">
            <label for="newPassword" class="form-label">New Password</label>
            <input 
              v-model="newPassword" 
              type="password" 
              id="newPassword" 
              class="form-control" 
              placeholder="Enter new password (min 8 characters)"
              minlength="8"
              required
            />
          </div>
          <div class="mb-3">
            <label for="confirmPassword" class="form-label">Confirm Password</label>
            <input 
              v-model="confirmPassword" 
              type="password" 
              id="confirmPassword" 
              class="form-control" 
              placeholder="Confirm new password"
              minlength="8"
              required
            />
          </div>
          <p v-if="passwordError" class="text-danger">{{ passwordError }}</p>
        </div>
        <div class="modal-footer">
          <button @click="updatePassword" class="btn btn-primary" :disabled="isLoading">
            <span v-if="isLoading">
              <i class="ri-loader-4-line spin"></i> Updating...
            </span>
            <span v-else>Update Password</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { EmployeeService } from "../../services/Company/Employee";
import Swal from 'sweetalert2';

const showModal = ref(false);
const currentPassword = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
const passwordError = ref("");
const isLoading = ref(false);

const checkDefaultPassword = async () => {
  try {
    const profile = await EmployeeService.getProfile();
    if (profile?.isDefaultPassword) {
      showModal.value = true;
    }
  } catch (error) {
    console.error("Error checking default password:", error);
  }
};

const validatePassword = () => {
  // Reset previous errors
  passwordError.value = "";

  // Validate all fields are filled
  if (!currentPassword.value || !newPassword.value || !confirmPassword.value) {
    passwordError.value = "All fields are required";
    return false;
  }

  // Check new password meets length requirement
  if (newPassword.value.length < 8) {
    passwordError.value = "Password must be at least 8 characters long";
    return false;
  }

  // Check passwords match
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = "New passwords do not match";
    return false;
  }

  // Check new password is different from current
  if (newPassword.value === currentPassword.value) {
    passwordError.value = "New password must be different from current password";
    return false;
  }

  return true;
};

const updatePassword = async () => {
  if (!validatePassword()) return;

  isLoading.value = true;

  try {
    // Use the EmployeeService to change password
    await EmployeeService.changePassword(currentPassword.value, newPassword.value);
    
    // Show success message
    await Swal.fire({
      title: 'Success!',
      text: 'Password updated successfully!',
      icon: 'success',
      confirmButtonText: 'OK'
    });

    // Clear inputs and close modal
    currentPassword.value = "";
    newPassword.value = "";
    confirmPassword.value = "";
    showModal.value = false;

    // Optionally reload the page to refresh the session
    window.location.reload();

  } catch (error) {
    console.error("Error updating password:", error);
    passwordError.value = error.message || "Failed to update password. Please try again.";
    
    await Swal.fire({
      title: 'Error!',
      text: passwordError.value,
      icon: 'error',
      confirmButtonText: 'OK'
    });
  } finally {
    isLoading.value = false;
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

.modal-content {
  border-radius: 10px;
}

.modal-header {
  background-color: #6259ca;
  color: white;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
}

.modal-title {
  font-weight: bold;
}

.btn-primary {
  background-color: #6259ca;
  border-color: #6259ca;
}

.btn-primary:hover {
  background-color: #4f48a5;
  border-color: #4f48a5;
}

.text-danger {
  font-weight: bold;
}

.spin {
  animation: spin 1s linear infinite;
  display: inline-block;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>