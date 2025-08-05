<template>
  <div id="layout-wrapper">
    <Sidebar :modules="modules" />
    <div class="mainz">
      <TopBar :user="user" />
         <div class="content-wrapper"  style="overflow-x:hidden">
      <router-view></router-view>
      </div>
    </div>
    <PasswordResetModal />
  </div>
</template>
<script setup>
import PasswordResetModal from "@/components/Insurance_company/PasswordResetModal.vue";
</script>
<script>
import Sidebar from '../../components/Insurance_company/Sidebar.vue';
import TopBar from '../../components/Insurance_company/TopBar.vue';
import axios from 'axios';
import Swal from 'sweetalert2';
import { authService } from '../../services/Company/Auth'; // Import the authService

export default {
  name: 'Protected_company',
  components: {
    Sidebar,
    TopBar,
  },
  data() {
    return {
      user: null,
      modules: [], // Store fetched modules
      logoutInProgress: false, // Flag to track if logout is in progress
    };
  },
  mounted() {
    this.checkUserProfile(); // Fetch user profile data on mount
    setInterval(this.checkUserProfile, 60000); // Check profile every second
  },
  methods: {
    async checkUserProfile() {
  if (this.logoutInProgress) return;

  try {
    const userData = await authService.getProfile();


    if (!userData) {
      this.logout();
    } else {
      this.user = userData;
      this.modules = userData.modules || [];

    }
  } catch (error) {
    console.error('Error fetching profile:', error);
    this.logout();
  }
},


    // Logout method to clear session and redirect
    logout() {
      if (this.logoutInProgress) return; // Prevent repeated logout requests

      this.logoutInProgress = true; // Set the flag to true, indicating logout is in progress

      Swal.fire({
        title: 'You are logged out.',
        // text: '',
        icon: 'warning',
        confirmButtonText: 'OK',
      }).then(() => {
 
        // Add a delay before redirecting
        setTimeout(() => {
          this.$router.push('/insurance_company'); // Redirect to the login page
        }, 10); // Redirect after 2 seconds
      });
    },
  },
};
</script>


<style>
/* CSS for layout design */
#layout-wrapper {
  display: flex;
  height: 100vh; /* Full height viewport */
  width: 100%;
  justify-content: flex-end;
  align-items: center;

}

#layout-wrapper Sidebar {
  width: 250px; /* Adjust sidebar width */
  background-color: #f8f9fa; /* Sidebar background */
  border-right: 1px solid #ddd;

}

.mainz {
 
  display: flex;
  height: 100%;
  justify-content: flex-start;
  flex-direction: column;
  align-items: flex-start;
  width: 80%;


}



.content-wrapper {
  display: flex;
  justify-content: flex-start;
  
width: 100%;
  /* padding: 40px; */
  overflow-y: auto;
 
 

}

</style>



