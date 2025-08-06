<template>
<div class="sidebar">
    <!-- Logo -->
    <div class="logo" style="width:600px;">
      <p class="title_logo" style=" color: white; text-transform: capitalize">
        Buyer Portal
      </p>
    </div>
    <div class="separator"></div>
    <nav>
      <!-- Dashboard route -->
      <router-link 
        to="/buyer/dashboard" 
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

      <!-- Purchases route -->
      <router-link
        to="/buyer/dashboard/purchases"
        class="nav-link"
        exact-active-class="active"
      >
        <div class="icon-container">
          <i class="ri-shopping-bag-line align-middle"></i>
        </div>
        <span class="link-name">
          My Purchases
        </span>
      </router-link>

      <!-- Profile route -->
      <router-link
        to="/buyer/dashboard/profile"
        class="nav-link"
        exact-active-class="active"
      >
        <div class="icon-container">
          <i class="ri-user-2-line align-middle"></i>
        </div>
        <span class="link-name">
          Profile
        </span>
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
/* Same styles as original */
.sidebar {
  background-color: #0e0e23;
  height: 100vh;
  width: 20%;
  left: 0;
  padding-top: 16px;
  padding-left: 24px;
  position: fixed;
}

.logo {
  display: flex;
  align-items: center;
  height:53px;
  z-index:1;
}

.title_logo{
  font-size: clamp(2vw,20px,3rem);
}

.separator {
  border-bottom: 1px solid white;
  width: 100%;
  margin-bottom:30px;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 8px;
  margin-bottom: 16px;
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
  transition: background-color 0.3s, color 0.3s;
  color: #ccc;
}

.nav-link:hover {
  background-color: #eaedf7;
  color: #1c3b8c;
}

.nav-link.active {
  background-color: #eaedf7;
  color: white;
}

.icon-container {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.icon-container.active-icon {
  background-color: #6259ca;
}

.link-name {
  margin-left: 8px;
  flex-grow: 1;
  text-align: left;
  color: #ccc;
}

.link-name.active-text {
  color:#6259ca;
}

.nav-link.active {
  background-color: #eaedf7;
  color:#6259ca;
}

.icon-container.active-icon {
  background-color: #6259ca;
  color:white;
}

.link-name.active-text {
  color: #6259ca;
}

.link-name:hover { 
  color: #6259ca;
}

@media (max-width:730px) {
  .link-name{
    display: none;
  }
}

@media(max-width:680px){
.title_logo{
  font-size: 14px;
}
}
</style>