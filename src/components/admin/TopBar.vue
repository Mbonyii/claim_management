<template>
 
    <header id="page-topbar" style="z-index:2; ">
    <div class="layout-width">
      <div class="navbar-header">
        <div class="d-flex">
          <h1 class="welcome_title" style=" text-transform:capitalize">
            Welcome Back {{ user?.username || 'Guest' }}
          </h1>
        </div>

        <div class="d-flex align-items-center">
          <div class="clock">
            <i class="mdi mdi-clock-outline  me-2"></i> <!-- Clock icon -->
            <p>{{ currentHour }} : {{ currentMinute }} : {{ currentSecond }}</p>
          </div>
          <div class="dropdown ms-sm-3 header-item topbar-user">
            <button
              type="button"
              class="btn"
              id="page-header-user-dropdown"
              data-bs-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
            >
              <span class="d-flex align-items-center">
                <!-- Profile Image -->
                <img
                  v-if="user && user.profileImage"
                  class="rounded-circle header-profile-user"
                  :src="profileImageUrl"
                  alt="Header Avatar"
                />
                <img
                  v-else
                  class="rounded-circle header-profile-user"
                  src="../../assets/images/users/user-dummy-img.jpg"
                  alt="Default Avatar"
                />
                <span class="text-start ms-xl-2">
                  <span class="d-none d-xl-inline-block ms-1 fw-semibold user-name-text">
                    {{ user?.username || 'Admin' }}
                  </span>
                  <span class="d-none d-xl-block ms-1 fs-13 user-name-sub-text">
                    {{ user?.email || '' }}
                  </span>
                </span>
              </span>
            </button>
            
            <div class="dropdown-menu dropdown-menu-end">
              <h6 class="dropdown-header">Welcome {{ user?.username || 'Guest' }}!</h6>
              <router-link class="dropdown-item" to="comingsoon">
                <i class="mdi mdi-account-circle text-muted fs-16 align-middle me-1"></i>
                <span class="align-middle">Profile</span>
              </router-link>
              <button class="dropdown-item" @click="logout">
                <i class="mdi mdi-logout text-muted fs-16 align-middle me-1"></i>
                <span class="align-middle" data-key="t-logout">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
  
</template>

<script>
import { ref } from 'vue';
import { authService } from '../../services/Admin/Auth';

export default {
  props: {
    user: {
      type: Object,
      default: () => null,
    },
  },
  data() {
    return {
      baseUrl: import.meta.env.VITE_IMAGE_URL, // Store base URL here
      errorMessage: null,
      currentHour: new Date().getHours(),
      currentMinute: new Date().getMinutes(),
      currentSecond: new Date().getSeconds(),
    };
  },
  computed: {
    profileImageUrl() {
      return `${this.baseUrl}${this.user?.profileImage || ''}`;
    },
  },
  mounted() {
    setInterval(() => {
      const now = new Date();
      this.currentHour = now.getHours();
      this.currentMinute = now.getMinutes();
      this.currentSecond = now.getSeconds();
    }, 1000); // Update every second
  },
  methods: {
    async logout() {
      try {
        await authService.logout();

        this.$emit("user-logged-out");

        this.$router.push("/admin");
      } catch (error) {
        console.error("Logout failed:", error);
        this.errorMessage = "Logout failed. Please try again.";
      }
    },
  },
};
</script>

<style scoped>
.clock {
  display: flex;
  align-items: center;
  font-size: 16px;
  color: #333;
}

.clock p {
  margin: 0;

}
.welcome_title{
  font-size: 20px;
}
@media (max-width:500px) {
  .welcome_title{
    font-size: 15px;
  }
  .clock p{
    font-size: 12.5px;
  }
  .clock i {
    
    font-size: 13.5px;
  }
}
.clock i {
  color: #1c3b8c;
  font-size: 24;
}
#page-topbar{
width: 100%;

position: static;

}
</style>
