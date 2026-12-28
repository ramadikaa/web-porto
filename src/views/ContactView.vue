<template>
  <transition name="fadeZoomOut">
    <section class="px-3 sm:px-6 md:px-10 py-10 md:py-16 flex flex-col justify-center items-center">
      <div class="w-full max-w-xl bg-[#15161a] border border-[#26282e] rounded-xl px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
        <span class="section-eyebrow inline-block mb-2">04 — Contact</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">Let's Connect</h2>
        <p class="text-sm md:text-base text-gray-300 mb-8 max-w-md mx-auto leading-relaxed">
          Open to opportunities in AI/ML, data engineering, and fullstack development. Feel free to reach out!
        </p>

        <!-- Primary Email Card -->
        <div class="mb-6 rounded-xl bg-[#141416] border border-[#2f2f33] px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href="mailto:muhamadramadika3@gmail.com"
            class="inline-flex items-center gap-2.5 text-sm text-gray-200 hover:text-[#add8e6] transition-colors break-all"
          >
            <i class="fas fa-envelope text-[#add8e6]"></i>
            <span>muhamadramadika3@gmail.com</span>
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-200/10 text-blue-200 border border-blue-200/30 hover:bg-[#add8e6] hover:text-[#101318] transition-colors flex-shrink-0"
            @click="copyEmail"
          >
            <i :class="copied ? 'fas fa-check' : 'far fa-copy'"></i>
            <span>{{ copied ? 'Copied!' : 'Copy Email' }}</span>
          </button>
        </div>

        <div class="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-3">
          <a
            href="https://www.linkedin.com/in/muhamad-ramadika-ardiansyah-s-kom-10249b27b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            class="social-pill justify-center"
          >
            <i class="fab fa-linkedin text-lg"></i>
            <span class="text-sm font-medium">LinkedIn</span>
          </a>

          <a
            href="https://github.com/ramadikaa"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            class="social-pill justify-center"
          >
            <i class="fab fa-github text-lg"></i>
            <span class="text-sm font-medium">GitHub</span>
          </a>

          <a
            href="https://wa.me/+6281210638157"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            class="social-pill justify-center"
          >
            <i class="fab fa-whatsapp text-lg"></i>
            <span class="text-sm font-medium">WhatsApp</span>
          </a>

          <a
            href="https://instagram.com/ramadikaar"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            class="social-pill justify-center"
          >
            <i class="fab fa-instagram text-lg"></i>
            <span class="text-sm font-medium">Instagram</span>
          </a>
        </div>
      </div>

      <!-- Captcha Modal -->
      <div v-if="showCaptchaModal" class="modal-overlay" @click.self="closeCaptchaModal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>Please verify you're human</h2>
            <button class="close-btn" @click="closeCaptchaModal">&times;</button>
          </div>
          <div id="recaptcha-container" class="recaptcha-container"></div>
        </div>
      </div>
    </section>
  </transition>
</template>

<script>
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';

export default {
  name: "ContactView",
  data() {
    return {
      copied: false,
      formData: {
        name: '',
        message: ''
      },
      isLoading: false,
      showCaptchaModal: false,
      recaptchaWidget: null
    }
  },
  methods: {
    async copyEmail() {
      const email = 'muhamadramadika3@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      this.copied = true;
      setTimeout(() => {
        this.copied = false;
      }, 2000);
    },
    showCaptcha() {
      this.showCaptchaModal = true;
      this.$nextTick(() => {
        if (window.grecaptcha) {
          this.renderRecaptcha();
        } else {
          window.recaptchaCallback = this.renderRecaptcha;
        }
      });
    },
    closeCaptchaModal() {
      this.showCaptchaModal = false;
      if (this.recaptchaWidget !== null) {
        window.grecaptcha.reset(this.recaptchaWidget);
      }
    },
    renderRecaptcha() {
      if (!this.recaptchaWidget && document.getElementById('recaptcha-container')) {
        this.recaptchaWidget = window.grecaptcha.render('recaptcha-container', {
          sitekey: '6LfdSr4qAAAAADmRnhI8yVjubblG6FAf6i-0bK2n',
          theme: 'dark',
          callback: this.onCaptchaVerified
        });
      }
    },
    async onCaptchaVerified(captchaResponse) {
      this.showCaptchaModal = false;

      try {
        this.isLoading = true;

        const serviceId = 'service_4euvsrs';
        const templateId = 'template_muvt74j';
        const publicKey = 'HmOnXza70bkghQVKw';

        const templateParams = {
          from_name: this.formData.name,
          message: this.formData.message,
          to_name: 'Ramadika',
          'g-recaptcha-response': captchaResponse
        };

        await emailjs.send(serviceId, templateId, templateParams, publicKey);

        await Swal.fire({
          title: 'Success!',
          text: 'Your message has been sent successfully.',
          icon: 'success',
          confirmButtonColor: '#add8e6',
          background: '#1e1e1f',
          color: '#ffffff'
        });

        this.formData = {
          name: '',
          message: ''
        };
      } catch (error) {
        console.error('Error sending email:', error);
        await Swal.fire({
          title: 'Error!',
          text: 'Failed to send message. Please try again later.',
          icon: 'error',
          confirmButtonColor: '#add8e6',
          background: '#1e1e1f',
          color: '#ffffff'
        });
      } finally {
        this.isLoading = false;
      }
    }
  }
};
</script>

<style scoped>
@keyframes fadeZoomOut {
  0% {
    opacity: 0;
    transform: scale(0.95) translateY(16px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.fade-zoom-out {
  animation: fadeZoomOut 0.55s ease-out;
}

.social-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 1.25rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(173, 216, 230, 0.45);
  background-color: rgba(173, 216, 230, 0.06);
  color: #bfdbfe;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.social-pill:hover {
  background-color: rgba(173, 216, 230, 0.16);
  border-color: #add8e6;
  color: #ffffff;
  transform: translateY(-3px);
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #1e1e1f;
  border: 1px solid #383838;
  padding: 20px;
  border-radius: 16px;
  max-width: 400px;
  width: 90%;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-header h2 {
  font-size: 1.25rem;
  color: #f5f5f5;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  color: #bbbbbb;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0 5px;
}

.close-btn:hover {
  color: #ffffff;
}

.recaptcha-container {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}

@media (prefers-reduced-motion: reduce) {
  .fade-zoom-out {
    animation: none;
  }
}
</style>
