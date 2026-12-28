<template>
  <div class="min-h-screen flex flex-col relative isolate">
    <!-- Speed Insights Component -->
    <SpeedInsights />

    <!-- Subtle single top wash (no orbs, no busy grid) -->
    <div class="fixed inset-0 -z-10 pointer-events-none top-wash" aria-hidden="true"></div>

    <!-- Fixed Header -->
    <header class="fixed top-0 left-0 right-0 z-[100] w-full bg-[#0e0f12]/90 backdrop-blur-md border-b border-[#22242a]">
      <nav class="max-w-7xl mx-auto px-3 sm:px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between">
        <a href="#home" class="flex items-center" @click.prevent="scrollToSection('home')">
          <span class="font-mono self-center text-base sm:text-lg text-[#add8e6] font-semibold whitespace-nowrap tracking-tight hover:text-white transition-colors">
            Ramadika();
          </span>
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex justify-center items-center" id="desktop-menu">
          <ul class="flex flex-row space-x-8 text-sm font-medium">
            <li v-for="link in navLinks" :key="link.id">
              <a
                :href="'#' + link.id"
                class="nav-link"
                :class="{ 'is-active': activeSection === link.id }"
                @click.prevent="scrollToSection(link.id)"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Right Actions -->
        <div class="flex items-center gap-2">
          <a
            href="https://www.linkedin.com/in/muhamad-ramadika-ardiansyah-s-kom-10249b27b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            class="w-9 h-9 rounded-lg border border-[#2a2d35] bg-[#15161a] flex items-center justify-center text-gray-300 hover:text-white hover:border-[#add8e6]/60 transition-colors"
          >
            <i class="fab fa-linkedin-in text-base"></i>
          </a>

          <!-- Mobile Menu Toggle -->
          <button
            type="button"
            class="md:hidden w-9 h-9 rounded-lg border border-[#2a2d35] bg-[#15161a] flex items-center justify-center text-gray-300 hover:text-white hover:border-[#add8e6]/60 transition-colors"
            aria-label="Toggle navigation menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <i :class="mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'" class="text-base"></i>
          </button>
        </div>
      </nav>

      <!-- Scroll Progress Bar -->
      <div class="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          class="h-full bg-[#add8e6] transition-[width] duration-75 ease-out"
          :style="{ width: scrollProgress + '%' }"
        ></div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <transition name="slide-down">
        <div
          v-show="mobileMenuOpen"
          class="md:hidden w-full bg-[#131418] border-t border-[#22242a] px-3 py-3 shadow-2xl"
        >
          <ul class="flex flex-col gap-1 text-sm font-medium">
            <li v-for="(link, idx) in navLinks" :key="link.id">
              <a
                :href="'#' + link.id"
                class="mobile-nav-link flex items-center justify-between w-full text-left px-4 py-2.5 rounded-lg"
                :class="{ 'is-active': activeSection === link.id }"
                @click.prevent="scrollToSection(link.id)"
              >
                <span>{{ link.label }}</span>
                <span class="font-mono text-[11px] opacity-45">0{{ idx + 1 }}</span>
              </a>
            </li>
          </ul>
        </div>
      </transition>
    </header>

    <!-- One-Page Continuous Scroll Layout -->
    <main class="max-w-7xl w-full mx-auto flex-1 pt-16 md:pt-[72px]">
      <section id="home" class="scroll-mt-16 md:scroll-mt-[72px]">
        <HomeView />
      </section>

      <section id="about" class="scroll-mt-16 md:scroll-mt-[72px] border-t border-[#1e2026] reveal">
        <AboutView />
      </section>

      <section id="portfolio" class="scroll-mt-16 md:scroll-mt-[72px] border-t border-[#1e2026] reveal">
        <PortfolioView />
      </section>

      <section id="certificate" class="scroll-mt-16 md:scroll-mt-[72px] border-t border-[#1e2026] reveal">
        <CertificateView />
      </section>

      <section id="contact" class="scroll-mt-16 md:scroll-mt-[72px] border-t border-[#1e2026] reveal">
        <ContactView />
      </section>
    </main>

    <!-- Footer -->
    <footer class="border-t border-[#1e2026] bg-[#0c0d10]">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <div class="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <span class="font-mono text-[#add8e6] font-semibold">Ramadika();</span>
          <span class="hidden sm:inline text-[#2a2d35]">|</span>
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
        class="fixed bottom-5 right-4 z-[95] w-10 h-10 rounded-full bg-[#15161a] border border-[#2a2d35] text-gray-200 hover:text-[#add8e6] hover:border-[#add8e6]/60 transition-colors flex items-center justify-center"
        @click="scrollToSection('home')"
      >
        <i class="fas fa-arrow-up text-xs"></i>
      </button>
    </transition>
  </div>
</template>

<script>
import { SpeedInsights } from "@vercel/speed-insights/vue";
import HomeView from "./views/HomeView.vue";
import AboutView from "./views/AboutView.vue";
import PortfolioView from "./views/PortfolioView.vue";
import CertificateView from "./views/CertificateView.vue";
import ContactView from "./views/ContactView.vue";

export default {
  components: {
    SpeedInsights,
    HomeView,
    AboutView,
    PortfolioView,
    CertificateView,
    ContactView,
  },
  data() {
    return {
      mobileMenuOpen: false,
      showBackToTop: false,
      scrollProgress: 0,
      activeSection: 'home',
      currentYear: new Date().getFullYear(),
      revealObserver: null,
      navLinks: [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'portfolio', label: 'Project' },
        { id: 'certificate', label: 'Certificate' },
        { id: 'contact', label: 'Contact' },
      ],
    };
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true });
    document.title = 'Muhamad Ramadika - Portfolio';
    this.setupScrollReveal();

    const hash = window.location.hash.replace('#', '');
    if (hash && this.navLinks.some(link => link.id === hash)) {
      this.$nextTick(() => {
        setTimeout(() => this.scrollToSection(hash, false), 150);
      });
    } else {
      this.handleScroll();
    }
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
    if (this.revealObserver) {
      this.revealObserver.disconnect();
    }
  },
  methods: {
    setupScrollReveal() {
      const elements = document.querySelectorAll('.reveal');
      if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elements.forEach(el => el.classList.add('is-visible'));
        return;
      }

      this.revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              this.revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
      );

      elements.forEach(el => this.revealObserver.observe(el));
    },
    scrollToSection(id, updateHash = true) {
      this.mobileMenuOpen = false;
      const el = document.getElementById(id);
      if (el) {
        el.classList.add('is-visible');
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        this.activeSection = id;
        if (updateHash && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', id === 'home' ? '/' : '#' + id);
        }
      }
    },
    handleScroll() {
      const scrollY = window.scrollY;
      this.showBackToTop = scrollY > 320;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      this.scrollProgress = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));

      const trigger = scrollY + 140;
      let current = 'home';

      for (const link of this.navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= trigger) {
          current = link.id;
        }
      }

      const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        current = 'contact';
      }

      this.activeSection = current;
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

