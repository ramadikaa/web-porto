<template>
  <div class="min-h-screen flex flex-col relative">
    <!-- Speed Insights Component -->
    <SpeedInsights />

    <header class="fixed top-0 left-0 right-0 z-[98] w-full backdrop-blur-md bg-[#121212]/80 border-b border-[#242426]/60">
      <nav class="max-w-7xl mx-auto px-5 md:px-10 py-4 md:py-5 flex items-center justify-between">
        <button @click="redirectToHome" class="flex items-center">
          <span class="self-center text-lg md:text-xl text-[#add8e6] font-semibold whitespace-nowrap hover:text-blue-100 transition-colors">
            Ramadika();
          </span>
        </button>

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

        <div class="flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/muhamad-ramadika-10249b27b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            class="w-9 h-9 rounded-lg border border-[#383838] bg-[#1e1e1f] flex items-center justify-center text-gray-200 hover:text-[#add8e6] hover:border-[#add8e6] transition-colors"
          >
            <i class="fab fa-linkedin-in text-base"></i>
          </a>
        </div>
      </nav>
    </header>

    <main class="max-w-7xl w-full mx-auto flex-1 pt-20 md:pt-24 pb-24 md:pb-10">
      <router-view />
    </main>

    <!-- Mobile Bottom Navigation -->
    <footer class="block md:hidden fixed bottom-0 left-0 right-0 z-[98] rounded-t-2xl border-t border-[#383838] bg-[#121212]/90 backdrop-blur-md">
      <nav class="flex justify-around items-center py-3 px-2 text-xs font-medium">
        <router-link to="/" class="mobile-nav-link">Home</router-link>
        <router-link to="/about" class="mobile-nav-link">About</router-link>
        <router-link to="/portfolio" class="mobile-nav-link">Project</router-link>
        <router-link to="/certificate" class="mobile-nav-link">Certificate</router-link>
        <router-link to="/contact" class="mobile-nav-link">Contact</router-link>
      </nav>
    </footer>
  </div>
</template>

<script>
import { SpeedInsights } from "@vercel/speed-insights/vue";

export default {
  components: {
    SpeedInsights,
  },
  methods: {
    redirectToHome() {
      this.$router.push('/');
    },
  },
};
</script>

<style>
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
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
  color: #9ca3af;
  padding: 4px 8px;
  border-radius: 8px;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.mobile-nav-link.router-link-exact-active {
  color: #add8e6;
  background-color: rgba(173, 216, 230, 0.12);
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
