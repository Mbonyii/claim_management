<template>
  <div id="layout-wrapper">
    <Sidebar />
    <div class="mainz">
      <TopBar :user="user" />
      <div class="content-wrapper"  style="overflow-x:hidden">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
import Sidebar from '../../components/admin/Sidebar.vue';
import TopBar from '../../components/admin/TopBar.vue';
import Swal from 'sweetalert2';
import { authService } from '../../services/Admin/Auth'; // Import the authService

export default {
  name: 'ProtectedLayout',
  components: {
    Sidebar,
    TopBar,
  },
  data() {
    return {
      user: null,
      logoutInProgress: false, // Flag to track if logout is in progress
    };
  },
  mounted() {
    this.checkUserProfile(); // Fetch user profile data on mount
    setInterval(this.checkUserProfile, 1000); // Check profile every second
  },
  methods: {
    async checkUserProfile() {
      if (this.logoutInProgress) return; // Avoid further checks if logout is already in progress
      
      try {
        const userData = await authService.getProfile(); // Fetch profile from backend

        // If no user data found, log out
        if (!userData) {
          this.logout();
        } else {
          this.user = userData; // Set the user data in the component
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        this.logout(); // If error occurs, log out
      }
    },

    // Logout method to clear session and redirect
    logout() {
      if (this.logoutInProgress) return; // Prevent repeated logout requests

      this.logoutInProgress = true; // Set the flag to true, indicating logout is in progress

      Swal.fire({
        title: 'Session Expired',
        text: 'You are logged out.',
        icon: 'warning',
        confirmButtonText: 'OK',
      }).then(() => {
 
        // Add a delay before redirecting
        setTimeout(() => {
          this.$router.push('/'); // Redirect to the login page
        }, 1000); // Redirect after 2 seconds
      });
    },
  },
};
</script>

<style scoped>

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




