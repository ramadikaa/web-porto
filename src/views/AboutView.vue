<script>
export default {
  data() {
    return {
      activeTab: 1,
      activeExpTab: 1,
      workExperiences: [
        {
          id: 1,
          role: 'Technical Staff – Instrumentation, Data, and Information Team',
          company: 'Kementerian ESDM (Energi dan Sumber Daya Mineral)',
          logo: '/img/experience/esdm.png',
          type: 'Internship',
          period: 'Nov 2026 – Present',
          location: 'Bandung, West Java · On-site',
          description: 'Contributing to technical operations within the Instrumentation, Data, and Information Working Team at the Center for Volcanology and Geological Hazard Mitigation (PVMBG), supporting geospatial data processing, information systems management, and IT infrastructure security for geological hazard monitoring and mitigation.',
          skills: ['Data Engineering', 'ETL', 'Geospatial Data', 'IT Infrastructure']
        },
        {
          id: 2,
          role: 'Machine Learning Laboratory Assistant Coordinator',
          company: 'Institut Teknologi Nasional (ITENAS)',
          logo: '/img/experience/itenas.png',
          type: 'Part-time',
          period: 'Feb 2026 – Jul 2026',
          location: 'Bandung, West Java · On-site',
          description: 'Coordinated laboratory operations and led a team of assistants for Machine Learning practicums. Developed comprehensive Python lab modules on supervised and unsupervised learning and mentored students in model evaluation (MAE, MSE, R²).',
          skills: ['Machine Learning', 'Data Science', 'Python']
        },
        {
          id: 3,
          role: 'Fullstack Developer',
          company: 'Dinas Lingkungan Hidup',
          logo: '/img/experience/cimahi.png',
          type: 'Internship',
          period: 'Oct 2024 – Feb 2025',
          location: 'Kota Cimahi, West Java · Hybrid',
          description: 'Developed a user-friendly web platform at DLH Cimahi to enhance environmental data management, resulting in faster data retrieval and improved internal workflows.',
          skills: ['Web Development', 'Web Design']
        },
        {
          id: 4,
          role: 'Database Programming Laboratory Assistant',
          company: 'Institut Teknologi Nasional (ITENAS)',
          logo: '/img/experience/itenas.png',
          type: 'Part-time',
          period: 'Oct 2024 – Jan 2025',
          location: 'Bandung, West Java · On-site',
          description: 'Led practical sessions and mentored students on SQL, ERD modeling, and relational database design using MySQL and PostgreSQL. Collaborated with lecturers to design weekly database lab modules.',
          skills: ['Databases', 'DBMS', 'SQL', 'PostgreSQL']
        }
      ],
      organizations: [
        {
          id: 1,
          name: 'Himpunan Mahasiswa Informatika (HMIF) ITENAS',
          logo: '/img/experience/hmif.png',
          type: '2 yrs 5 mos',
          location: 'Bandung, West Java · On-site',
          roles: [
            {
              title: 'Chairman of HMIF Itenas',
              period: 'Jan 2025 – Dec 2025',
              description: 'Led HMIF Itenas to foster collaboration, innovation, and member self-development. Designed the administration period, aligned strategic plans with association goals, and managed department and division performance.',
              skills: ['Leadership', 'Strategic Planning']
            },
            {
              title: 'Head of Internal Audit',
              period: 'Jul 2024 – Jan 2025',
              description: 'Ensured organizational activities complied with policies and standards by developing audit plans, analyzing data, preparing reports, and delivering recommendations for transparency and accountability.',
              skills: ['Audit Management']
            },
            {
              title: 'Chairman of Election Commission',
              period: 'Mar 2024 – Jul 2024',
              description: 'Orchestrated transparent and fair student elections from registration to voting, establishing regulations, coordinating outreach, and strengthening confidence in the democratic process.',
              skills: ['Event Planning', 'Event Management']
            },
            {
              title: 'Staff of Supervision and Enforcement Division',
              period: 'Aug 2023 – Jun 2024',
              description: 'Monitored organizational activities and policies through routine inspections, investigation of violations, and recommendations to maintain transparency and member compliance.',
              skills: ['Supervisory Skills']
            }
          ]
        },
        {
          id: 2,
          name: 'Badan Eksekutif Keluarga Mahasiswa Itenas',
          logo: '/img/experience/km-itenas.jpg',
          type: 'Part-time',
          location: 'Bandung, West Java · On-site',
          roles: [
            {
              title: 'Staff of the Ministry of Internal Affairs',
              period: 'Nov 2023 – Oct 2024',
              description: 'Fostered harmony and cooperation among campus student associations through regular communication, collaboration guidelines, joint activities, and conflict resolution.',
              skills: ['Communication', 'Collaboration']
            }
          ]
        }
      ],
      tech: [
        {
          id: 1,
          name: 'Python',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
          status: 'ML, Data & Backend',
          size: 'xl'
        },
        {
          id: 2,
          name: 'PyTorch',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
          status: 'Deep Learning',
          size: 'xl'
        },
        {
          id: 3,
          name: 'TensorFlow',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
          status: 'Deep Learning',
          size: 'lg'
        },
        {
          id: 4,
          name: 'Scikit-learn',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg',
          status: 'Machine Learning',
          size: 'lg'
        },
        {
          id: 5,
          name: 'Pandas',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
          status: 'Data & ETL',
          lightBg: true,
          size: 'md'
        },
        {
          id: 6,
          name: 'Streamlit',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg',
          status: 'Data Apps',
          size: 'lg'
        },
        {
          id: 7,
          name: 'Plotly',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/plotly/plotly-original.svg',
          status: 'Data Visualization',
          size: 'md'
        },
        {
          id: 8,
          name: 'Flask',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
          status: 'REST API',
          lightBg: true,
          size: 'lg'
        },
        {
          id: 9,
          name: 'Vue.js',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
          status: 'Frontend Framework',
          size: 'xl'
        },
        {
          id: 10,
          name: 'React.js',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
          status: 'Frontend Library',
          size: 'xl'
        },
        {
          id: 11,
          name: 'Flutter',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
          status: 'Mobile Development',
          size: 'lg'
        },
        {
          id: 12,
          name: 'Laravel',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
          status: 'Fullstack Web',
          size: 'xl'
        },
        {
          id: 13,
          name: 'JavaScript',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
          status: 'Web Development',
          size: 'md'
        },
        {
          id: 14,
          name: 'Tailwind CSS',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
          status: 'UI Styling',
          size: 'lg'
        },
        {
          id: 15,
          name: 'PostgreSQL',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
          status: 'Relational DB',
          size: 'lg'
        },
        {
          id: 16,
          name: 'MySQL',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
          status: 'Relational DB',
          size: 'md'
        },
      ],
      tools: [
        {
          id: 1,
          name: 'Git',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
          status: 'Version Control',
          size: 'xl'
        },
        {
          id: 2,
          name: 'GitHub',
          imageUrl: 'https://icon-library.com/images/github-icon-white/github-icon-white-6.jpg',
          status: 'Git Hosting',
          size: 'xl'
        },
        {
          id: 3,
          name: 'VS Code',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
          status: 'Code Editor',
          size: 'xl'
        },
        {
          id: 4,
          name: 'Google Colab',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecolab/googlecolab-original.svg',
          status: 'ML Notebooks',
          size: 'lg'
        },
        {
          id: 5,
          name: 'Jupyter',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
          status: 'Data Notebooks',
          size: 'md'
        },
        {
          id: 6,
          name: 'Postman',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
          status: 'API Testing',
          size: 'lg'
        },
        {
          id: 7,
          name: 'Selenium',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg',
          status: 'Test Automation',
          size: 'md'
        },
        {
          id: 8,
          name: 'Vite',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
          status: 'Build Tool',
          size: 'md'
        },
        {
          id: 9,
          name: 'Vercel',
          imageUrl: 'https://assets.vercel.com/image/upload/front/favicon/vercel/180x180.png',
          status: 'Deployment',
          lightBg: true,
          size: 'lg'
        },
        {
          id: 10,
          name: 'AWS Cloud',
          imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
          status: 'Cloud & Deploy',
          lightBg: true,
          size: 'lg'
        },
      ]
    };
  },
  methods: {
    getBubbleClass(size) {
      if (size === 'xl') {
        return 'px-5 py-3.5 sm:px-6 sm:py-4 gap-3 sm:gap-3.5 border-[#add8e6]/30 bg-[#1a2028]/90';
      }
      if (size === 'lg') {
        return 'px-4 py-3 sm:px-5 sm:py-3.5 gap-2.5 sm:gap-3 border-white/15 bg-[#16171b]/85';
      }
      return 'px-3.5 py-2.5 sm:px-4 sm:py-3 gap-2.5 border-white/10 bg-[#16171b]/75';
    },
    getIconClass(size) {
      if (size === 'xl') return 'h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14';
      if (size === 'lg') return 'h-9 w-9 sm:h-11 sm:w-11';
      return 'h-8 w-8 sm:h-9 sm:w-9';
    },
    getNameClass(size) {
      if (size === 'xl') return 'text-sm sm:text-base md:text-lg font-bold';
      if (size === 'lg') return 'text-xs sm:text-sm md:text-base font-semibold';
      return 'text-xs sm:text-sm font-medium';
    }
  }
}
</script>

