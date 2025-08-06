<template>
  <header id="page-topbar" style="z-index: 2">
    <div class="layout-width">
      <div class="navbar-header">
        <div class="d-flex">
          <!-- Welcome message for employee -->
          <h1 class="welcome-title">
            Welcome Back {{ user?.names || "Employee" }}
          </h1>
        </div>

        <div class="d-flex align-items-center">
          <div class="clock">
            <i class="mdi mdi-clock-outline clock-icon"></i>
            <p>{{ formattedTime }}</p>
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
                <!-- Profile Image - using employeeImage from employee data -->
                <img
                  v-if="user?.employeeImage"
                  class="rounded-circle header-profile-user"
                  :src="profileImageUrl"
                  alt="Employee Avatar"
                />
                <img
                  v-else
                  class="rounded-circle header-profile-user"
                  src="../../assets/images/users/avatar-1.jpg"
                  alt="Default Avatar"
                />
                <span class="text-start ms-xl-2">
                  <span
                    class="d-none d-xl-inline-block ms-1 fw-semibold user-name-text"
                  >
                    {{ user?.names || "Employee" }}
                  </span>
                  <span class="d-none d-xl-block ms-1 fs-13 user-name-sub-text">
                    {{
                      Array.isArray(user?.roles) ? user.roles.join(", ") : ""
                    }}
                  </span>
                </span>
              </span>
            </button>
            <div class="dropdown-menu dropdown-menu-end" style="z-index: 12px">
              <h6 class="dropdown-header">
                {{ user?.names || "Employee" }}
              </h6>
              <div class="dropdown-divider"></div>
              
              <button class="dropdown-item" @click="logout">
                <i
                  class="mdi mdi-logout text-muted fs-16 align-middle me-1"
                ></i>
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
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { EmployeeService } from "../../services/Company/Employee";
import Swal from "sweetalert2";

export default {
  props: {
    user: {
      type: Object,
      default: () => null,
    },
  },
  setup(props) {
    const router = useRouter();
    const baseUrl = import.meta.env.VITE_IMAGE_URL;
    const currentTime = ref(new Date());
    const isLoading = ref(false);

    // Parse user data from localStorage or props
    const user = computed(() => {
      const storedUser = JSON.parse(localStorage.getItem("employee"));
      const userData = props.user || storedUser;

      if (userData) {
        // Parse roles if they're stored as a string
        if (typeof userData.roles === "string") {
          try {
            userData.roles = JSON.parse(userData.roles);
          } catch (e) {
            userData.roles = [];
          }
        }
        return userData;
      }
      return null;
    });

    // Update time every second
    onMounted(() => {
      setInterval(() => {
        currentTime.value = new Date();
      }, 1000);

      if (!user.value) {
        fetchUserProfile();
      }
    });

    const fetchUserProfile = async () => {
      try {
        const profile = await EmployeeService.getProfile();
        // Ensure roles are parsed if they come as string
        if (typeof profile.roles === "string") {
          profile.roles = JSON.parse(profile.roles);
        }
        localStorage.setItem("employee", JSON.stringify(profile));
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };

    // Format time as HH:MM:SS
    const formattedTime = computed(() => {
      return currentTime.value.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
    });

    const profileImageUrl = computed(() => {
      if (!user.value?.employeeImage)
        return "../../assets/images/users/avatar-1.jpg";
      return `${baseUrl}${user.value.employeeImage}`;
    });

    const logout = async () => {
      if (isLoading.value) return;

      isLoading.value = true;

      try {
        const swal = Swal.fire({
          title: "Logging out...",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        await EmployeeService.logout();

        // Clear local storage
        localStorage.removeItem("employee");

        await swal.close();

        await Swal.fire({
          title: "Logged out!",
          text: "You have been successfully logged out",
          icon: "success",
          confirmButtonText: "OK",
        });

        // Force full page reload to ensure all state is cleared
        window.location.href = "/employee";
      } catch (error) {
        console.error("Logout failed:", error);
        Swal.fire({
          title: "Error!",
          text: "Logout failed. Please try again.",
          icon: "error",
          confirmButtonText: "OK",
        });
      } finally {
        isLoading.value = false;
      }
    };

    return {
      baseUrl,
      formattedTime,
      profileImageUrl,
      logout,
      user,
    };
  },
};
</script>

<style scoped>
/* Header styles */
#page-topbar {
  width: 100%;
  position: static;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.welcome-title {
  font-size: 20px;
  text-transform: capitalize;
  margin: 0;
  align-self: center;
}

/* Clock styles */
.clock {
  display: flex;
  align-items: center;
  font-size: 16px;
  color: #333;
  margin-right: 20px;
}

.clock p {
  margin: 0;
  font-family: monospace;
}

.clock-icon {
  color: #6259ca;
  font-size: 20px;
  margin-right: 8px;
}

/* Profile dropdown styles */
.header-profile-user {
  width: 36px;
  height: 36px;
  object-fit: cover;
}

.dropdown-menu {
  min-width: 220px;
}

.user-name-text {
  color: #495057;
}

.user-name-sub-text {
  color: #6c757d;
}

/* Responsive styles */
@media (max-width: 500px) {
  .welcome-title {
    font-size: 15px;
  }

  .clock p {
    font-size: 12.5px;
  }

  .clock-icon {
    font-size: 13.5px;
  }

  .header-profile-user {
    width: 30px;
    height: 30px;
  }
}
</style>
