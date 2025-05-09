<template>
  <div class="auth-page-wrapper auth-bg-cover py-5 d-flex justify-content-center align-items-center min-vh-100">
    <div class="bg-overlay"></div>
    <div class="auth-page-content overflow-hidden pt-lg-5">
      <div class="container">
        <div class="row contentz">
          <div class="col-lg-12">
            <div class="card overflow-hidden m-0">
              <div class="row justify-content-center g-0">
                <AuthLeft />

                <div class="col-lg-6">
                  <div class="p-lg-5 p-4">
                    <div class="text-center">
                      <h5 class="text-primary mb-2" style="font-size:18px;text-transform:capitalize;">
                        login into
                      </h5>
                      <h1 class="text-primary fw-bold mb-4" style="font-size:30px;">
                        Insurance System
                      </h1>
                    </div>

                    <div class="mt-4">
                      <form @submit.prevent="handleSubmit">
                        <div class="mb-3">
                          <label for="useremail" class="form-label">
                            Email <span class="text-danger">*</span>
                          </label>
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
                          <label class="form-label" for="password-input">
                            Password <span class="text-danger">*</span>
                          </label>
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
                              <i :class="passwordVisible ? 'ri-eye-off-fill' : 'ri-eye-fill'" class="align-middle"></i>
                            </button>
                          </div>
                          <div class="text-end mt-2">
                            <router-link 
                              to="/insurance_company/forgot-password" 
                              class="text-muted small"
                            >
                              Forgot password?
                            </router-link>
                          </div>
                        </div>

                        <div class="mt-4">
                          <button
                            class="btn btn-info w-100"
                            type="submit"
                            :disabled="isLoading"
                          >
                            <span v-if="isLoading">
                              <i class="ri-loader-4-line spin me-1"></i> 
                              Signing In...
                            </span>
                            <span v-else>Sign In</span>
                          </button>
                        </div>
                      </form>

                      <div 
                        v-if="message" 
                        class="alert mt-3 mb-0" 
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authService } from '../../../services/Company/Auth';
import AuthLeft from '../../../components/Insurance_company/AuthLeft.vue';
import Swal from 'sweetalert2';

export default {
  components: {
    AuthLeft,
  },
  setup() {
    const router = useRouter();
    const form = ref({
      email: '',
      password: ''
    });
    const passwordVisible = ref(false);
    const isLoading = ref(false);
    const message = ref(null);
    const messageClass = ref('');

    const togglePasswordVisibility = () => {
      passwordVisible.value = !passwordVisible.value;
    };

    const validateForm = () => {
      if (!form.value.email || !form.value.password) {
        message.value = 'Both email and password are required';
        messageClass.value = 'alert-danger';
        return false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
        message.value = 'Please enter a valid email address';
        messageClass.value = 'alert-danger';
        return false;
      }

      if (form.value.password.length < 8) {
        message.value = 'Password must be at least 8 characters';
        messageClass.value = 'alert-danger';
        return false;
      }

      return true;
    };

    const handleSubmit = async () => {
      if (!validateForm()) return;

      isLoading.value = true;
      message.value = null;

      try {
        const response = await authService.LoginUser({
          email: form.value.email,
          password: form.value.password,
        });

        await Swal.fire({
          title: 'Success!',
          text: response.message || 'Login successful!',
          icon: 'success',
          confirmButtonText: 'OK',
        });

        router.push('/insurance_company/dashboard');
      } catch (error) {
        message.value = error.message || 'Login failed. Please try again.';
        messageClass.value = 'alert-danger';
        
        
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
      handleSubmit
    };
  }
};
</script>

<style scoped>
.auth-page-wrapper {
  background-size: cover;
  background-position: center;
}

.bg-overlay {
  position: absolute;
  height: 100%;
  width: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

.contentz {
  width: 80%;
}

@media (max-width: 400px) {
  .contentz {
    width: 100%;
  }
}

.spin {
  display: inline-block;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.password-addon {
  transform: translateY(-50%);
  top: 50%;
  right: 10px;
}

.auth-pass-inputgroup {
  position: relative;
}

.alert {
  transition: all 0.3s ease;
}
</style>