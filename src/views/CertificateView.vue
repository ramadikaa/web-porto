<script>
export default {
  data() {
    return {
      certificates: [
        {
          id: 1,
          name: 'Fundamentals of Deep Learning',
          issuer: 'NVIDIA',
          issueDate: 'April 2025',
          imageUrl: 'sertifikat_nvidia',
          credentialUrl: 'https://learn.nvidia.com/certificates?1tO0Ys3ITkGJkXM3sgBKrQ',
          topics: 'Deep Learning'
        },
        {
          id: 2,
          name: 'Belajar Dasar Data Science',
          issuer: 'Dicoding',
          issueDate: 'November 2023',
          imageUrl: 'sertifikat_data',
          credentialUrl: 'https://www.dicoding.com/certificates/1OP8NY572XQK',
          topics: 'Python, Data Science'
        },
        {
          id: 3,
          name: 'Memulai Pemrograman dengan Python',
          issuer: 'Dicoding',
          issueDate: 'November 2023',
          imageUrl: 'sertifikat_python',
          credentialUrl: 'https://www.dicoding.com/certificates/EYX40171JPDL',
          topics: 'Python'
        }
      ]
    };
  }
}
</script>

<template>
  <div class="px-5 md:px-10 py-6 text-left text-blue-50">
    <article data-page="certificates">
      <header class="mb-10">
        <div class="fadein-bot flex flex-col items-center justify-center text-center gap-2">
          <h2 class="text-2xl md:text-3xl font-bold text-white">My Certificates</h2>
          <p class="text-sm md:text-base font-normal text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-blue-300">
            Learning progress &amp; achievements
          </p>
        </div>
      </header>

      <section>
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 fade-zoom-in">
          <div v-for="cert in certificates" :key="cert.id" class="h-full">
            <div class="item-card h-full flex flex-col rounded-xl bg-[#1e1e1f] hover:bg-[#282828] border border-[#383838] text-blue-50 p-5">
              <div class="w-full aspect-[4/3] overflow-hidden rounded-lg bg-[#121212]/60 mb-4 flex items-center justify-center flex-shrink-0 p-2">
                <img
                  :alt="cert.name"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-contain rounded transition-transform duration-300 cert-image"
                  :src="'/img/certificates/' + cert.imageUrl + '.png'"
                >
              </div>

              <div class="flex flex-col flex-grow gap-2">
                <h3 class="text-base md:text-lg font-semibold text-white leading-snug">
                  {{ cert.name }}
                </h3>
                <p class="text-xs sm:text-sm text-[#c1c1c1]">
                  Issued by {{ cert.issuer }} • {{ cert.issueDate }}
                </p>

                <div class="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#2f2f31]">
                  <span class="text-xs sm:text-sm text-blue-200 font-medium truncate">
                    {{ cert.topics }}
                  </span>

                  <a
                    :href="cert.credentialUrl"
                    target="_blank"
                    rel="noreferrer"
                    title="View credential"
                    class="flex-shrink-0 text-gray-300 transition-colors hover:text-[#add8e6]"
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
      </section>
    </article>
  </div>
</template>

<style scoped>
.item-card {
  transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
}

.item-card:hover {
  transform: translateY(-6px);
  border-color: rgba(173, 216, 230, 0.45);
}

.item-card:hover .cert-image {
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
