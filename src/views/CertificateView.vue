<script>
export default {
  data() {
    return {
      selectedCert: null,
      certificates: [
        {
          id: 1,
          name: 'Fundamentals of Deep Learning',
          issuer: 'NVIDIA',
          issueDate: 'April 2025',
          imageUrl: 'sertifikat_nvidia',
          credentialUrl: 'https://learn.nvidia.com/certificates?1tO0Ys3ITkGJkXM3sgBKrQ',
          topics: ['Deep Learning', 'Neural Networks']
        },
        {
          id: 2,
          name: 'Belajar Dasar Data Science',
          issuer: 'Dicoding',
          issueDate: 'November 2023',
          imageUrl: 'sertifikat_data',
          credentialUrl: 'https://www.dicoding.com/certificates/1OP8NY572XQK',
          topics: ['Python', 'Data Science']
        },
        {
          id: 3,
          name: 'Memulai Pemrograman dengan Python',
          issuer: 'Dicoding',
          issueDate: 'November 2023',
          imageUrl: 'sertifikat_python',
          credentialUrl: 'https://www.dicoding.com/certificates/EYX40171JPDL',
          topics: ['Python', 'Programming']
        }
      ]
    };
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
    document.body.style.overflow = '';
  },
  methods: {
    openCert(cert) {
      this.selectedCert = cert;
      document.body.style.overflow = 'hidden';
    },
    closeCert() {
      this.selectedCert = null;
      document.body.style.overflow = '';
    },
    handleKeydown(event) {
      if (event.key === 'Escape' && this.selectedCert) {
        this.closeCert();
      }
    }
  }
};
</script>

<template>
  <div class="px-3 sm:px-6 md:px-10 py-10 md:py-16 text-left text-blue-50">
    <article data-page="certificates">
      <header class="mb-7 md:mb-10">
        <span class="section-eyebrow inline-block mb-2">03 — Certificates</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Certificates
        </h2>
        <p class="text-sm md:text-base text-gray-400 mt-1.5">
          Completed courses and technical certifications.
        </p>
      </header>

      <section>
        <div class="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="cert in certificates" :key="cert.id" class="h-full">
            <div
              class="item-card group h-full flex flex-col rounded-xl bg-[#15161a] hover:bg-[#1a1c22] border border-[#26282e] hover:border-[#add8e6]/45 text-blue-50 p-3.5 sm:p-5 cursor-pointer"
              @click="openCert(cert)"
            >
              <div class="relative w-full aspect-[4/3] overflow-hidden rounded-lg bg-[#0e0f12] mb-4 flex items-center justify-center flex-shrink-0 p-2 border border-[#22242a]">
                <img
                  :alt="cert.name"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-contain rounded transition-transform duration-300 group-hover:scale-[1.03]"
                  :src="'/img/certificates/' + cert.imageUrl + '.png'"
                >
              </div>

              <div class="flex flex-col flex-grow gap-1.5">
                <h3 class="text-sm sm:text-base font-semibold text-white leading-snug group-hover:text-[#add8e6] transition-colors">
                  {{ cert.name }}
                </h3>
                <p class="font-mono text-[11px] sm:text-xs text-gray-400">
                  {{ cert.issuer }} · {{ cert.issueDate }}
                </p>

                <div class="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#22242a]">
                  <div class="flex flex-wrap gap-1.5 min-w-0">
                    <span
                      v-for="topic in cert.topics"
                      :key="topic"
                      class="px-2 py-0.5 rounded text-[11px] text-gray-300 bg-white/[0.04] border border-[#2a2d35]"
                    >
                      {{ topic }}
                    </span>
                  </div>

                  <a
                    :href="cert.credentialUrl"
                    target="_blank"
                    rel="noreferrer"
                    title="Verify credential"
                    class="flex-shrink-0 w-8 h-8 rounded-lg border border-[#2a2d35] flex items-center justify-center text-gray-400 hover:text-[#add8e6] hover:border-[#add8e6]/60 transition-colors"
                    @click.stop
                  >
                    <i class="fas fa-external-link-alt text-[11px]"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>

    <!-- Certificate Lightbox Modal -->
    <transition name="modal-fade">
      <div
        v-if="selectedCert"
        class="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedCert.name"
        @click.self="closeCert"
      >
        <div class="modal-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#15161a] border border-[#2a2d35] shadow-2xl">
          <button
            type="button"
            aria-label="Close certificate preview"
            class="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-[#0e0f12]/90 border border-[#2a2d35] text-gray-200 hover:text-white hover:border-[#add8e6] flex items-center justify-center transition-colors"
            @click="closeCert"
          >
            <i class="fas fa-times"></i>
          </button>

          <div class="w-full bg-[#0e0f12] p-3 sm:p-5 flex items-center justify-center">
            <img
              :src="'/img/certificates/' + selectedCert.imageUrl + '.png'"
              :alt="selectedCert.name"
              class="w-full max-h-[60vh] object-contain rounded"
            >
          </div>

          <div class="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#22242a]">
            <div>
              <h3 class="text-lg sm:text-xl font-bold text-white leading-snug">
                {{ selectedCert.name }}
              </h3>
              <p class="font-mono text-xs text-gray-400 mt-1">
                Issued by {{ selectedCert.issuer }} · {{ selectedCert.issueDate }}
              </p>
            </div>

            <a
              :href="selectedCert.credentialUrl"
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#add8e6] text-[#0e1116] hover:bg-white transition-colors flex-shrink-0"
            >
              <i class="fas fa-external-link-alt text-xs"></i>
              Verify Credential
            </a>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.item-card {
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.item-card:hover {
  transform: translateY(-3px);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .modal-panel,
.modal-fade-leave-active .modal-panel {
  transition: transform 0.2s ease;
}

.modal-fade-enter-from .modal-panel,
.modal-fade-leave-to .modal-panel {
  transform: scale(0.97) translateY(8px);
}
</style>
