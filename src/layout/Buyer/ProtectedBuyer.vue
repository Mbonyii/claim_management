<template>
  <div id="layout-wrapper">
    <BuyerSidebar class="sidebar" />
    <div class="main-content">
      <BuyerTopBar :user="user" />
      <div class="content-wrapper">
        <router-view></router-view>
      </div>
      <PasswordResetModal v-if="user?.isDefaultPassword" />
    </div>
  </div>
</template>

<script setup>
import PasswordResetModal from "@/components/Buyer/PasswordResetModal.vue";
</script>

<script>
import BuyerSidebar from "@/components/Buyer/Sidebar.vue";
import BuyerTopBar from "@/components/Buyer/TopBar.vue";
import { BuyerService } from "@/services/Buyer/BuyerService";
import Swal from "sweetalert2";

export default {
  name: "ProtectedBuyerLayout",
  components: {
    BuyerSidebar,
    BuyerTopBar,
  },
  data() {
    return {
      user: null,
      logoutInProgress: false,
    };
  },
  mounted() {
    this.checkUserProfile();
    setInterval(this.checkUserProfile, 60000); // Check every minute
  },
  methods: {
    async checkUserProfile() {
      if (this.logoutInProgress) return;

      try {
        const userData = await BuyerService.getProfile();

        if (!userData) {
          this.logout();
        } else {
          this.user = userData;
          // Check if account is verified
          if (!userData.isVerified) {
            Swal.fire({
              title: "Account Not Verified",
              text: "Please verify your email address to continue using the platform.",
              icon: "warning",
              confirmButtonText: "OK",
            }).then(() => {
              this.$router.push("/buyer/login");
            });
          }
        }
      } catch (error) {
        console.error("Error fetching buyer profile:", error);
        this.logout();
      }
    },

    async logout() {
      if (this.logoutInProgress) return;

      this.logoutInProgress = true;

      try {
        await BuyerService.logout();
        localStorage.removeItem("buyer");
        
        await Swal.fire({
          title: "Logged Out",
          text: "You have been successfully logged out.",
          icon: "success",
          confirmButtonText: "OK",
        });

        this.$router.push("/buyer/login");
      } catch (error) {
        console.error("Logout error:", error);
        Swal.fire({
          title: "Error",
          text: "Failed to logout. Please try again.",
          icon: "error",
          confirmButtonText: "OK",
        });
      } finally {
        this.logoutInProgress = false;
      }
    },
  },
};
</script>

<style scoped>
#layout-wrapper {
  display: flex;
  height: 100vh;
  width: 100%;
}

.sidebar {
  width: 20%;
  min-width: 250px;
  position: fixed;
  height: 100vh;
}

.main-content {
  margin-left: 20%;
  width: 80%;
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.content-wrapper {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f8f9fa;
}

@media (max-width: 992px) {
  .sidebar {
    width: 70px;
    min-width: 70px;
  }
  
  .main-content {
    margin-left: 70px;
    width: calc(100% - 70px);
  }
}

@media (max-width: 768px) {
  .sidebar {
    width: 0;
    overflow: hidden;
  }
  
  .main-content {
    margin-left: 0;
    width: 100%;
  }
}
</style>