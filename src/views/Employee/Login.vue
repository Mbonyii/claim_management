<template>
  <!-- Keep the same template structure, just update the form handling -->
  <div
    class="auth-page-wrapper auth-bg-cover py-5 d-flex justify-content-center align-items-center min-vh-100"
  >
    <!-- Background overlay remains same -->
    <div class="auth-page-content overflow-hidden pt-lg-5">
      <div class="container">
        <div class="row" style="width: 80%; margin-left: 100px">
          <div class="col-lg-12">
            <div class="card overflow-hidden m-0">
              <div class="row justify-content-center g-0">
                <AuthLeft />

                <div class="col-lg-6">
                  <div class="p-lg-5 p-4">
                    <div>
                      <h5
                        class="text-primary"
                        style="
                          text-align: center;
                          font-size: 18px;
                          text-transform: capitalize;
                        "
                      >
                        login into <br />
                        <span style="font-size: 30px; font-weight: bold"
                          >Employee Portal</span
                        >
                      </h5>
                    </div>

                    <div class="mt-4">
                      <form @submit.prevent="handleSubmit">
                        <div class="mb-3">
                          <label for="useremail" class="form-label"
                            >Email <span class="text-danger">*</span></label
                          >
                          <input
                            type="email"
                            class="form-control"
                            id="useremail"
                            v-model="form.email"
                            placeholder="Enter email address"
                            autocomplete="username"
                            required
                          />
                        </div>

                        <div class="mb-3">
                          <label class="form-label" for="password-input"
                            >Password <span class="text-danger">*</span></label
                          >
                          <div class="position-relative auth-pass-inputgroup">
                            <input
                              :type="passwordVisible ? 'text' : 'password'"
                              class="form-control pe-5 password-input"
                              placeholder="Enter password"
                              id="password-input"
                              v-model="form.password"
                              autocomplete="current-password"
                              minlength="8"
                              required
                            />
                            <button
                              class="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon"
                              type="button"
                              @click="togglePasswordVisibility"
                              aria-label="Toggle password visibility"
                            >
                              <i
                                :class="
                                  passwordVisible
                                    ? 'ri-eye-off-fill'
                                    : 'ri-eye-fill'
                                "
                                class="align-middle"
                              ></i>
                            </button>
                          </div>
                          <div class="text-end mt-1">
                            <router-link
                              to="/forgot-password"
                              class="text-muted"
                              >Forgot password?</router-link
                            >
                          </div>
                        </div>

                        <div class="mt-4">
                          <button
                            class="btn btn-info w-100"
                            type="submit"
                            :disabled="isLoading"
                          >
                            <span v-if="isLoading">
                              <i class="ri-loader-4-line spin"></i>
                              Processing...
                            </span>
                            <span v-else>Sign In</span>
                          </button>
                        </div>
                      </form>

                      <div
                        v-if="message"
                        class="alert mt-3"
                        :class="messageClass"
                      >
                        {{ message }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { EmployeeService } from "../../services/Company/Employee";
import AuthLeft from "../../components/admin/AuthLeft.vue";
import Swal from "sweetalert2";

export default {
  components: {
    AuthLeft,
  },
  setup() {
    const router = useRouter();
    const passwordVisible = ref(false);
    const isLoading = ref(false);
    const message = ref(null);
    const messageClass = ref("");

    const form = ref({
      email: "",
      password: "",
    });

    const togglePasswordVisibility = () => {
      passwordVisible.value = !passwordVisible.value;
    };

    const validateForm = () => {
      if (!form.value.email || !form.value.password) {
        message.value = "Email and password are required";
        messageClass.value = "alert-danger";
        return false;
      }

      if (form.value.password.length < 8) {
        message.value = "Password must be at least 8 characters";
        messageClass.value = "alert-danger";
        return false;
      }

      return true;
    };

    const handleSubmit = async () => {
      if (!validateForm()) return;

      isLoading.value = true;
      message.value = null;

      try {
        const response = await EmployeeService.login({
          email: form.value.email,
          password: form.value.password,
        });

        // Store the user data in localStorage
        localStorage.setItem("employee", JSON.stringify(response.employee));

        await Swal.fire({
          title: "Success!",
          text: response.message || "Welcome!",
          icon: "success",
          confirmButtonText: "OK",
        });

        // Redirect to dashboard
        router.push("/employee/dashboard");
      } catch (error) {
        message.value = error.message || "An error occurred during login.";
        messageClass.value = "alert-danger";
      } finally {
        isLoading.value = false;
      }
    };

    return {
      form,
      passwordVisible,
      isLoading,
      message,
      messageClass,
      togglePasswordVisibility,
      handleSubmit,
    };
  },
};
</script>

<style scoped>
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.auth-pass-inputgroup {
  position: relative;
}
.password-addon {
  transform: translateY(-50%);
  top: 50%;
}

.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.auth-pass-inputgroup {
  position: relative;
}
.password-addon {
  transform: translateY(-50%);
  top: 50%;
}
</style>
