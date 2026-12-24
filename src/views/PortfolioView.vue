<template>
  <div class="px-5 md:px-10 py-6 text-left text-blue-50">
    <article data-page="portfolio">
      <header class="mb-10">
        <div class="fadein-bot flex flex-col items-center justify-center text-center gap-2">
          <h2 class="text-2xl md:text-3xl font-bold text-white">Current Projects</h2>
          <p class="text-sm md:text-base font-normal text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-blue-300">
            Explore the projects I've worked on so far
          </p>
        </div>
      </header>

      <section>
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 fade-zoom-in">
          <div v-for="item in items" :key="item.id" class="h-full">
            <div class="item-card h-full flex flex-col rounded-xl bg-[#1e1e1f] hover:bg-[#282828] border border-[#383838] text-blue-50 p-5">
              <!-- Thumbnail -->
              <div
                class="w-full aspect-[16/10] overflow-hidden rounded-lg mb-4 flex-shrink-0 flex items-center justify-center"
                :class="item.imageBg || 'bg-[#121212]/60'"
              >
                <img
                  v-if="item.imageUrl"
                  :alt="item.name"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full transition-transform duration-300 project-image"
                  :class="item.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'"
                  :src="item.imageUrl.startsWith('/') ? item.imageUrl : '/img/portfolio-' + item.imageUrl + '.png'"
                />
                <div
                  v-else
                  class="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#161a20] via-[#1c232d] to-[#121820] border border-[#2d3540]/70 px-4 text-center transition-transform duration-300 project-image"
                >
                  <i :class="item.icon || 'fas fa-code'" class="text-3xl text-[#add8e6]/80"></i>
                  <span class="text-xs font-medium tracking-wide text-blue-200/80 uppercase">
                    {{ item.category || 'Project' }}
                  </span>
                </div>
              </div>

              <!-- Content -->
              <div class="flex flex-col flex-grow gap-2">
                <h3 class="text-base md:text-lg font-semibold text-white leading-snug text-center">
                  {{ item.name }}
                </h3>

                <p class="text-xs sm:text-sm text-[#c1c1c1] leading-relaxed text-left mt-1">
                  {{ item.status }}
                </p>

                <div class="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#2f2f31]">
                  <span class="text-xs sm:text-sm text-blue-200 font-medium truncate">
                    {{ item.tech }}
                  </span>

                  <div class="flex items-center gap-3 flex-shrink-0 text-gray-300">
                    <a
                      v-if="item.github"
                      :href="item.github"
                      target="_blank"
                      rel="noreferrer"
                      title="View repository"
                      class="transition-colors hover:text-[#add8e6]"
                    >
                      <svg
                        stroke="currentColor"
                        fill="none"
                        stroke-width="2"
                        viewBox="0 0 24 24"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        height="18"
                        width="18"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                      </svg>
                    </a>

                    <a
                      v-if="item.demo"
                      :href="item.demo"
                      target="_blank"
                      rel="noreferrer"
                      title="View live demo"
                      class="transition-colors hover:text-[#add8e6]"
                    >
                      <svg
                        stroke="currentColor"
                        fill="none"
                        stroke-width="2"
                        viewBox="0 0 24 24"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        height="18"
                        width="18"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [
        {
          id: 1,
          name: 'Motor Imagery Classification Based on 4-Channel EEG',
          imageUrl: '/img/portfolio-eeg.jpg?v=2',
          status: 'Implemented and evaluated 4 deep learning architectures on 4-channel consumer-grade EEG (Muse S Gen 2) across 28 subjects, achieving up to 57.70% accuracy. Identified EEG-TCNet as the optimal edge solution (17K parameters, 52.46 ms latency), validated via Grad-CAM highlighting temporal regions as the most discriminative ROI.',
          tech: 'Python, Deep Learning, EEG-TCNet'
        },
        {
          id: 2,
          name: 'Vessel Esport Arena Company Profile',
          imageUrl: '/img/portfolio-vessel.png?v=1',
          imageFit: 'contain',
          imageBg: 'bg-black',
          status: 'Designed and built a company profile website for Vessel Esport Arena featuring a Viking Gaming Identity. Presents brand overview, facilities, services, pricing, and contact details with a responsive Vue 3 & Vite frontend.',
          tech: 'Vue 3, Vite, Vue Router',
          github: 'https://github.com/ramadikaa/vessel-compro',
          demo: 'https://vessel-compro.vercel.app'
        },
        {
          id: 3,
          name: 'COVID-19 Public Health Dashboard',
          imageUrl: '/img/portfolio-health-dashboard.jpg?v=2',
          status: 'Built an end-to-end public health dashboard with an ETL pipeline, Flask REST API (supporting FHIR interoperability and RBAC), and Streamlit frontend. Includes COVID-19 EDA, comparative visualizations, and forecasting models.',
          tech: 'Python, Flask, Streamlit, ML',
          github: 'https://github.com/ramadikaa/public-health-dashboard'
        },
        {
          id: 4,
          name: 'Healthcare Operational Analytics',
          imageUrl: '/img/portfolio-healthcare-analytics.jpg?v=2',
          status: 'Developed an interactive hospital operational analytics dashboard using Streamlit, Pandas, Plotly, and Statsmodels to analyze healthcare metrics and support data-driven decision making.',
          tech: 'Python, Streamlit, Plotly',
          github: 'https://github.com/ramadikaa/healthcare_analytics'
        },
        {
          id: 5,
          name: 'Flutter Mobile App (Suitmedia)',
          imageUrl: '/img/portfolio-flutter-suitmedia.jpg?v=2',
          status: 'Built a multi-screen Flutter mobile application featuring structured data models, provider-based state management, and REST API service integration across three interactive screens.',
          tech: 'Flutter, Dart, REST API',
          github: 'https://github.com/ramadikaa/flutter-suitmedia'
        },
        {
          id: 6,
          name: 'Implementation of ML Algorithms for Salary Prediction',
          imageUrl: 'ML-Porto',
          status: 'Analyzed 5 ML algorithms using CRISP-DM on a public dataset with 5 normalization methods. Evaluated using MAE, MSE, and R². Gradient Boosting performed best and was deployed via Streamlit.',
          tech: 'Python, Machine Learning',
          github: 'https://github.com/ramadikaa/gboosting-prediksi-gaji'
        },
        {
          id: 7,
          name: 'Expert System for Recommending Childrens Learning Styles',
          imageUrl: 'Sispak',
          status: 'Built an expert system using Certainty Factor to recommend children’s learning styles, with Laravel-based UI and admin panel.',
          tech: 'Laravel, JS',
          github: 'https://github.com/ramadikaa/Sispak-SRGB'
        },
        {
          id: 8,
          name: 'KMeans-Based University Recommendation System',
          imageUrl: 'BI',
          status: 'Developed a KMeans-based recommendation system using tryout scores to suggest suitable public universities. Built an interactive Streamlit interface with cluster visualizations for easy interpretation.',
          tech: 'Python, Data Analyst',
          github: 'https://github.com/ramadikaa/PTN'
        },
        {
          id: 9,
          name: 'Flower Classification using YOLOv5',
          imageUrl: 'flower',
          status: 'Trained a YOLOv5 model to detect and classify flower types from images and real-time video. Deployed on Google Colab with bounding box visualizations.',
          tech: 'Colab, Deep Learning',
          github: 'https://colab.research.google.com/drive/1CNshdqkiBsp0LFu5MS5tAcHJjgtqpsh_'
        },
        {
          id: 10,
          name: 'Satiraksa Website E-Commerce',
          imageUrl: 'satir',
          status: 'Built an e-commerce site with Laravel featuring product catalog, user auth, cart, and admin dashboard, using MySQL and responsive design for final project demo.',
          tech: 'Laravel',
          github: 'https://github.com/ramadikaar/tubesbro'
        }
      ]
    };
  }
}
</script>

<style scoped>
.item-card {
  transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
}

.item-card:hover {
  transform: translateY(-6px);
  border-color: rgba(173, 216, 230, 0.45);
}

.item-card:hover .project-image {
  transform: scale(1.03);
}

@keyframes fadeZoomIn {
  0% {
    opacity: 0;
    transform: scale(0.95);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.fade-zoom-in {
  animation: fadeZoomIn 0.55s ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .fade-zoom-in {
    animation: none;
  }
}
</style>
