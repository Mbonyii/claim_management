<template>
  <div class="landing-page">
    <!-- Navigation -->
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
            <router-link to="/open-to-bid" class="nav-link">
              Open Bids
            </router-link>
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

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>Welcome to Salvage Portal</h1>
          <p class="subtitle">
            Your gateway to seamless sulvage purchasing experiences
          </p>
          <div class="cta-buttons">
            <router-link to="/buyer/register" class="btn btn-primary"
              >Get Started</router-link
            >
            <router-link to="/open-to-bid" class="btn btn-outline"
              >See More</router-link
            >
          </div>
        </div>
        <div class="hero-image">
          <img
            src="@/assets/images/landing/features/img-2.png"
            alt="Buyer portal illustration"
          />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <h2>Key Features</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <i class="ri-shopping-bag-line"></i>
            </div>
            <h3>Easy Biding</h3>
            <p>
              Streamlined process for all your biding needs with just a few
              clicks.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <i class="ri-shield-check-line"></i>
            </div>
            <h3>Secure Transactions</h3>
            <p>
              Bank-level security for all your purchases and personal
              information.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <i class="ri-history-line"></i>
            </div>
            <h3>Bid Tracking</h3>
            <p>
              Real-time updates on all your bids from bid to delivery.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <!-- <section class="testimonials">
      <div class="container">
        <h2>What Our Buyers Say</h2>
        <div class="testimonial-cards">
          <div class="testimonial-card">
            <div class="quote">
              "This portal has transformed how we do business. The purchasing
              process is now 50% faster!"
            </div>
            <div class="author">
              <div class="author-name">John Smith</div>
              <div class="author-title">Procurement Manager</div>
            </div>
          </div>
          <div class="testimonial-card">
            <div class="quote">
              "The intuitive interface makes it easy for our team to manage all
              our purchases in one place."
            </div>
            <div class="author">
              <div class="author-name">Sarah Johnson</div>
              <div class="author-title">Operations Director</div>
            </div>
          </div>
        </div>
      </div>
    </section> -->

    <!-- Call to Action -->
    <section class="cta">
      <div class="container">
        <h2>Ready to Get Started?</h2>
        <p>
          Join Other of buyers who have already simplified their biding
          process.
        </p>
        <router-link to="/buyer/register" class="btn btn-primary"
          >Create Free Account</router-link
        >
      </div>
    </section>

    <!-- Footer -->
    <div class="footer-wrapper">
      <div class="container footer-content">
        <div class="footer-logo">
          {{ isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal" }}
        </div>
        <div class="footer-links">
          <router-link to="/about">About Us</router-link>
          <router-link to="/contact">Contact</router-link>
          <router-link to="/privacy">Privacy Policy</router-link>
          <router-link to="/terms">Terms of Service</router-link>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; {{ new Date().getFullYear() }}
        {{ isBuyerLoggedIn ? "SalvagePortal" : "BuyerPortal" }}. All rights
        reserved.
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from "vue";

export default {
  name: "LandingPage",
  setup() {
    const isBuyerLoggedIn = computed(() => {
      return !!localStorage.getItem("buyer");
    });

    const handleLogout = () => {
      localStorage.removeItem("buyer");
      window.location.reload();
    };

    return {
      isBuyerLoggedIn,
      handleLogout,
    };
  },
};
</script>

<style scoped>
/* Base Styles */
.landing-page {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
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

.btn-outline {
  background-color: transparent;
  color: #6259ca;
  border: 2px solid #6259ca;
}

.btn-outline:hover {
  background-color: #6259ca;
  color: white;
}

/* Navigation */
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

/* Hero Section */
.hero {
  padding: 150px 0 80px;
  background: linear-gradient(135deg, #f8f9ff 0%, #eef0ff 100%);
}

.hero .container {
  display: flex;
  align-items: center;
  gap: 40px;
}

.hero-content {
  flex: 1;
}

.hero-image {
  flex: 1;
}

.hero-image img {
  max-width: 100%;
  height: auto;
}

.hero h1 {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #222;
}

.hero .subtitle {
  font-size: 20px;
  color: #555;
  margin-bottom: 30px;
}

.cta-buttons {
  display: flex;
  gap: 15px;
}

/* Features Section */
.features {
  padding: 80px 0;
}

.features h2 {
  text-align: center;
  font-size: 36px;
  margin-bottom: 50px;
  color: #222;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.feature-card {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  width: 60px;
  height: 60px;
  background-color: #f0f0ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: #6259ca;
  font-size: 24px;
}

.feature-card h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #333;
}

.feature-card p {
  color: #666;
}

/* Testimonials */
.testimonials {
  padding: 80px 0;
  background-color: #f8f9ff;
}

.testimonials h2 {
  text-align: center;
  font-size: 36px;
  margin-bottom: 50px;
  color: #222;
}

.testimonial-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.testimonial-card {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.quote {
  font-size: 18px;
  font-style: italic;
  color: #444;
  margin-bottom: 20px;
}

.author-name {
  font-weight: 600;
  color: #333;
}

.author-title {
  color: #666;
  font-size: 14px;
}

/* CTA Section */
.cta {
  padding: 80px 0;
  text-align: center;
  background: linear-gradient(135deg, #6259ca 0%, #7a73d8 100%);
  color: white;
}

.cta h2 {
  font-size: 36px;
  margin-bottom: 20px;
}

.cta p {
  font-size: 18px;
  margin-bottom: 30px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.copyright {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #444;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero .container {
    flex-direction: column;
    text-align: center;
  }

  .cta-buttons {
    justify-content: center;
  }

  .hero h1 {
    font-size: 36px;
  }

  .hero .subtitle {
    font-size: 18px;
  }

  .features-grid,
  .testimonial-cards {
    grid-template-columns: 1fr;
  }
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

.footer-wrapper {
  width: 100%;
  background-color: #222;
  color: #aaa;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 50px 20px 20px;
}

.footer-links a {
  color: #aaa;
  margin-left: 15px;
  text-decoration: none;
}

.footer-links a:hover {
  color: #fff;
}
.footer-logo {
  font-size: 24px;
  font-weight: 700;
  color: white;
  margin-bottom: 15px;
}

.footer-bottom {
  text-align: center;
  padding: 10px;
  font-size: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
