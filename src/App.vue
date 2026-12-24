<template>
  <div class="min-h-screen flex flex-col relative">
    <!-- Speed Insights Component -->
    <SpeedInsights />

    <header class="fixed top-0 left-0 right-0 z-[100] w-full bg-[#121212]/95 backdrop-blur-md border-b border-[#2a2a2d]">
      <nav class="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between">
        <button @click="redirectToHome" class="flex items-center">
          <span class="self-center text-lg md:text-xl text-[#add8e6] font-semibold whitespace-nowrap hover:text-blue-100 transition-colors">
            Ramadika();
          </span>
        </button>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex justify-center items-center" id="desktop-menu">
          <ul class="flex flex-row space-x-8 text-sm font-medium">
            <li>
              <router-link to="/" class="nav-link" aria-current="page">Home</router-link>
            </li>
            <li>
              <router-link to="/about" class="nav-link">About</router-link>
            </li>
            <li>
              <router-link to="/portfolio" class="nav-link">Project</router-link>
            </li>
            <li>
              <router-link to="/certificate" class="nav-link">Certificate</router-link>
            </li>
            <li>
              <router-link to="/contact" class="nav-link">Contact</router-link>
            </li>
          </ul>
        </div>

        <!-- Right Actions -->
        <div class="flex items-center gap-2.5">
          <a
            href="https://www.linkedin.com/in/muhamad-ramadika-ardiansyah-s-kom-10249b27b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            class="w-9 h-9 rounded-lg border border-[#383838] bg-[#1e1e1f] flex items-center justify-center text-gray-200 hover:text-[#add8e6] hover:border-[#add8e6] transition-colors"
          >
            <i class="fab fa-linkedin-in text-base"></i>
          </a>

          <!-- Mobile Menu Toggle -->
          <button
            type="button"
            class="md:hidden w-9 h-9 rounded-lg border border-[#383838] bg-[#1e1e1f] flex items-center justify-center text-gray-200 hover:text-[#add8e6] hover:border-[#add8e6] transition-colors"
            aria-label="Toggle navigation menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <i :class="mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'" class="text-base"></i>
          </button>
        </div>
      </nav>

      <!-- Mobile Dropdown Menu -->
      <transition name="slide-down">
        <div
          v-show="mobileMenuOpen"
          class="md:hidden w-full bg-[#161618] backdrop-blur-md border-t border-[#2a2a2d] px-5 py-3 shadow-2xl"
        >
          <ul class="flex flex-col gap-1 text-sm font-medium">
            <li v-for="link in navLinks" :key="link.to">
              <router-link
                :to="link.to"
                class="mobile-nav-link block w-full text-left px-4 py-2.5 rounded-lg"
                @click="mobileMenuOpen = false"
              >
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </div>
      </transition>
    </header>

    <main class="max-w-7xl w-full mx-auto flex-1 pt-20 md:pt-24 pb-10">
      <router-view />
    </main>

    <!-- Compact Footer -->
    <footer class="border-t border-[#222225] bg-[#101012]/80">
      <div class="max-w-7xl mx-auto px-5 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <div class="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <span class="text-[#add8e6] font-semibold">Ramadika();</span>
          <span class="hidden sm:inline text-[#383838]">|</span>
          <span>© {{ currentYear }} Muhamad Ramadika Ardiansyah</span>
        </div>

        <div class="flex items-center gap-4">
          <a
            href="mailto:muhamadramadika3@gmail.com"
            aria-label="Email"
            class="hover:text-[#add8e6] transition-colors"
          >
            <i class="fas fa-envelope text-sm"></i>
          </a>
          <a
            href="https://github.com/ramadikaa"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            class="hover:text-[#add8e6] transition-colors"
          >
            <i class="fab fa-github text-sm"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/muhamad-ramadika-ardiansyah-s-kom-10249b27b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            class="hover:text-[#add8e6] transition-colors"
          >
            <i class="fab fa-linkedin-in text-sm"></i>
          </a>
        </div>
      </div>
    </footer>

    <!-- Back to Top Button -->
    <transition name="fade-btn">
      <button
        v-show="showBackToTop"
        type="button"
        aria-label="Back to top"
        title="Back to top"
        class="fixed bottom-6 right-5 z-[95] w-10 h-10 rounded-full bg-[#1e1e1f]/95 border border-[#383838] text-[#add8e6] shadow-lg backdrop-blur-md hover:bg-[#add8e6] hover:text-[#101318] hover:border-[#add8e6] transition-colors flex items-center justify-center"
        @click="scrollToTop"
      >
        <i class="fas fa-arrow-up text-xs"></i>
      </button>
    </transition>
  </div>
</template>

<script>
import { SpeedInsights } from "@vercel/speed-insights/vue";

export default {
  components: {
    SpeedInsights,
  },
  data() {
    return {
      mobileMenuOpen: false,
      showBackToTop: false,
      currentYear: new Date().getFullYear(),
      navLinks: [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About' },
        { to: '/portfolio', label: 'Project' },
        { to: '/certificate', label: 'Certificate' },
        { to: '/contact', label: 'Contact' },
      ],
    };
  },
  watch: {
    $route() {
      this.mobileMenuOpen = false;
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true });
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    redirectToHome() {
      this.mobileMenuOpen = false;
      this.$router.push('/');
    },
    handleScroll() {
      this.showBackToTop = window.scrollY > 320;
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  },
};
</script>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: hsl(240, 1%, 17%);
  border-radius: 5px;
}

::-webkit-scrollbar-thumb {
  background: #add8e6;
  border-radius: 5px;
}

body {
  font-family: 'Poppins', sans-serif;
  background: hsl(0, 0%, 7%);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #f1f5f9;
  min-height: 100vh;
  overflow-x: hidden;
  overflow-y: scroll;
}

.nav-link {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  font-weight: 500;
  color: #9ca3af;
  transition: color 0.25s ease;
}

.nav-link:hover {
  color: #ffffff;
}

.nav-link.router-link-exact-active {
  color: #ffffff;
}

.nav-link.router-link-exact-active::after {
  display: block;
  content: "";
  margin-top: 4px;
  width: 100%;
  height: 3px;
  border-radius: 9999px;
  background-color: #add8e6;
}

.mobile-nav-link {
  color: #d1d5db;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.mobile-nav-link:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.05);
}

.mobile-nav-link.router-link-exact-active {
  color: #add8e6;
  background-color: rgba(173, 216, 230, 0.12);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-btn-enter-active,
.fade-btn-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-btn-enter-from,
.fade-btn-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.fadein-bot {
  opacity: 0;
  animation: fadeInBot 0.5s ease-out forwards;
}

@keyframes fadeInBot {
  from {
    opacity: 0;
    transform: translateY(-12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fadein-up {
  opacity: 0;
  animation: fadeInUp 0.5s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fadein-bot,
  .fadein-up {
    animation: none;
    opacity: 1;
  }
}
</style>
