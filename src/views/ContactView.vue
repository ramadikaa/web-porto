<template>
  <transition name="fadeZoomOut">
    <section class="px-5 md:px-10 flex flex-col justify-center items-center min-h-[calc(100vh-11rem)] fade-zoom-out">
      <div class="w-full max-w-xl bg-[#1e1e1f] border border-[#383838] rounded-2xl px-6 py-10 md:px-12 md:py-14 text-center">
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-3">Let's Connect!</h2>
        <p class="text-sm md:text-base text-gray-300 mb-8 max-w-md mx-auto leading-relaxed">
          Feel free to reach out through any of the platforms below.
        </p>

        <div class="flex flex-wrap justify-center gap-4">
          <a
            href="https://wa.me/+6281210638157"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            class="social-pill"
          >
            <i class="fab fa-whatsapp text-xl"></i>
            <span class="text-sm font-medium">WhatsApp</span>
          </a>

          <a
            href="https://instagram.com/ramadikaar"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            class="social-pill"
          >
            <i class="fab fa-instagram text-xl"></i>
            <span class="text-sm font-medium">Instagram</span>
          </a>

          <a
            href="https://www.linkedin.com/in/muhamad-ramadika-10249b27b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            class="social-pill"
          >
            <i class="fab fa-linkedin text-xl"></i>
            <span class="text-sm font-medium">LinkedIn</span>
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
