<template>
  <div class="px-5 py-5 md:px-12 md:py-10 text-left text-blue-50 mx-3">
    <article data-page="about">
      <header>
        <div class="text-2xl font-bold text-white mb-10 fadein-bot title-section flex items-center justify-center flex-col">
          <h4>Current Project</h4>
          <h4 class="text-base font-normal text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-blue-300">
            Explore the projects I've worked on so far</h4>
        </div>
      </header>

      <section>
        <div>
          <div class="grid grid-cols-1 gap-4 pb-32 md:grid-cols-3 md:gap-3 xl:grid-cols-3 xl:gap-3 2xl:gap-5 fade-zoom-in">
            <div v-for="item in items" :key="item.id">
              <div
                class="item-card flex flex-col items-center gap-2 rounded bg-[#1e1e1f] hover:bg-[#282828] border border-[#383838] text-blue-50 md:gap-3 px-5 py-5 lg:px-5">
                
                <!-- GAMBAR -->
                <div class="w-full">
                  <img
                    :alt="item.name"
                    loading="lazy"
                    decoding="async"
                    class="project-image drop-shadow-xl"
                    :src="'/img/portfolio-' + item.imageUrl + '.png'"
                  />
                </div>

                <!-- DESKRIPSI -->
                <div class="w-full flex flex-col gap-2 items-center text-sm md:text-base lg:text-lg mt-3 flex-grow">
                  <div class="title-text font-medium text-secondary text-center">
                    {{ item.name }}
                  </div>

                  <div class="w-full text-left text-[10px] text-[#c1c1c1] md:text-xs lg:text-sm">
                    {{ item.status }}
                  </div>

                  <div class="w-full mt-4 text-normal text-sm text-left text-blue-200">
                    {{ item.tech }}
                  </div>

                  <div class="w-full flex justify-end mt-auto pt-3">
                    <div class="flex cursor-pointer items-end gap-2 text-primary">
                      <a v-if="item.github" :href="item.github" target="_blank" rel="noreferrer"
                         title="View github repository" class="transition-all hover:text-accent">
                        <!-- GitHub Icon -->
                        <svg stroke="currentColor" fill="none" stroke-width="2"
                          viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"
                          height="16" width="16" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61
                          c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77
                          5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38
                          13.38 0 0 0-7 0C6.27.65 5.09 1 5.09
                          1A5.07 5.07 0 0 0 5 4.77a5.44 5.44
                          0 0 0-1.5 3.78c0 5.42 3.3 6.61
                          6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                      </a>

                      <a v-if="item.demo" :href="item.demo" target="_blank" rel="noreferrer"
                         title="View finished project" class="transition-all hover:text-accent">
                        <!-- Demo Icon -->
                        <svg stroke="currentColor" fill="none" stroke-width="2"
                          viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"
                          height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2
                          2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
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
        </div>
      </section>
    </article>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 1,
      items: [
        {
          id: 1,
          name: 'Implementation of ML Algorithms for Salary Prediction',
          imageUrl: 'ML-Porto',
          status: 'Analyzed 5 ML algorithms using CRISP-DM on a public dataset with 5 normalization methods. Evaluated using MAE, MSE, and R². Gradient Boosting performed best and was deployed via Streamlit.',
          tech: 'Python, Machine Learning',
          github: 'https://github.com/ramadikaa/gboosting-prediksi-gaji',
        },
        {
          id: 2,
          name: 'Expert System for Recommending Childrens Learning Styles',
          imageUrl: 'Sispak',
          status: 'Built an expert system using Certainty Factor to recommend children’s learning styles, with Laravel-based UI and admin panel.',
          tech: 'Laravel, JS',
          github: 'https://github.com/ramadikaa/Sispak-SRGB'
        },
        {
          id: 3,
          name: 'KMeans-Based University Recommendation System',
          imageUrl: 'BI',
          status: 'Developed a KMeans-based recommendation system using tryout scores to suggest suitable public universities. Built an interactive Streamlit interface with cluster visualizations for easy interpretation.',
          tech: 'Python, Data Analyst',
          github: 'https://github.com/ramadikaa/PTN'
        },
        {
          id: 4,
          name: 'Flower Classification using YOLOv5',
          imageUrl: 'flower',
          status: 'Trained a YOLOv5 model to detect and classify flower types from images and real-time video. Deployed on Google Colab with bounding box visualizations.',
          tech: 'Collab, Deep Learning',
          github: 'https://colab.research.google.com/drive/1CNshdqkiBsp0LFu5MS5tAcHJjgtqpsh_'
        },
        {
          id: 5,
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
  min-height: 480px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  transition: transform 0.3s ease;
}

.item-card:hover {
  transform: translateY(-8px);
}

.project-image {
  height: 180px;
  width: 100%;
  object-fit: cover;
  border-radius: 12px;
}

svg:hover {
  stroke: #add8e6;
}

@keyframes fadeZoomIn {
  0% {
    opacity: 0;
    transform: scale(0.5);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.fade-zoom-in {
  animation: fadeZoomIn 1s ease-in-out;
}
</style>
