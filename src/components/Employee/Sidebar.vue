<template>
  <div class="sidebar">
    <!-- Logo -->
    <div class="logo">
      <p class="title_logo">
        Insurance
      </p>
    </div>
    <div class="separator"></div>
    <nav>
      <!-- Dashboard route -->
      <router-link 
        to="/employee/dashboard" 
        class="nav-link" 
        exact-active-class="active"
      >
        <div class="icon-container">
          <i class="ri-home-4-line align-middle"></i>
        </div>
        <span class="link-name">
          Dashboard
        </span>
      </router-link>

      <!-- Salvages route -->
      <router-link
        to="/employee/dashboard/review-salvages"
        class="nav-link"
        exact-active-class="active"
      >
        <div class="icon-container">
          <i class="ri-briefcase-line align-middle"></i>
        </div>
        <span class="link-name">
          Salvages
        </span>
      </router-link>


      <!-- Dynamic modules -->
      <router-link
        v-for="module in modules"
        :key="module.id"
        :to="generatePath(module.module_name)" 
        class="nav-link"
        :class="{
          'active': isActive(generatePath(module.module_name)),
          'disabled': !module.isActive
        }"
        :exact-active-class="'active'"
        :disabled="!module.isActive"
      >
        <div class="icon-container" :class="{ 'active-icon': isActive(generatePath(module.module_name)) }">
          <i :class="getIcon(module.module_name)" class="align-middle"></i>
        </div>
        <span class="link-name" :class="{ 'active-text': isActive(generatePath(module.module_name)) }">
          {{ module.module_name }}
        </span>
      </router-link>
    </nav>
  </div>
</template>

<script>
export default {
  props: {
    modules: {
      type: Array,
      required: true,
      default: () => []
    },
  },
  methods: {
    generatePath(module_name) {
      if (!module_name) return '/employee/dashboard';
      const formattedName = module_name.toLowerCase().replace(/\s+/g, '-');
      return `/insurance_company/dashboard/${formattedName}`;
    },
    getIcon(module_name) {
      const iconMap = {
        'Dashboard': 'ri-home-4-line',
        'Application': 'ri-file-list-line',
        'Accidents': 'ri-car-crash-line',
        'Claim Management': 'ri-briefcase-line',
        'Salvages': 'ri-briefcase-line',
        'Bids': 'ri-coins-line'
      };
      return iconMap[module_name] || 'ri-user-line';
    },
    isActive(path) {
      return this.$route.path === path;
    }
  }
};
</script>

<style scoped>
.sidebar {
  background-color: #0e0e23;
  height: 100vh;
  width: 250px;
  position: fixed;
  left: 0;
  top: 0;
  padding: 16px 0;
  overflow-y: auto;
  z-index: 100;
}

.logo {
  padding: 0 24px;
  margin-bottom: 16px;
}

.title_logo {
  color: white;
  text-transform: capitalize;
  font-size: 1.25rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.separator {
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  margin: 0 24px 24px;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 12px 24px;
  margin: 4px 0;
  color: #ccc;
  text-decoration: none;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background-color: rgba(234, 237, 247, 0.1);
  color: white;
}

.nav-link.active {
  background-color: #eaedf7;
  color: #6259ca;
}

.nav-link.disabled {
  opacity: 0.5;
  pointer-events: none;
}

.icon-container {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
  flex-shrink: 0;
}

.icon-container.active-icon {
  background-color: #6259ca;
  color: white;
}

.link-name {
  margin-left: 12px;
  font-size: 0.875rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.link-name.active-text {
  color: #6259ca;
  font-weight: 500;
}

/* Responsive styles */
@media (max-width: 992px) {
  .sidebar {
    width: 80px;
    padding: 16px 8px;
  }
  
  .logo {
    padding: 0 8px;
    justify-content: center;
  }
  
  .title_logo {
    font-size: 0;
  }
  
  .title_logo:after {
    content: "Ins";
    font-size: 1rem;
  }
  
  .link-name {
    display: none;
  }
  
  .nav-link {
    justify-content: center;
    padding: 12px 8px;
  }
  
  .separator {
    margin: 0 8px 16px;
  }
}

@media (max-width: 576px) {
  .sidebar {
    width: 60px;
  }
  
  .icon-container {
    width: 28px;
    height: 28px;
  }
}
</style>