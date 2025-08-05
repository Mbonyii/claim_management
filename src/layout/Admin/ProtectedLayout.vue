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
import { authService } from '../../services/Admin/Auth';

export default {
  name: 'ProtectedLayout',
  components: {
    Sidebar,
    TopBar,
  },
  data() {
    return {
      user: null,
      logoutInProgress: false,
      profileCheckInterval: null, // Store interval ID
    };
  },
  mounted() {
    this.checkUserProfile();
    this.profileCheckInterval = setInterval(this.checkUserProfile, 60000);
  },
  beforeUnmount() {
    // Clear the interval when component is destroyed
    if (this.profileCheckInterval) {
      clearInterval(this.profileCheckInterval);
    }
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
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        this.logout();
      }
    },

    logout() {
      if (this.logoutInProgress) return;
      this.logoutInProgress = true;

      // Clear the interval first
      if (this.profileCheckInterval) {
        clearInterval(this.profileCheckInterval);
      }

      Swal.fire({
        title: 'Session Expired',
        text: 'You are logged out.',
        icon: 'warning',
        confirmButtonText: 'OK',
      }).then(() => {
        setTimeout(() => {
          this.$router.push('/');
        }, 1000);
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




