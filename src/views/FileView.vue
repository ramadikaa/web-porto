<script setup>
import { ref, onMounted } from "vue";

const selectedFile = ref(null);
const isUploading = ref(false);
const certificates = ref([]);

// Fungsi saat memilih file
const handleFileChange = (event) => {
  selectedFile.value = event.target.files[0];
};

// Fungsi Upload File ke Backend
const uploadFile = async () => {
  if (!selectedFile.value) {
    alert("Pilih file terlebih dahulu!");
    return;
  }

  isUploading.value = true;

  const formData = new FormData();
  formData.append("file", selectedFile.value);

  try {
    const response = await fetch("/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (response.ok) {
      alert("File berhasil diunggah!");
      fetchCertificates(); // Refresh daftar sertifikat
    } else {
      alert("Gagal mengunggah file: " + data.error);
    }
  } catch (error) {
    alert("Terjadi kesalahan: " + error.message);
  } finally {
    isUploading.value = false;
  }
};

// Fungsi Ambil Daftar Sertifikat dari Backend
const fetchCertificates = async () => {
  try {
    const response = await fetch("/files");
    certificates.value = await response.json();
  } catch (error) {
    console.error("Gagal mengambil daftar sertifikat:", error);
  }
};

// Load sertifikat saat komponen dimount
onMounted(fetchCertificates);
</script>


<template>
  <div class="px-5 py-5 md:px-12 md:py-10 text-left text-blue-50 mx-3">
    <article data-page="certificates">
      <header>
        <div class="text-2xl font-bold text-white mb-10 fadein-bot title-section flex items-center justify-center flex-col">
          <h4>My Certificates</h4>
          <h4 class="text-base font-normal text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-blue-300">
            Learning progress & achievements
          </h4>
        </div>
      </header>

      <!-- Form Upload File -->
      <section class="mb-8 flex flex-col items-center gap-4">
        <label for="file-upload" class="file-upload-label">
          Pilih File
          <input
            type="file"
            id="file-upload"
            ref="fileInput"
            class="hidden"
            @change="handleFileChange"
          />
        </label>
        <p v-if="selectedFile" class="text-blue-200">
          File yang dipilih: {{ selectedFile.name }}
        </p>
        <button @click="uploadFile" class="upload-btn" :disabled="isUploading">
          <span v-if="isUploading">Uploading...</span>
          <span v-else>Upload</span>
        </button>
      </section>

      <!-- Daftar Sertifikat -->
      <section>
        <div class="grid grid-cols-1 gap-4 pb-32 md:grid-cols-2 xl:grid-cols-3 fade-zoom-in">
          <div v-for="cert in certificates" :key="cert.id">
            <div class="item-card flex flex-col gap-2 bg-[#1e1e1f] hover:bg-[#282828] border border-[#383838] rounded-xl text-blue-50 px-5 py-5 h-96">
              <div class="flex items-center justify-center h-40 w-full zoom-in">
                <img
                  v-if="cert.credentialUrl.endsWith('.png') || cert.credentialUrl.endsWith('.jpg') || cert.credentialUrl.endsWith('.jpeg')"
                  :alt="cert.name"
                  loading="lazy"
                  decoding="async"
                  class="drop-shadow-xl rounded w-full h-full object-contain"
                  :src="cert.credentialUrl"
                />
                <p v-else class="text-blue-200 text-center">
                  📄 PDF file: <a :href="cert.credentialUrl" target="_blank" class="text-blue-400 underline">Lihat File</a>
                </p>
              </div>

              <div class="w-full flex flex-col justify-between flex-grow gap-2 text-sm md:text-base lg:text-lg">
                <div>
                  <div class="title-text font-medium text-secondary">
                    {{ cert.name }}
                  </div>
                  <div class="w-full mt-4 text-normal text-sm text-left text-blue-200">
                    Sertifikat ini telah diunggah ke S3
                  </div>
                </div>

                <div class="w-full flex justify-end mt-auto pt-4">
                  <a
                    :href="cert.credentialUrl"
                    target="_blank"
                    rel="noreferrer"
                    title="View credential"
                    class="transition-all hover:text-accent"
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
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 1 1-2-2V8a2 2 0 1 1 2-2h6"></path>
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

<style>
/* Efek hover pada card */
.item-card:hover {
  transition: transform 0.3s ease;
  transform: translateY(-8px);
}

svg:hover {
  stroke: #add8e6;
}

/* Animasi fade in */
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

/* Desain tombol Upload */
.upload-btn {
  background-color: #1e40af;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  transition: background 0.3s ease-in-out;
}

.upload-btn:hover {
  background-color: #2563eb;
}

.upload-btn:disabled {
  background-color: #374151;
  cursor: not-allowed;
}

/* Desain input file */
.file-upload-label {
  background-color: #1e293b;
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease-in-out;
  display: inline-block;
}

.file-upload-label:hover {
  background-color: #334155;
}
</style>
