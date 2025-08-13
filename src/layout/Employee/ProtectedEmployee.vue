<template>
  <div id="layout-wrapper">
    <EmployeeSidebar class="sidebar" />
    <div class="mainz">
      <EmployeeTopBar :user="user" />
      <div class="content-wrapper" style="overflow-x: hidden">
        <router-view></router-view>
      </div>
      <PasswordResetModal v-if="user?.isDefaultPassword" />
    </div>
  </div>
</template>

<script setup>
import PasswordResetModal from "@/components/Employee/PasswordResetModal.vue";
</script>
<script>
import EmployeeSidebar from "../../components/Employee/Sidebar.vue";
import EmployeeTopBar from "../../components/Employee/TopBar.vue";
import axios from "axios";
import Swal from "sweetalert2";
import { EmployeeService } from "../../services/Company/Employee";

export default {
  name: "ProtectedEmployeeLayout",
  components: {
    EmployeeSidebar,
    EmployeeTopBar,
  },
  data() {
    return {
      user: null,
      logoutInProgress: false,
    };
  },
  mounted() {
    this.checkUserProfile();
    setInterval(this.checkUserProfile, 60000);
  },
  methods: {
    async checkUserProfile() {
      if (this.logoutInProgress) return;

      try {
        const userData = await EmployeeService.getProfile();

        if (!userData) {
          this.logout();
        } else {
          this.user = userData;
          
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
        this.logout();
      }
    },

    logout() {
      if (this.logoutInProgress) return;

      this.logoutInProgress = true;

      Swal.fire({
        title: "You are logged out.",
        icon: "warning",
        confirmButtonText: "OK",
      }).then(() => {
        EmployeeService.logout().finally(() => {
          setTimeout(() => {
            this.$router.push("/employee");
          }, 1000);
        });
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
  width: 83%;
}

.content-wrapper {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  /* padding: 40px; */
  overflow-y: auto;
  /* border: 1px solid red; */
}
.sidebar {
  z-index: 10;
}

#layout-wrapper {
  display: flex;
  height: 100vh;
  width: 100%;
  justify-content: flex-end;
  align-items: center;
}

#layout-wrapper EmployeeSidebar {
  width: 250px;
  background-color: #f8f9fa;
  border-right: 1px solid #ddd;
}

.mainz {
  display: flex;
  height: 100%;
  justify-content: flex-start;
  flex-direction: column;
  align-items: flex-start;
  width: 83%;
}

.content-wrapper {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  overflow-y: auto;
}
.sidebar {
  z-index: 10;
}
</style>
