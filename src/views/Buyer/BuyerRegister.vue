<template>
  <div
    class="auth-page-wrapper auth-bg-cover py-5 d-flex justify-content-center align-items-center min-vh-100"
  >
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
                        Create an account <br />
                        <span style="font-size: 30px; font-weight: bold"
                          >Buyer Portal</span
                        >
                      </h5>
                    </div>

                    <div class="mt-4">
                      <form @submit.prevent="handleSubmit">
                        <div class="mb-3">
                          <label for="fullname" class="form-label"
                            >Full Name <span class="text-danger">*</span></label
                          >
                          <input
                            type="text"
                            class="form-control"
                            id="fullname"
                            v-model="form.name"
                            placeholder="Enter your full name"
                            required
                          />
                        </div>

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
                          <label for="phone" class="form-label"
                            >Phone Number</label
                          >
                          <input
                            type="tel"
                            class="form-control"
                            id="phone"
                            v-model="form.phoneNumber"
                            placeholder="Enter phone number"
                          />
                        </div>

                        <div class="mb-3">
                          <label for="tin" class="form-label">TIN Number</label>
                          <input
                            type="text"
                            class="form-control"
                            id="tin"
                            v-model="form.tinNumber"
                            placeholder="Enter TIN number"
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
                              autocomplete="new-password"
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
                          <div class="form-text">
                            Password must be at least 8 characters
                          </div>
                        </div>

                        <div class="mt-4">
                          <button
                            class="btn btn-success w-100"
                            type="submit"
                            :disabled="isLoading"
                          >
                            <span v-if="isLoading">
                              <i class="ri-loader-4-line spin"></i>
                              Processing...
                            </span>
                            <span v-else>Register</span>
                          </button>
                        </div>
                      </form>

                      <div class="mt-4 text-center">
                        <p class="mb-0">
                          Already have an account?
                          <router-link
                            to="/buyer"
                            class="fw-semibold text-primary text-decoration-underline"
                            >Login</router-link
                          >
                        </p>
                      </div>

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
import { BuyerService } from "../../services/Buyer/BuyerService";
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
      name: "",
      email: "",
      password: "",
      phoneNumber: "",
      tinNumber: "",
    });

    const togglePasswordVisibility = () => {
      passwordVisible.value = !passwordVisible.value;
    };

    const validateForm = () => {
      if (!form.value.name || !form.value.email || !form.value.password) {
        message.value = "Name, email and password are required";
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
        const response = await BuyerService.register(form.value);

        await Swal.fire({
          title: "Success!",
          html: response.message || "Registration successful!<br>Please check your email for verification.",
          icon: "success",
          confirmButtonText: "OK",
        });

        // Redirect to login after successful registration
        router.push("/buyer");
      } catch (error) {
        message.value = error.message || "An error occurred during registration.";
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
</style>