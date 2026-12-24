<template>
  <div class="px-5 md:px-10 py-6 text-left text-blue-50">
    <article data-page="portfolio">
      <!-- Editorial Header -->
      <header class="mb-8 md:mb-10 flex flex-col items-center text-center gap-3 fadein-bot">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium tracking-widest uppercase text-blue-200 bg-blue-200/10 border border-blue-200/25">
          <span class="w-1.5 h-1.5 rounded-full bg-[#add8e6]"></span>
          Selected Work · {{ items.length }} Projects
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Projects Showcase
        </h2>
        <p class="max-w-xl text-sm md:text-base text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-blue-300">
          A curated mix of AI research, data dashboards, web platforms, and mobile apps I've built.
        </p>

        <!-- Category Filter Pills -->
        <div class="flex flex-wrap justify-center gap-2 mt-3" role="tablist" aria-label="Filter projects by category">
          <button
            v-for="cat in categories"
            :key="cat.key"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat.key"
            class="filter-pill px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-2"
            :class="activeCategory === cat.key
              ? 'bg-[#add8e6] text-[#101318] shadow-lg shadow-[#add8e6]/15'
              : 'bg-[#1e1e1f] text-gray-300 border border-[#383838] hover:border-blue-200/50 hover:text-white'"
            @click="activeCategory = cat.key"
          >
            <span>{{ cat.label }}</span>
            <span
              class="text-[11px] px-1.5 py-0.5 rounded-full leading-none"
              :class="activeCategory === cat.key ? 'bg-[#101318]/15 text-[#101318]' : 'bg-white/5 text-gray-400'"
            >
              {{ getCategoryCount(cat.key) }}
            </span>
          </button>
        </div>
      </header>

      <!-- Featured Hero Spotlight (EEG Final Year Project) -->
      <section v-if="featuredItem" class="mb-6 md:mb-8 fade-zoom-in">
        <div
          class="featured-card group relative rounded-2xl overflow-hidden bg-[#1a1a1d] border border-[#383838] hover:border-[#add8e6]/50 cursor-pointer grid grid-cols-1 lg:grid-cols-12"
          @click="openModal(featuredItem)"
        >
          <!-- Visual Side -->
          <div
            class="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden flex items-center justify-center"
            :class="featuredItem.imageBg || 'bg-white'"
          >
            <img
              :src="resolveImage(featuredItem.imageUrl)"
              :alt="featuredItem.name"
              loading="eager"
              decoding="async"
              class="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
              :class="featuredItem.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'"
            />
            <div
              v-if="featuredItem.imageFit !== 'contain'"
              class="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#1a1a1d] to-transparent"
            ></div>
            <div
              v-if="featuredItem.imageFit !== 'contain'"
              class="lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1a1a1d] to-transparent"
            ></div>

            <div class="absolute top-3.5 right-3.5 flex items-center gap-2">
              <span class="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#101318]/90 backdrop-blur-md text-[#add8e6] border border-[#add8e6]/40 shadow">
                <i class="fas fa-star mr-1 text-[10px]"></i> Featured · Final Year Project
              </span>
            </div>
          </div>

          <!-- Narrative Side -->
          <div class="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
                <span>01 / {{ featuredItem.categoryLabel }}</span>
                <span class="text-blue-200/90">Research Thesis</span>
              </div>

              <h3 class="text-xl md:text-2xl font-bold text-white leading-snug group-hover:text-[#add8e6] transition-colors">
                {{ featuredItem.name }}
              </h3>

              <p class="text-xs sm:text-sm text-gray-300 leading-relaxed mt-3 line-clamp-4">
                {{ featuredItem.status }}
              </p>

              <!-- Key Metrics -->
              <div v-if="featuredItem.highlights" class="grid grid-cols-2 gap-2.5 mt-5">
                <div
                  v-for="metric in featuredItem.highlights"
                  :key="metric.label"
                  class="rounded-xl bg-[#121214] border border-[#2d2d32] px-3 py-2"
                >
                  <div class="text-sm md:text-base font-bold text-[#add8e6]">{{ metric.value }}</div>
                  <div class="text-[11px] text-gray-400">{{ metric.label }}</div>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#2f2f33]">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="t in featuredItem.techList"
                  :key="t"
                  class="px-2.5 py-1 rounded-md text-[11px] font-medium bg-blue-200/10 text-blue-200 border border-blue-200/20"
                >
                  {{ t }}
                </span>
              </div>

              <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#add8e6] transition-colors">
                View Details <i class="fas fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"></i>
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Dynamic Bento Showcase Grid -->
      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 md:gap-6">
        <div
          v-for="(item, index) in bentoItems"
          :key="item.id"
          class="bento-item group relative rounded-2xl overflow-hidden bg-[#1a1a1d] border border-[#343438] hover:border-[#add8e6]/45 cursor-pointer flex flex-col"
          :class="getBentoSpan(index)"
          @click="openModal(item)"
        >
          <!-- Image Area -->
          <div
            class="relative overflow-hidden flex-shrink-0 flex items-center justify-center"
            :class="[
              getImageHeightClass(index),
              item.imageBg || 'bg-[#121214]'
            ]"
          >
            <img
              :src="resolveImage(item.imageUrl)"
              :alt="item.name"
              loading="lazy"
              decoding="async"
              class="w-full h-full transition-transform duration-500 group-hover:scale-105"
              :class="item.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover'"
            />

            <!-- Subtle Bottom Vignette (only for cover images) -->
            <div
              v-if="item.imageFit !== 'contain'"
              class="absolute inset-0 bg-gradient-to-t from-[#1a1a1d]/80 via-transparent to-[#101318]/25 pointer-events-none"
            ></div>

            <!-- Floating Top Badges -->
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#101318]/80 backdrop-blur-md text-blue-100 border border-white/10">
                {{ item.categoryLabel }}
              </span>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-mono text-gray-200 bg-[#101318]/75 backdrop-blur-md border border-white/10">
                {{ String(item.order).padStart(2, '0') }}
              </span>
            </div>

            <!-- Floating Live Demo Pill -->
            <a
              v-if="item.demo"
              :href="item.demo"
              target="_blank"
              rel="noreferrer"
              class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#add8e6] text-[#101318] shadow-lg hover:bg-white transition-colors"
              @click.stop
            >
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-pulse"></span>
              Live Demo
            </a>
          </div>

          <!-- Content Area -->
          <div class="p-5 md:p-6 flex flex-col flex-grow gap-2.5">
            <h3 class="text-base md:text-lg font-semibold text-white leading-snug group-hover:text-[#add8e6] transition-colors">
              {{ item.name }}
            </h3>

            <p class="text-xs sm:text-sm text-[#c1c1c1] leading-relaxed line-clamp-3">
              {{ item.status }}
            </p>

            <!-- Footer: Tech Pills + Links -->
            <div class="mt-auto pt-4 flex items-end justify-between gap-3 border-t border-[#2c2c30]">
              <div class="flex flex-wrap gap-1.5 min-w-0">
                <span
                  v-for="t in item.techList.slice(0, 3)"
                  :key="t"
                  class="px-2 py-0.5 rounded-md text-[11px] font-medium bg-blue-200/10 text-blue-200 border border-blue-200/20"
                >
                  {{ t }}
                </span>
                <span
                  v-if="item.techList.length > 3"
                  class="px-2 py-0.5 rounded-md text-[11px] text-gray-400 bg-white/5"
                >
                  +{{ item.techList.length - 3 }}
                </span>
              </div>

              <div class="flex items-center gap-2 flex-shrink-0">
                <a
                  v-if="item.github"
                  :href="item.github"
                  target="_blank"
                  rel="noreferrer"
                  :title="item.linkType === 'colab' ? 'Open in Google Colab' : 'View repository'"
                  class="w-8 h-8 rounded-lg bg-white/5 border border-[#383838] flex items-center justify-center text-gray-300 hover:text-[#add8e6] hover:border-[#add8e6]/60 transition-colors"
                  @click.stop
                >
                  <i :class="item.linkType === 'colab' ? 'fas fa-flask text-xs' : 'fab fa-github text-sm'"></i>
                </a>
                <button
                  type="button"
                  title="View project details"
                  class="w-8 h-8 rounded-lg bg-white/5 border border-[#383838] flex items-center justify-center text-gray-300 hover:text-[#add8e6] hover:border-[#add8e6]/60 transition-colors"
                  @click.stop="openModal(item)"
                >
                  <i class="fas fa-expand-alt text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>

    <!-- Project Detail Modal -->
    <transition name="modal-fade">
      <div
        v-if="selectedItem"
        class="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedItem.name"
        @click.self="closeModal"
      >
        <div class="modal-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#1a1a1d] border border-[#383838] shadow-2xl">
          <!-- Close Button -->
          <button
            type="button"
            aria-label="Close modal"
            class="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#101318]/85 backdrop-blur-md border border-white/15 text-gray-200 hover:text-white hover:border-[#add8e6] flex items-center justify-center transition-colors"
            @click="closeModal"
          >
            <i class="fas fa-times"></i>
          </button>

          <!-- Large Preview -->
          <div
            class="w-full aspect-[16/9] overflow-hidden flex items-center justify-center"
            :class="selectedItem.imageBg || 'bg-[#121214]'"
          >
            <img
              :src="resolveImage(selectedItem.imageUrl)"
              :alt="selectedItem.name"
              class="w-full h-full"
              :class="selectedItem.imageFit === 'contain' ? 'object-contain p-4' : 'object-cover'"
            />
          </div>

          <!-- Modal Content -->
          <div class="p-6 sm:p-8 space-y-5">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-medium bg-blue-200/10 text-blue-200 border border-blue-200/25">
                  {{ selectedItem.categoryLabel }}
                </span>
                <span class="text-xs font-mono text-gray-400">
                  Project #{{ String(selectedItem.order).padStart(2, '0') }}
                </span>
              </div>

              <h3 class="text-xl sm:text-2xl font-bold text-white leading-snug">
                {{ selectedItem.name }}
              </h3>
            </div>

            <p class="text-sm sm:text-base text-gray-300 leading-relaxed">
              {{ selectedItem.status }}
            </p>

            <!-- Highlights / Metrics -->
            <div v-if="selectedItem.highlights" class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div
                v-for="metric in selectedItem.highlights"
                :key="metric.label"
                class="rounded-xl bg-[#121214] border border-[#2d2d32] p-3 text-center"
              >
                <div class="text-base sm:text-lg font-bold text-[#add8e6]">{{ metric.value }}</div>
                <div class="text-[11px] text-gray-400 mt-0.5">{{ metric.label }}</div>
              </div>
            </div>

            <!-- Tech Stack -->
            <div>
              <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
                Tech Stack
              </h4>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="t in selectedItem.techList"
                  :key="t"
                  class="px-3 py-1 rounded-lg text-xs font-medium bg-blue-200/10 text-blue-200 border border-blue-200/25"
                >
                  {{ t }}
                </span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div
              v-if="selectedItem.github || selectedItem.demo"
              class="pt-4 border-t border-[#2c2c30] flex flex-wrap gap-3"
            >
              <a
                v-if="selectedItem.demo"
                :href="selectedItem.demo"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#add8e6] text-[#101318] hover:bg-white transition-colors"
              >
                <i class="fas fa-external-link-alt text-xs"></i>
                Visit Live Demo
              </a>
              <a
                v-if="selectedItem.github"
                :href="selectedItem.github"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-white/5 text-white border border-[#383838] hover:border-[#add8e6] hover:text-[#add8e6] transition-colors"
              >
                <i :class="selectedItem.linkType === 'colab' ? 'fas fa-flask' : 'fab fa-github'"></i>
                {{ selectedItem.linkType === 'colab' ? 'Open in Google Colab' : 'View Repository' }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeCategory: 'all',
      selectedItem: null,
      categories: [
        { key: 'all', label: 'All' },
        { key: 'ai-data', label: 'AI & Data' },
        { key: 'web', label: 'Web' },
        { key: 'mobile', label: 'Mobile' }
      ],
      items: [
        {
          id: 1,
          order: 1,
          featured: true,
          category: 'ai-data',
          categoryLabel: 'Deep Learning · EEG',
          name: 'Motor Imagery Classification Based on 4-Channel EEG',
          imageUrl: '/img/portfolio-eeg.png?v=1',
          imageFit: 'contain',
          imageBg: 'bg-[#F8FAFC]',
          status: 'Implemented and evaluated 4 deep learning architectures on 4-channel consumer-grade EEG (Muse S Gen 2) across 28 subjects, achieving up to 57.70% accuracy. Identified EEG-TCNet as the optimal edge solution (17K parameters, 52.46 ms latency), validated via Grad-CAM highlighting temporal regions as the most discriminative ROI.',
          techList: ['Python', 'Deep Learning', 'EEG-TCNet', 'Grad-CAM'],
          highlights: [
            { value: '57.70%', label: 'Peak Accuracy' },
            { value: '28', label: 'Subjects' },
            { value: '17K', label: 'Parameters' },
            { value: '52.46 ms', label: 'Latency' }
          ]
        },
        {
          id: 2,
          order: 2,
          category: 'web',
          categoryLabel: 'Frontend Web',
          name: 'Vessel Esport Arena Company Profile',
          imageUrl: '/img/portfolio-vessel.jpg?v=2',
          status: 'Designed and built a company profile website for Vessel Esport Arena featuring a Viking Gaming Identity. Presents brand overview, facilities, services, pricing, and contact details with a responsive Vue 3 & Vite frontend.',
          techList: ['Vue 3', 'Vite', 'Vue Router'],
          github: 'https://github.com/ramadikaa/vessel-compro',
          demo: 'https://vessel-compro.vercel.app'
        },
        {
          id: 3,
          order: 3,
          category: 'ai-data',
          categoryLabel: 'Fullstack Data & API',
          name: 'COVID-19 Public Health Dashboard',
          imageUrl: '/img/portfolio-health-dashboard.jpg?v=2',
          status: 'Built an end-to-end public health dashboard with an ETL pipeline, Flask REST API (supporting FHIR interoperability and RBAC), and Streamlit frontend. Includes COVID-19 EDA, comparative visualizations, and forecasting models.',
          techList: ['Python', 'Flask', 'Streamlit', 'ETL', 'FHIR'],
          github: 'https://github.com/ramadikaa/public-health-dashboard'
        },
        {
          id: 4,
          order: 4,
          category: 'ai-data',
          categoryLabel: 'Data Analytics',
          name: 'Healthcare Operational Analytics',
          imageUrl: '/img/portfolio-healthcare-analytics.jpg?v=2',
          status: 'Developed an interactive hospital operational analytics dashboard using Streamlit, Pandas, Plotly, and Statsmodels to analyze healthcare metrics and support data-driven decision making.',
          techList: ['Python', 'Streamlit', 'Pandas', 'Plotly'],
          github: 'https://github.com/ramadikaa/healthcare_analytics'
        },
        {
          id: 5,
          order: 5,
          category: 'mobile',
          categoryLabel: 'Mobile App',
          name: 'Flutter Mobile App (Suitmedia)',
          imageUrl: '/img/portfolio-flutter-suitmedia.jpg?v=2',
          status: 'Built a multi-screen Flutter mobile application featuring structured data models, provider-based state management, and REST API service integration across three interactive screens.',
          techList: ['Flutter', 'Dart', 'Provider', 'REST API'],
          github: 'https://github.com/ramadikaa/flutter-suitmedia'
        },
        {
          id: 6,
          order: 6,
          category: 'ai-data',
          categoryLabel: 'Machine Learning',
          name: 'Implementation of ML Algorithms for Salary Prediction',
          imageUrl: 'ML-Porto',
          status: 'Analyzed 5 ML algorithms using CRISP-DM on a public dataset with 5 normalization methods. Evaluated using MAE, MSE, and R². Gradient Boosting performed best and was deployed via Streamlit.',
          techList: ['Python', 'Scikit-learn', 'Streamlit', 'CRISP-DM'],
          github: 'https://github.com/ramadikaa/gboosting-prediksi-gaji'
        },
        {
          id: 7,
          order: 7,
          category: 'web',
          categoryLabel: 'Expert System',
          name: 'Expert System for Recommending Childrens Learning Styles',
          imageUrl: 'Sispak',
          status: 'Built an expert system using Certainty Factor to recommend children’s learning styles, with Laravel-based UI and admin panel.',
          techList: ['Laravel', 'JavaScript', 'Certainty Factor'],
          github: 'https://github.com/ramadikaa/Sispak-SRGB'
        },
        {
          id: 8,
          order: 8,
          category: 'ai-data',
          categoryLabel: 'Data Clustering',
          name: 'KMeans-Based University Recommendation System',
          imageUrl: 'BI',
          status: 'Developed a KMeans-based recommendation system using tryout scores to suggest suitable public universities. Built an interactive Streamlit interface with cluster visualizations for easy interpretation.',
          techList: ['Python', 'KMeans', 'Streamlit'],
          github: 'https://github.com/ramadikaa/PTN'
        },
        {
          id: 9,
          order: 9,
          category: 'ai-data',
          categoryLabel: 'Computer Vision',
          name: 'Flower Classification using YOLOv5',
          imageUrl: 'flower',
          status: 'Trained a YOLOv5 model to detect and classify flower types from images and real-time video. Deployed on Google Colab with bounding box visualizations.',
          techList: ['YOLOv5', 'PyTorch', 'Google Colab'],
          github: 'https://colab.research.google.com/drive/1CNshdqkiBsp0LFu5MS5tAcHJjgtqpsh_',
          linkType: 'colab'
        },
        {
          id: 10,
          order: 10,
          category: 'web',
          categoryLabel: 'E-Commerce',
          name: 'Satiraksa Website E-Commerce',
          imageUrl: 'satir',
          status: 'Built an e-commerce site with Laravel featuring product catalog, user auth, cart, and admin dashboard, using MySQL and responsive design for final project demo.',
          techList: ['Laravel', 'MySQL', 'Responsive UI'],
          github: 'https://github.com/ramadikaar/tubesbro'
        }
      ]
    };
  },
  computed: {
    filteredItems() {
      if (this.activeCategory === 'all') {
        return this.items;
      }
      return this.items.filter(item => item.category === this.activeCategory);
    },
    featuredItem() {
      if (this.activeCategory === 'all' || this.activeCategory === 'ai-data') {
        return this.items.find(item => item.featured) || null;
      }
      return null;
    },
    bentoItems() {
      if (!this.featuredItem) {
        return this.filteredItems;
      }
      return this.filteredItems.filter(item => item.id !== this.featuredItem.id);
    }
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
    document.body.style.overflow = '';
  },
  methods: {
    resolveImage(imageUrl) {
      return imageUrl.startsWith('/') ? imageUrl : '/img/portfolio-' + imageUrl + '.png';
    },
    getCategoryCount(key) {
      if (key === 'all') return this.items.length;
      return this.items.filter(item => item.category === key).length;
    },
    getBentoSpan(index) {
      const count = this.bentoItems.length;
      if (count === 1) return 'md:col-span-2 lg:col-span-12';
      if (count === 2) return 'lg:col-span-6';
      if (count === 3) {
        return index === 0 ? 'md:col-span-2 lg:col-span-12' : 'lg:col-span-6';
      }
      // Asymmetric bento rhythm on desktop for larger lists
      const pattern = [
        'lg:col-span-7', // Row 1 left (wide)
        'lg:col-span-5', // Row 1 right
        'lg:col-span-4', // Row 2 left
        'lg:col-span-4', // Row 2 center
        'lg:col-span-4', // Row 2 right
        'lg:col-span-6', // Row 3 left
        'lg:col-span-6', // Row 3 right
        'lg:col-span-5', // Row 4 left
        'lg:col-span-7'  // Row 4 right (wide)
      ];
      return pattern[index % pattern.length];
    },
    getImageHeightClass(index) {
      const count = this.bentoItems.length;
      if (count === 1) return 'h-64 sm:h-80';
      if (count === 2) return 'h-56 sm:h-64';
      if (count === 3) return index === 0 ? 'h-60 sm:h-72' : 'h-52 sm:h-60';
      const tallPattern = [
        'h-56 lg:h-64',
        'h-56 lg:h-64',
        'h-48 lg:h-48',
        'h-48 lg:h-48',
        'h-48 lg:h-48',
        'h-52 lg:h-56',
        'h-52 lg:h-56',
        'h-52 lg:h-60',
        'h-52 lg:h-60'
      ];
      return tallPattern[index % tallPattern.length];
    },
    openModal(item) {
      this.selectedItem = item;
      document.body.style.overflow = 'hidden';
    },
    closeModal() {
      this.selectedItem = null;
      document.body.style.overflow = '';
    },
    handleKeydown(event) {
      if (event.key === 'Escape' && this.selectedItem) {
        this.closeModal();
      }
    }
  }
}
</script>

<style scoped>
.featured-card,
.bento-item {
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.featured-card:hover,
.bento-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 40px -18px rgba(173, 216, 230, 0.22);
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-4 {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .modal-panel,
.modal-fade-leave-active .modal-panel {
  transition: transform 0.25s ease;
}

.modal-fade-enter-from .modal-panel,
.modal-fade-leave-to .modal-panel {
  transform: scale(0.96) translateY(12px);
}

@keyframes fadeZoomIn {
  0% {
    opacity: 0;
    transform: translateY(16px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-zoom-in {
  animation: fadeZoomIn 0.55s ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .fade-zoom-in,
  .featured-card,
  .bento-item {
    animation: none;
    transition: none;
  }
}
</style>
