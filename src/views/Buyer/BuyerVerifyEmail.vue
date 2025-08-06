<template>
  <div class="auth-page-wrapper auth-bg-cover py-5 d-flex justify-content-center align-items-center min-vh-100">
    <div class="auth-page-content overflow-hidden pt-lg-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-8 col-lg-6">
            <div class="card overflow-hidden">
              <div class="card-body p-4 text-center">
                <div class="mb-4">
                  <i class="ri-mail-check-line display-4 text-primary"></i>
                </div>
                
                <h3 class="mb-3" v-if="!isProcessing && !message">
                  Email Verification
                </h3>
                
                <div v-if="isProcessing" class="text-center py-4">
                  <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                  </div>
                  <p class="mt-2">Verifying your email...</p>
                </div>
                
                <div v-if="message" class="alert" :class="messageClass">
                  {{ message }}
                </div>
                
                <div v-if="isSuccess" class="mt-4">
                  <router-link to="/buyer" class="btn btn-primary">
                    Proceed to Login
                  </router-link>
                </div>
                
                <div v-if="isTokenExpired" class="mt-4">
                  <button @click="resendVerificationEmail" class="btn btn-info" :disabled="isResending">
                    <span v-if="isResending">
                      <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Sending...
                    </span>
                    <span v-else>Resend Verification Email</span>
                  </button>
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
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { BuyerService } from '@/services/Buyer/BuyerService';
import Swal from 'sweetalert2';

export default {
  setup() {
    const route = useRoute();
    const router = useRouter();
    
    const token = ref('');
    const isProcessing = ref(true);
    const isSuccess = ref(false);
    const isTokenExpired = ref(false);
    const isResending = ref(false);
    const message = ref('');
    const messageClass = ref('alert-info');
    
    const verifyEmail = async () => {
      try {
        const response = await BuyerService.verifyBuyer(token.value);
        
        message.value = response.message || 'Your email has been verified successfully!';
        messageClass.value = 'alert-success';
        isSuccess.value = true;
        
        await Swal.fire({
          title: 'Verified!',
          text: message.value,
          icon: 'success',
          confirmButtonText: 'OK'
        });
        
      } catch (error) {
        if (error.message.includes('expired')) {
          isTokenExpired.value = true;
          message.value = 'The verification link has expired. Please request a new one.';
        } else {
          message.value = error.message || 'Failed to verify email.';
        }
        messageClass.value = 'alert-danger';
      } finally {
        isProcessing.value = false;
      }
    };
    
    const resendVerificationEmail = async () => {
      isResending.value = true;
      try {
        const response = await BuyerService.resendVerificationEmail(token.value);
        
        await Swal.fire({
          title: 'Success!',
          text: 'A new verification email has been sent. Please check your inbox.',
          icon: 'success',
          confirmButtonText: 'OK'
        });
        
        router.push('/buyer/login');
      } catch (error) {
        message.value = error.message || 'Failed to resend verification email.';
        messageClass.value = 'alert-danger';
      } finally {
        isResending.value = false;
      }
    };
    
    onMounted(() => {
      token.value = route.query.token;
      if (!token.value) {
        message.value = 'No verification token found in the URL.';
        messageClass.value = 'alert-danger';
        isProcessing.value = false;
        return;
      }
      
      verifyEmail();
    });
    
    return {
      token,
      isProcessing,
      isSuccess,
      isTokenExpired,
      isResending,
      message,
      messageClass,
      resendVerificationEmail
    };
  }
};
</script>

<style scoped>
.auth-page-wrapper {
  background-color: #f5f5f5;
}
.min-vh-100 {
  min-height: 100vh;
}
.spinner-border {
  width: 3rem;
  height: 3rem;
}
.alert {
  margin: 0 auto;
  max-width: 400px;
}
</style>