html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #141519;
}

::-webkit-scrollbar-thumb {
  background: rgba(173, 216, 230, 0.45);
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #add8e6;
}

body {
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  background-color: #0e0f12;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #f1f5f9;
  min-height: 100vh;
  overflow-x: hidden;
  overflow-y: scroll;
}

h1, h2, h3, h4 {
  font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
}

.font-mono {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
}

/* Single calm top radial wash */
.top-wash {
  background: radial-gradient(ellipse 70% 42% at 50% 0%, rgba(173, 216, 230, 0.06), transparent 72%);
}

/* Scroll Reveal */
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Plain editorial section eyebrow (no pill/box) */
.section-eyebrow {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #add8e6;
}

/* Nav Link Styles */
.nav-link {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  font-weight: 500;
  color: #9ca3af;
  transition: color 0.2s ease;
}

.nav-link:hover,
.nav-link.is-active {
  color: #ffffff;
}

.nav-link::after {
  display: block;
  content: "";
  margin-top: 4px;
  width: 0;
  height: 2px;
  border-radius: 9999px;
  background-color: #add8e6;
  transition: width 0.22s ease;
}

.nav-link.is-active::after {
  width: 100%;
}

.mobile-nav-link {
  color: #d1d5db;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.mobile-nav-link:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.04);
}

.mobile-nav-link.is-active {
  color: #add8e6;
  background-color: rgba(173, 216, 230, 0.08);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.fade-btn-enter-active,
.fade-btn-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.fade-btn-enter-from,
.fade-btn-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

.fadein-bot {
  opacity: 0;
  animation: fadeInBot 0.45s ease-out forwards;
}

@keyframes fadeInBot {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fadein-up {
  opacity: 0;
  animation: fadeInUp 0.45s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .fadein-bot,
  .fadein-up {
    animation: none;
    opacity: 1;
  }
}
</style>
