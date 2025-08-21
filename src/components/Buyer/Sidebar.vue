<template>
  <div class="sidebar">
    <!-- Logo -->
    <div class="logo">
      <p class="title_logo">Buyer Portal</p>
    </div>
    <div class="separator"></div>
    <nav>
      <!-- Home route (external link) -->
      <a href="/open-to-bid" class="nav-link home-link">
        <div class="icon-container">
          <i class="ri-home-2-line align-middle"></i>
        </div>
        <span class="link-name"> Open Bids </span>
      </a>

      <!-- Dashboard route -->
      <router-link
        to="/buyer/dashboard"
        class="nav-link"
        exact-active-class="active"
      >
        <div class="icon-container">
          <i class="ri-home-4-line align-middle"></i>
        </div>
        <span class="link-name"> Dashboard </span>
      </router-link>

      <!-- Purchases route -->
      <router-link
        to="/buyer/dashboard/bids"
        class="nav-link"
        exact-active-class="active"
      >
        <div class="icon-container">
          <i class="ri-shopping-bag-line align-middle"></i>
        </div>
        <span class="link-name"> My Bids </span>
      </router-link>

      <router-link
        to="/buyer/dashboard/purchases"
        class="nav-link"
        exact-active-class="active"
      >
        <div class="icon-container">
          <i class="ri-coins-line align-middle"></i>
        </div>
        <span class="link-name"> My Purchases </span>
      </router-link>
    </nav>
  </div>
</template>

<script>
export default {
  // No props needed for buyer version
};
</script>

<style scoped>
.sidebar {
  background-color: #0e0e23;
  height: 100vh;
  width: 250px; /* Fixed width for better control */
  left: 0;
  padding-top: 16px;
  padding-left: 16px;
  padding-right: 16px;
  position: fixed;
  overflow-y: auto; /* Add scroll if content is too long */
}

.logo {
  display: flex;
  align-items: center;
  height: 53px;
  z-index: 1;
  width: 100%;
  justify-content: center; /* Center logo text */
}

.title_logo {
  font-size: 1.25rem;
  color: white;
  text-transform: capitalize;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.separator {
  border-bottom: 1px solid white;
  width: 100%;
  margin: 16px 0;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 12px 8px;
  margin-bottom: 8px;
  border-radius: 8px;
  transition: background-color 0.3s, color 0.3s;
  color: #ccc;
  text-decoration: none;
  white-space: nowrap;
}

.nav-link:hover {
  background-color: #eaedf7;
  color: #1c3b8c;
}

.nav-link.active {
  background-color: #eaedf7;
  color: #6259ca;
}

.home-link {
  margin-bottom: 24px; /* Extra space to separate home link */
}

.home-link .icon-container {
  background-color: rgba(255, 255, 255, 0.1);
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
  flex-grow: 1;
  text-align: left;
  color: #ccc;
  transition: color 0.3s;
  overflow: hidden;
  text-overflow: ellipsis;
}

.link-name.active-text {
  color: #6259ca;
}

.nav-link:hover .link-name {
  color: #1c3b8c;
}

/* Responsive styles */
@media (max-width: 992px) {
  .sidebar {
    width: 80px;
    padding-left: 8px;
    padding-right: 8px;
  }

  .title_logo {
    font-size: 0; /* Hide text */
  }

  .title_logo:after {
    content: "BP";
    font-size: 1rem;
  }

  .link-name {
    display: none;
  }

  .nav-link {
    justify-content: center;
    padding: 12px 0;
  }

  .icon-container {
    margin: 0 auto;
  }
}

@media (max-width: 576px) {
  .sidebar {
    width: 60px;
  }

  .nav-link {
    padding: 10px 0;
  }

  .icon-container {
    width: 28px;
    height: 28px;
  }
}
</style>
