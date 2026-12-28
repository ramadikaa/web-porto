<template>
  <section class="px-3 sm:px-6 md:px-10 py-10 md:py-16 flex flex-col justify-center min-h-[calc(100vh-4.5rem)] gap-10 md:gap-14">
    <!-- Hero Section -->
    <div class="flex flex-col-reverse gap-8 items-center justify-center md:flex-row md:gap-12 lg:gap-16">
      <div class="space-y-3.5 text-center md:text-left max-w-xl">
        <p class="font-mono text-xs text-gray-400 tracking-wide">
          Bandung, ID · Intern at PVMBG (Kementerian ESDM)
        </p>

        <h1 class="text-4xl sm:text-5xl md:text-[3.5rem] font-bold text-white leading-[1.08] tracking-tight">
          Muhamad Ramadika
        </h1>

        <div class="py-0.5 min-h-[2rem] md:min-h-[2.25rem]">
          <TypeWriter
            :phrases="roles"
            :period="2000"
            class="text-base sm:text-xl md:text-2xl font-medium text-[#add8e6]"
          />
        </div>

        <p class="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
          Informatics Engineering graduate (S.Kom., Cumlaude) building ML pipelines, spatial data platforms, and web &amp; mobile applications.
        </p>

        <div class="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
          <ResumeButton :resume-path="resumePath" />
          <a
            href="#portfolio"
            class="inline-flex items-center gap-2 py-2 px-4 md:py-2.5 md:px-5 text-sm font-semibold rounded-lg bg-[#add8e6] text-[#0e1116] hover:bg-white transition-colors"
            @click.prevent="scrollToSection('portfolio')"
          >
            <span>View Projects</span>
            <i class="fas fa-arrow-right text-xs"></i>
          </a>
        </div>
      </div>

      <!-- Clean Profile Portrait (no rings, no floating chips) -->
      <div class="flex justify-center flex-shrink-0">
        <img
          alt="Muhamad Ramadika's profile picture"
          fetchpriority="high"
          width="300"
          height="300"
          decoding="async"
          class="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 object-cover rounded-full border border-[#2d313b]"
          src="/img/profile.png"
        >
      </div>
    </div>

    <!-- Clean Editorial Focus Columns (no boxy glow cards) -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-[#1e2026]">
      <div
        v-for="(item, idx) in focusAreas"
        :key="item.title"
        class="text-left space-y-1.5"
      >
        <div class="font-mono text-[11px] text-[#add8e6]/80">0{{ idx + 1 }}</div>
        <h3 class="text-sm sm:text-base font-semibold text-white">
          {{ item.title }}
        </h3>
        <p class="text-xs sm:text-sm text-gray-400 leading-relaxed">
          {{ item.desc }}
        </p>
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
        "AI & Machine Learning",
        "Data Engineering & Analytics",
        "Fullstack Web & Mobile",
        "Informatics Engineering Graduate"
      ],
      resumePath: '/CV%20M.RAMADIKA.pdf?v=20261224',
      focusAreas: [
        {
          title: 'AI & Machine Learning',
          desc: 'Deep learning experiments, tabular modeling, and Grad-CAM analysis on EEG signals.'
        },
        {
          title: 'Data Engineering & GIS',
          desc: 'Automated scraping, ETL pipelines, PostGIS databases, and operational dashboards.'
        },
        {
          title: 'Web & Mobile Engineering',
          desc: 'Frontend and backend systems built with Vue, React, FastAPI, Laravel, and Flutter.'
        }
      ]
    }
  },
  methods: {
    scrollToSection(id) {
      const el = document.getElementById(id)
      if (el) {
        el.classList.add('is-visible')
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }
})
</script>
