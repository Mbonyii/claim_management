<template>
  <nav class="navbar">
    <div class="container">
      <div class="logo">
        <router-link to="/">
          {{ isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal" }}
        </router-link>
      </div>
      <div class="nav-links">
        <template v-if="!isBuyerLoggedIn">
          <router-link to="/buyer" class="nav-link">Login</router-link>
          <router-link to="/buyer/register" class="nav-link btn-primary">
            Register
          </router-link>
        </template>
        <template v-else>
          <router-link to="/buyer/dashboard" class="nav-link">
            Dashboard
          </router-link>
          <button @click="handleLogout" class="nav-link btn-primary">
            Logout
          </button>
        </template>
      </div>
    </div>
  </nav>
</template>

<script>
import { computed } from "vue";

export default {
  name: "NavBar",
  props: {
    isBuyerLoggedIn: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["logout"],
  setup(props, { emit }) {
    const handleLogout = () => {
      emit("logout");
    };

    return {
      handleLogout,
    };
  },
};
</script>

<style scoped>
.navbar {
  padding: 20px 0;
  position: fixed;
  width: 100%;
  background-color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.navbar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  font-size: 24px;
  font-weight: 700;
  color: #6259ca;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-link {
  color: #333;
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: #6259ca;
}

.btn-primary {
  background-color: #6259ca;
  color: white;
  border: 2px solid #6259ca;
}

.btn-primary:hover {
  background-color: #4f48a5;
  border-color: #4f48a5;
}

.nav-links button {
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.nav-links button.btn-primary {
  background-color: #6259ca;
  color: white;
  border: 2px solid #6259ca;
}

.nav-links button.btn-primary:hover {
  background-color: #4f48a5;
  border-color: #4f48a5;
}
</style>