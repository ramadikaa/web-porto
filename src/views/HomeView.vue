<template>
  <section class="px-5 md:px-10 py-6 flex flex-col justify-center min-h-[calc(100vh-11rem)] gap-10 md:gap-12">
    <!-- Hero Section -->
    <div class="flex flex-col-reverse gap-8 items-center justify-center md:flex-row md:gap-16">
      <div class="space-y-3 text-center md:text-left max-w-xl">
        <p class="text-blue-200 text-sm md:text-base animate-fade-up">Hello World, I'm</p>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight animate-fade-up">
          Muhamad Ramadika
        </h1>
        <div class="py-1 min-h-[2.25rem]">
          <TypeWriter
            :phrases="roles"
            :period="2000"
            class="text-lg sm:text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-blue-400 animate-fade-up"
          />
        </div>
        <p class="text-gray-300 text-sm md:text-base leading-relaxed animate-fade-up">
          Informatics Engineering graduate (S.Kom., Cumlaude) focused on AI/ML, data engineering, and fullstack development.
          <span class="wave" role="img" aria-label="Waving hand emoji">👋🏼</span>
        </p>

        <div class="pt-4 flex flex-wrap items-center justify-center md:justify-start gap-3 animate-fade-bot">
          <ResumeButton :resume-path="resumePath" />
          <router-link
            to="/portfolio"
            class="inline-flex items-center gap-2 py-2 px-4 md:py-2.5 md:px-5 text-sm font-medium rounded-lg bg-[#add8e6] text-[#101318] hover:bg-white transition-colors"
          >
            <span>View Projects</span>
            <i class="fas fa-arrow-right text-xs"></i>
          </router-link>
        </div>
      </div>

      <div class="flex justify-center flex-shrink-0 animate-fade-right">
        <img
          alt="Muhamad Ramadika's profile picture"
          fetchpriority="high"
          width="320"
          height="320"
          decoding="async"
          class="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 object-cover rounded-full border-2 border-blue-200/30 profile-picture"
          src="/img/profile.png"
        >
      </div>
    </div>

    <!-- Stats / Highlight Strip -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5 max-w-5xl w-full mx-auto animate-fade-up stats-strip">
      <div
        v-for="stat in highlights"
        :key="stat.label"
        class="rounded-2xl bg-[#1a1a1d]/90 border border-[#343438] hover:border-blue-200/40 px-4 py-4 md:px-6 md:py-5 text-center transition-all hover:-translate-y-1"
      >
        <div class="text-xl sm:text-2xl md:text-3xl font-bold text-[#add8e6] tracking-tight">
          {{ stat.value }}
        </div>
        <div class="text-xs sm:text-sm font-medium text-white mt-1">
          {{ stat.label }}
        </div>
        <div class="text-[11px] text-gray-400 mt-0.5">
          {{ stat.sub }}
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { defineComponent } from 'vue'
import TypeWriter from '../components/TypeWriter.vue'
import ResumeButton from '../components/ResumeButton.vue'

export default defineComponent({
  name: 'HomeView',
  components: {
    TypeWriter,
    ResumeButton
  },
  data() {
    return {
      roles: [
        "AI & Machine Learning Enthusiast",
        "Data Engineering & Analytics",
        "Fullstack Developer",
        "Informatics Engineering Graduate",
        "IT Enthusiast"
      ],
      resumePath: '/CV%20M.RAMADIKA.pdf?v=20261224',
      highlights: [
        { value: '3.75 / 4.00', label: 'GPA · Cumlaude', sub: 'ITENAS Bandung' },
        { value: '10+', label: 'Technical Projects', sub: 'AI, Data, Web & Mobile' },
        { value: '2+ yrs', label: 'Leadership', sub: 'Chairman of HMIF 2025' },
        { value: 'PVMBG', label: 'ESDM Internship', sub: 'Data & Infrastructure' }
      ]
    }
  }
})
</script>

<style scoped>
.profile-picture {
  --profile-shadow-color: rgba(173, 216, 230, 0.45);
  box-shadow: 0 0 clamp(20px, 4vw, 38px) -4px var(--profile-shadow-color);
}

.wave {
  animation: wave-animation 2.5s infinite;
  transform-origin: 70% 70%;
  display: inline-block;
}

@keyframes wave-animation {
  0% { transform: rotate(0deg); }
  10% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  30% { transform: rotate(14deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
  60%, 100% { transform: rotate(0deg); }
}

.animate-fade-up {
  animation: fadeUp 0.5s ease-out 200ms forwards;
  opacity: 0;
}

.stats-strip {
  animation-delay: 420ms;
}

.animate-fade-right {
  animation: fadeRight 0.6s ease-out 250ms forwards;
  opacity: 0;
}

.animate-fade-bot {
  animation: fadeBot 0.5s ease-out 350ms forwards;
  opacity: 0;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeRight {
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeBot {
  from {
    opacity: 0;
    transform: translateY(-16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animate-fade-up,
  .animate-fade-right,
  .animate-fade-bot,
  .wave {
    animation: none;
    opacity: 1;
  }
}
</style>
