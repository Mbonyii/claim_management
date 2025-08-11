<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-logo">
          {{ portalName }}
        </div>
        <div class="footer-links">
          <router-link to="/about">About Us</router-link>
          <router-link to="/contact">Contact</router-link>
          <router-link to="/privacy">Privacy Policy</router-link>
          <router-link to="/terms">Terms of Service</router-link>
        </div>
      </div>
      <div class="copyright">
        &copy; {{ currentYear }} {{ portalName }}. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script>
import { computed } from "vue";

export default {
  name: "AppFooter",
  props: {
    isBuyerLoggedIn: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    const currentYear = new Date().getFullYear();
    const portalName = computed(() =>
      props.isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal"
    );

    return {
      currentYear,
      portalName,
    };
  },
};
</script>

<style scoped>
.footer {
  padding: 50px 0 20px;
  background-color: #222;
  color: #aaa;
  width: 100%;
  margin: 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
}

.footer-logo {
  font-size: 24px;
  font-weight: 700;
  color: white;
  margin-bottom: 15px;
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  color: #aaa;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: white;
}

.copyright {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #444;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }

  .footer-links {
    flex-direction: column;
    gap: 10px;
  }
}
</style>