<template>
  <div class="px-3 sm:px-6 md:px-10 py-8 md:py-12 space-y-8 md:space-y-12">
    <!-- About Card -->
    <article class="bg-[#15161a] px-4 py-5 sm:px-6 sm:py-7 md:px-10 md:py-9 text-left border border-[#26282e] rounded-xl text-blue-50">
      <header class="mb-5 md:mb-6">
        <span class="section-eyebrow inline-block mb-1.5">01 — About</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          About Me
        </h2>
      </header>

      <section class="flex flex-col items-center gap-5 md:flex-row md:gap-12">
        <div class="flex justify-center flex-shrink-0">
          <img
            class="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 object-cover rounded-full border-2 border-blue-200/30 fadein-up"
            src="/img/profile.png"
            alt="Muhamad Ramadika"
          >
        </div>

        <div class="flex-1 text-xs sm:text-sm md:text-base text-gray-200 leading-relaxed text-left sm:text-justify space-y-3 md:space-y-4">
          <p class="fadein-slide fadeins-1">
            Hello! My name is Muhamad Ramadika Ardiansyah, S.Kom., but you can call me Rama. I am an Informatics Engineering graduate from the National Institute of Technology (ITENAS) Bandung, graduating with Cumlaude honors (GPA 3.75/4.00).
          </p>
          <p class="fadein-slide fadeins-2">
            I focus on data engineering, machine learning, and fullstack software development. Currently, I contribute as a Technical Staff Intern in the Instrumentation, Data, and Information Team at PVMBG (Kementerian ESDM), supporting geospatial data processing, information systems, and IT infrastructure security.
          </p>
          <p class="fadein-slide fadeins-3">
            Beyond technical work, I have built strong leadership and collaboration skills through academic roles—including coordinating Machine Learning and Database labs—as well as serving as Chairman of HMIF Itenas 2025. I believe in combining technical depth with clear communication to build reliable, impactful solutions.
          </p>
        </div>
      </section>
    </article>

    <!-- Education Section -->
    <article class="text-left text-blue-50">
      <header class="mb-5 md:mb-6">
        <span class="section-eyebrow inline-block mb-1.5">01.1 — Education</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Education
        </h2>
      </header>

      <div class="rounded-xl border border-[#26282e] bg-[#15161a] p-4 sm:p-5 md:p-7 hover:border-[#add8e6]/40 transition-colors">
        <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
          <div class="flex items-start gap-3 sm:gap-4 min-w-0">
            <div class="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 flex-shrink-0 rounded-xl bg-white/95 p-1.5 flex items-center justify-center overflow-hidden shadow-sm">
              <img
                src="/img/experience/itenas.png"
                alt="Institut Teknologi Nasional (ITENAS)"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-contain"
              >
            </div>
            <div class="min-w-0">
              <h3 class="text-base sm:text-lg md:text-xl font-semibold text-white leading-snug">
                Institut Teknologi Nasional (ITENAS) Bandung
              </h3>
              <p class="text-xs sm:text-sm md:text-base text-blue-200 font-medium mt-0.5">
                Bachelor of Informatics Engineering (S.Kom.)
              </p>
              <div class="flex flex-wrap gap-1.5 sm:gap-2 mt-2.5">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-[#add8e6]/15 text-[#add8e6] border border-[#add8e6]/35">
                  <i class="fas fa-award text-[10px]"></i> Cumlaude
                </span>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-white/5 text-gray-200 border border-[#383838]">
                  GPA 3.75 / 4.00
                </span>
              </div>
            </div>
          </div>

          <div class="text-xs sm:text-right flex-shrink-0 flex sm:block items-center justify-between gap-2 pt-1 sm:pt-0">
            <div class="text-gray-200 font-medium text-xs sm:text-sm">Sep 2022 – Sep 2026</div>
            <div class="text-gray-400 sm:mt-0.5">Bandung, West Java</div>
          </div>
        </div>

        <div class="mt-5 pt-4 border-t border-[#2f2f31] text-xs sm:text-sm text-gray-300 leading-relaxed">
          <span class="text-white font-medium">Final Year Thesis:</span>
          Implementation of Deep Learning for Motor Imagery Classification Based on 4-Channel Electroencephalogram (Muse S Gen 2) — evaluating 4 architectures across 28 subjects with Grad-CAM interpretability and edge-efficiency analysis.
        </div>
      </div>
    </article>

    <!-- Experience Section -->
    <article class="text-left text-blue-50">
      <header class="mb-5 md:mb-6">
        <span class="section-eyebrow inline-block mb-1.5">01.2 — Experience</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Experience
        </h2>
      </header>

      <section>
        <div class="mb-6">
          <ul class="flex flex-wrap gap-2 text-sm font-medium">
            <li>
              <button
                class="px-4 py-2.5 rounded-lg transition-colors"
                :class="activeExpTab === 1 ? 'text-blue-200 bg-blue-200/10 border border-blue-200/40' : 'text-gray-400 hover:text-white border border-transparent'"
                @click="activeExpTab = 1"
              >
                Work Experience
              </button>
            </li>
            <li>
              <button
                class="px-4 py-2.5 rounded-lg transition-colors"
                :class="activeExpTab === 2 ? 'text-blue-200 bg-blue-200/10 border border-blue-200/40' : 'text-gray-400 hover:text-white border border-transparent'"
                @click="activeExpTab = 2"
              >
                Organization
              </button>
            </li>
          </ul>
        </div>

        <!-- Work Experience Timeline -->
        <div v-show="activeExpTab === 1" class="relative border-l border-[#383838] ml-1.5 sm:ml-2.5 space-y-4 sm:space-y-6">
          <div
            v-for="exp in workExperiences"
            :key="exp.id"
            class="relative pl-4 sm:pl-6 md:pl-8"
          >
            <span class="absolute -left-[6px] sm:-left-[7px] top-5 sm:top-6 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-[#add8e6] ring-4 ring-[#121212]"></span>
            <div class="rounded-xl border border-[#383838] bg-[#1e1e1f] p-3.5 sm:p-5 md:p-6 hover:border-blue-200/40 transition-colors">
              <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <div class="flex items-start gap-3 sm:gap-3.5 min-w-0">
                  <div class="h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 flex-shrink-0 rounded-xl bg-white/95 p-1.5 flex items-center justify-center overflow-hidden shadow-sm">
                    <img
                      :src="exp.logo"
                      :alt="exp.company"
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-contain"
                    >
                  </div>
                  <div class="min-w-0">
                    <h3 class="text-sm sm:text-base md:text-lg font-semibold text-white leading-snug">
                      {{ exp.role }}
                    </h3>
                    <p class="text-xs sm:text-sm text-blue-200 font-medium mt-0.5">
                      {{ exp.company }}
                      <span class="text-gray-400 font-normal"> · {{ exp.type }}</span>
                    </p>
                  </div>
                </div>
                <div class="text-[11px] sm:text-xs text-gray-400 sm:text-right flex-shrink-0 flex sm:block items-center justify-between gap-2">
                  <div class="text-gray-200 font-medium">{{ exp.period }}</div>
                  <div class="sm:mt-0.5">{{ exp.location }}</div>
                </div>
              </div>
              <p class="text-xs sm:text-sm text-gray-300 leading-relaxed mt-2.5 sm:mt-3">
                {{ exp.description }}
              </p>
              <div v-if="exp.skills && exp.skills.length" class="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                <span
                  v-for="skill in exp.skills"
                  :key="skill"
                  class="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-medium rounded-md bg-blue-200/10 text-blue-200 border border-blue-200/25"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Organization Timeline -->
        <div v-show="activeExpTab === 2" class="relative border-l border-[#383838] ml-1.5 sm:ml-2.5 space-y-4 sm:space-y-6">
          <div
            v-for="org in organizations"
            :key="org.id"
            class="relative pl-4 sm:pl-6 md:pl-8"
          >
            <span class="absolute -left-[6px] sm:-left-[7px] top-5 sm:top-6 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-[#add8e6] ring-4 ring-[#121212]"></span>
            <div class="rounded-xl border border-[#383838] bg-[#1e1e1f] p-3.5 sm:p-5 md:p-6 hover:border-blue-200/40 transition-colors">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-[#2f2f31]">
                <div class="flex items-center gap-3 sm:gap-3.5 min-w-0">
                  <div class="h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 flex-shrink-0 rounded-xl bg-white/95 p-1.5 flex items-center justify-center overflow-hidden shadow-sm">
                    <img
                      :src="org.logo"
                      :alt="org.name"
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-contain"
                    >
                  </div>
                  <div class="min-w-0">
                    <h3 class="text-sm sm:text-base md:text-lg font-semibold text-white leading-snug">
                      {{ org.name }}
                    </h3>
                    <p class="text-[11px] sm:text-xs text-gray-400 mt-0.5">{{ org.location }}</p>
                  </div>
                </div>
                <span class="text-xs text-blue-200 font-medium flex-shrink-0">{{ org.type }}</span>
              </div>

              <div class="space-y-5">
                <div
                  v-for="(role, idx) in org.roles"
                  :key="role.title"
                  :class="idx > 0 ? 'pt-4 border-t border-[#2f2f31]/70' : ''"
                >
                  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h4 class="text-sm md:text-base font-medium text-white">
                      {{ role.title }}
                    </h4>
                    <span class="text-xs text-gray-300 flex-shrink-0">{{ role.period }}</span>
                  </div>
                  <p class="text-xs sm:text-sm text-gray-300 leading-relaxed mt-2">
                    {{ role.description }}
                  </p>
                  <div v-if="role.skills && role.skills.length" class="flex flex-wrap gap-2 mt-3">
                    <span
                      v-for="skill in role.skills"
                      :key="skill"
                      class="px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-md bg-blue-200/10 text-blue-200 border border-blue-200/25"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>

    <!-- Tech & Skills -->
    <article class="text-left text-blue-50">
      <header class="mb-5 md:mb-6">
        <span class="section-eyebrow inline-block mb-1.5">01.3 — Capabilities</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Tech &amp; Skills
        </h2>
      </header>

      <section class="relative">
        <div class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <ul class="flex flex-wrap gap-2 text-sm font-medium">
            <li>
              <button
                class="px-4 py-2 rounded-full transition-all"
                :class="activeTab === 1 ? 'bg-[#add8e6] text-[#0e1116] font-semibold shadow-lg shadow-[#add8e6]/15' : 'text-gray-300 bg-white/[0.04] border border-white/10 hover:text-white hover:border-[#add8e6]/40'"
                @click="activeTab = 1"
              >
                Tech Stack
                <span class="font-mono text-[11px] ml-1 opacity-70">{{ tech.length }}</span>
              </button>
            </li>
            <li>
              <button
                class="px-4 py-2 rounded-full transition-all"
                :class="activeTab === 2 ? 'bg-[#add8e6] text-[#0e1116] font-semibold shadow-lg shadow-[#add8e6]/15' : 'text-gray-300 bg-white/[0.04] border border-white/10 hover:text-white hover:border-[#add8e6]/40'"
                @click="activeTab = 2"
              >
                Tools
                <span class="font-mono text-[11px] ml-1 opacity-70">{{ tools.length }}</span>
              </button>
            </li>
          </ul>
          <span class="hidden sm:inline font-mono text-[11px] text-gray-400">
            Hover a badge to see focus area
          </span>
        </div>

        <!-- Floating Tech Stack Cloud -->
        <div
          v-show="activeTab === 1"
          class="relative z-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 py-4 max-w-6xl mx-auto"
        >
          <div
            v-for="(item, idx) in tech"
            :key="item.id"
            class="float-bubble group relative flex cursor-pointer items-center rounded-2xl border backdrop-blur-md shadow-lg shadow-black/25 hover:border-[#add8e6]/75 hover:bg-[#1e232c]/95 hover:shadow-[#add8e6]/15"
            :class="getBubbleClass(item.size)"
            :style="{
              '--float-duration': (3.6 + (idx % 5) * 0.45) + 's',
              '--float-delay': ((idx % 7) * -0.55) + 's',
              '--float-dist': (idx % 2 === 0 ? '-6px' : '-9px')
            }"
          >
            <div
              class="flex flex-shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
              :class="[getIconClass(item.size), item.lightBg ? 'bg-white/95 p-1.5' : 'bg-white/[0.04] p-1']"
            >
              <img
                :alt="item.name"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-contain drop-shadow"
                :src="item.imageUrl"
              >
            </div>
            <div class="flex flex-col leading-tight">
              <span
                class="text-white whitespace-nowrap group-hover:text-[#add8e6] transition-colors"
                :class="getNameClass(item.size)"
              >
                {{ item.name }}
              </span>
              <span class="status-pill font-mono text-[10px] sm:text-[11px] text-blue-200/90 whitespace-nowrap">
                {{ item.status }}
              </span>
            </div>
          </div>
        </div>

        <!-- Floating Tools Cloud -->
        <div
          v-show="activeTab === 2"
          class="relative z-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 py-4 max-w-6xl mx-auto"
        >
          <div
            v-for="(item, idx) in tools"
            :key="item.id"
            class="float-bubble group relative flex cursor-pointer items-center rounded-2xl border backdrop-blur-md shadow-lg shadow-black/25 hover:border-[#add8e6]/75 hover:bg-[#1e232c]/95 hover:shadow-[#add8e6]/15"
            :class="getBubbleClass(item.size)"
            :style="{
              '--float-duration': (3.8 + (idx % 4) * 0.5) + 's',
              '--float-delay': ((idx % 6) * -0.6) + 's',
              '--float-dist': (idx % 2 === 0 ? '-6px' : '-9px')
            }"
          >
            <div
              class="flex flex-shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
              :class="[getIconClass(item.size), item.lightBg ? 'bg-white/95 p-1.5' : 'bg-white/[0.04] p-1']"
            >
              <img
                :alt="item.name"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-contain drop-shadow"
                :src="item.imageUrl"
              >
            </div>
            <div class="flex flex-col leading-tight">
              <span
                class="text-white whitespace-nowrap group-hover:text-[#add8e6] transition-colors"
                :class="getNameClass(item.size)"
              >
                {{ item.name }}
              </span>
              <span class="status-pill font-mono text-[10px] sm:text-[11px] text-blue-200/90 whitespace-nowrap">
                {{ item.status }}
              </span>
            </div>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<style scoped>
.fadein-slide {
  opacity: 0;
  animation: fadeSlideIn 0.5s ease-out forwards;
}

@keyframes fadeSlideIn {
  0% {
    opacity: 0;
    transform: translateX(24px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

.fadeins-1 {
  animation-delay: 200ms;
}

.fadeins-2 {
  animation-delay: 350ms;
}

.fadeins-3 {
  animation-delay: 500ms;
}

.float-bubble {
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.float-bubble:hover {
  transform: translateY(-4px);
  z-index: 20;
}

.status-pill {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.25s ease, opacity 0.25s ease, margin-top 0.25s ease;
}

.float-bubble:hover .status-pill {
  max-height: 1.25rem;
  opacity: 1;
  margin-top: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .fadein-slide,
  .float-bubble {
    animation: none;
    opacity: 1;
  }
}
</style>
