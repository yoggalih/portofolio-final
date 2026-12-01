const projectsData = {
  engagement: {
    category: "TUGAS AKHIR · MACHINE LEARNING",
    title: "Klasifikasi Engagement Level",
    subtitle:
      "Prediksi tingkat keterlibatan berdasarkan parameter fisiologis dan kondisi lingkungan menggunakan XGBoost & CatBoost.",
    year: "2025 – 2026",
    role: "ML Developer",
    problem:
      "Pengukuran tingkat keterlibatan (engagement) secara manual sering subjektif, tidak konsisten, dan sulit dipantau secara objektif.",
    solution:
      "Membangun model klasifikasi otomatis untuk mengelompokkan kondisi ke dalam 3 kategori (Highly Engaged, Moderately Engaged, Disengaged) berbasis data sensor fisiologis & lingkungan.",
    jobdesk: [
      "Data cleaning, penanganan missing values, dan normalisasi fitur.",
      "Pengelompokan fitur (fisiologis, lingkungan, dan kombinasi).",
      "Pelatihan dan komparasi model XGBoost serta CatBoost.",
      "Evaluasi model menggunakan Accuracy, Precision, Recall, dan F1-Score.",
    ],
    results: [
      { value: "99.50%", label: "Accuracy" },
      { value: "99.72%", label: "Precision" },
      { value: "98.25%", label: "Recall" },
      { value: "98.96%", label: "F1-Score" },
    ],
    resultSummary:
      "Algoritma CatBoost memberikan performa terbaik pada dataset pengujian dan mampu membedakan ketiga kelas keterlibatan secara presisi.",

    images: [
      {
        src: "assets/images/projects/engagement/overview.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
        caption: "Gambaran umum penelitian klasifikasi Engagement Level.",
      },
    ],
    tech: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "Pandas", icon: "devicon-pandas-plain colored" },
      { name: "NumPy", icon: "devicon-numpy-plain colored" },
      { name: "Scikit-Learn", icon: "devicon-scikitlearn-plain colored" },
      { name: "XGBoost", icon: "fa-solid fa-bolt text-primary" },
      { name: "CatBoost", icon: "fa-solid fa-layer-group text-warning" },
    ],
    github:
      "https://github.com/yoggalih/Klasifikasi-Engagement-Level-Fisiologis-dan-Lingkungan-menggunakan-XGBoost-dan-CatBoost",
  },

  tbc: {
    category: "PENGEMBANGAN APLIKASI",
    title: "Sistem Monitoring TBC",
    subtitle:
      "Pengembangan backend untuk pengelolaan data pasien dan monitoring TBC.",
    year: "2025",
    role: "Backend Developer",
    problem:
      "Sistem membutuhkan backend untuk mengelola autentikasi, data pengguna, pasien, dan monitoring TBC.",
    solution:
      "Mengembangkan lima bagian backend utama untuk mendukung fungsi sistem.",
    jobdesk: [
      "Mengembangkan Authentication untuk autentikasi pengguna.",
      "Mengembangkan Patient untuk pengelolaan data pasien.",
      "Mengembangkan Monitoring untuk pengelolaan data monitoring TBC.",
      "Mengembangkan User untuk pengelolaan data pengguna.",
      "Mengembangkan Role untuk pengaturan peran dan hak akses.",
    ],
    results: [],
    resultSummary: "Berkontribusi pada lima modul utama backend sistem.",
    images: [
      {
        src: "assets/images/projects/tbc/tbc.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
      {
        src: "assets/images/projects/tbc/login.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
      {
        src: "assets/images/projects/tbc/tentang.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
      {
        src: "assets/images/projects/tbc/kegiatan.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
    ],
    tech: [
      { name: "PHP", icon: "devicon-php-plain colored" },
      { name: "Laravel", icon: "devicon-laravel-original colored" },
    ],
    github: "https://github.com/syahhrul/Konseling-tbc",
  },

  bangkit: {
    category: "BANGKIT ACADEMY · CLOUD COMPUTING",
    title: "GlowGenius – Sistem Rekomendasi Skincare",
    subtitle:
      "Pengembangan aplikasi web rekomendasi produk skincare berdasarkan jenis produk, tipe kulit, dan permasalahan kulit.",
    year: "2024",
    role: "Web Developer",
    organization: "Bangkit Academy",

    problem:
      "Pengguna membutuhkan bantuan untuk menemukan produk skincare yang sesuai dengan jenis produk, tipe kulit, dan permasalahan kulit yang dialami.",

    solution:
      "Mengembangkan aplikasi web GlowGenius yang menyediakan rekomendasi produk skincare berdasarkan pencocokan kriteria pengguna dengan data produk yang tersedia.",

    jobdesk: [
      "Mengembangkan aplikasi web menggunakan Laravel.",
      "Mengimplementasikan fitur rekomendasi berdasarkan jenis produk dan tipe kulit.",
      "Mengintegrasikan data produk skincare ke dalam database MySQL.",
      "Mengembangkan fitur autentikasi pengguna, meliputi registrasi, login, dan logout.",
      "Membangun antarmuka untuk pemilihan kriteria dan menampilkan hasil rekomendasi produk.",
    ],

    results: [],

    resultSummary:
      "Menghasilkan aplikasi web GlowGenius yang menyediakan rekomendasi produk skincare berdasarkan kriteria dan data produk yang tersedia.",

    images: [
      {
        src: "assets/images/projects/bangkit/beranda.png",
        alt: "Halaman beranda aplikasi GlowGenius",
      },
      {
        src: "assets/images/projects/bangkit/rekomendasi.png",
        alt: "Halaman pemilihan kriteria rekomendasi skincare",
      },
      {
        src: "assets/images/projects/bangkit/hasil.png",
        alt: "Halaman hasil rekomendasi produk skincare",
      },
      {
        src: "assets/images/projects/bangkit/login.png",
        alt: "Halaman login aplikasi GlowGenius",
      },
    ],

    tech: [
      { name: "PHP", icon: "devicon-php-plain colored" },
      { name: "Laravel", icon: "devicon-laravel-original colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
      { name: "MySQL", icon: "devicon-mysql-plain colored" },
      { name: "Vite", icon: "devicon-vitejs-plain colored" },
    ],

    github: "https://github.com/yoggalih/SistemRekomendasiSkincare",
  },
  
  magang: {
    category: "PENGEMBANGAN APLIKASI",
    title: "Sistem Informasi Magang",
    subtitle: "Perancangan dan pengembangan prototype Sistem Informasi Magang.",
    year: "2025",
    role: "Full-Stack Developer",
    organization: "Pengadilan Negeri Klaten Kelas IA",

    problem:
      "Dibutuhkan sistem informasi untuk mendukung pengelolaan kegiatan magang secara terstruktur.",

    solution:
      "Merancang dan mengembangkan prototype Sistem Informasi Magang secara mandiri.",

    jobdesk: [
      "Menganalisis kebutuhan sistem.",
      "Merancang struktur dan alur aplikasi.",
      "Mengembangkan antarmuka aplikasi.",
      "Mengimplementasikan fungsi dan fitur sistem.",
      "Melakukan pengujian aplikasi.",
    ],

    results: [],

    resultSummary:
      "Menghasilkan prototype Sistem Informasi Magang yang dikembangkan secara mandiri.",

    images: [
      {
        src: "assets/images/projects/magang/beranda.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
      {
        src: "assets/images/projects/magang/dashboard.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
      {
        src: "assets/images/projects/magang/form.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
      {
        src: "assets/images/projects/magang/login.png",
        alt: "Gambaran umum proyek klasifikasi engagement level",
      },
    ],
    tech: [
      { name: "PHP", icon: "devicon-php-plain colored" },
      { name: "Laravel", icon: "devicon-laravel-original colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
      { name: "Alpine.js", icon: "devicon-alpinejs-original colored" },
      { name: "Vite", icon: "devicon-vitejs-plain colored" },
      { name: "MySQL", icon: "devicon-mysql-plain colored" },
    ],

    github: "https://github.com/yoggalih/SistemInformasiMagang",
  },
};

function renderProjectImages(images) {
  if (!images || images.length === 0) return "";

  const multiple = images.length > 1;

  return `
    <section class="simple-section project-documentation">

  <!-- Judul di awal section -->
  <h5 class="project-documentation-title">
    <i class="fa-solid fa-images text-primary"></i>
    Dokumentasi Proyek
  </h5>

  <!-- Flex hanya untuk carousel -->
  <div class="project-carousel" id="projectCarousel">
    <div class="project-carousel-track">
      ${images
        .map(
          (image, index) => `
          <div class="project-slide ${index === 0 ? "active" : ""}">
            <div class="project-image-frame">
              <img
                src="${image.src}"
                alt="${image.alt}"
                loading="${index === 0 ? "eager" : "lazy"}"
              >
            </div>

            <div class="project-image-caption">
              <p>${image.caption}</p>
              ${multiple ? `<span>${index + 1} / ${images.length}</span>` : ""}
            </div>
          </div>
        `,
        )
        .join("")}
    </div>

    ${
      multiple
        ? `
        <button class="project-carousel-btn prev" aria-label="Gambar sebelumnya">
          <i class="fa-solid fa-chevron-left"></i>
        </button>

        <button class="project-carousel-btn next" aria-label="Gambar berikutnya">
          <i class="fa-solid fa-chevron-right"></i>
        </button>

        <div class="project-carousel-dots">
          ${images
            .map(
              (_, index) => `
              <button
                class="project-dot ${index === 0 ? "active" : ""}"
                data-index="${index}"
                aria-label="Lihat gambar ${index + 1}"
              ></button>
            `,
            )
            .join("")}
        </div>
        `
        : ""
    }

  </div>
</section>
  `;
}

function initProjectCarousel() {
  const carousel = document.getElementById("projectCarousel");
  if (!carousel) return;

  const slides = carousel.querySelectorAll(".project-slide");
  const dots = carousel.querySelectorAll(".project-dot");

  if (slides.length <= 1) return;

  let currentIndex = 0;
  let autoplay;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function stopAutoplay() {
    clearInterval(autoplay);
  }

  function startAutoplay() {
    stopAutoplay();

    autoplay = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 5000);
  }

  carousel.querySelector(".next").addEventListener("click", () => {
    showSlide(currentIndex + 1);
    startAutoplay();
  });

  carousel.querySelector(".prev").addEventListener("click", () => {
    showSlide(currentIndex - 1);
    startAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.index));
      startAutoplay();
    });
  });

  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);

  startAutoplay();
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id") || "engagement";
  const data = projectsData[projectId] || projectsData.engagement;

  const container = document.getElementById("project-detail");

  container.innerHTML = `
    <div class="container simple-container">
      
      <!-- Navigasi Kembali -->
      <a href="index.html#projects" class="simple-back">
        <i class="fa-solid fa-arrow-left"></i> Kembali ke Proyek
      </a>

      <!-- Header Ringkas -->
      <header class="simple-header">
        <span class="simple-badge">${data.category} · ${data.year}</span>
        <h1>${data.title}</h1>
        <p>${data.subtitle}</p>
      </header>

      <!-- Tech Stack (Logo) -->
 <div class="simple-tech-row">
  ${data.tech
    .map(
      (t) => `
        <span class="simple-tech-pill">
          <i class="${t.icon}"></i>
          ${t.name}
        </span>
      `,
    )
    .join("")}
</div>

      <!-- Masalah & Solusi -->
      <div class="row g-4 simple-grid">
        <div class="col-md-6">
          <div class="simple-card">
            <h6><i class="fa-solid fa-circle-exclamation text-danger"></i> Masalah</h6>
            <p>${data.problem}</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="simple-card">
            <h6><i class="fa-solid fa-lightbulb text-success"></i> Solusi</h6>
            <p>${data.solution}</p>
          </div>
        </div>
      </div>

      <!-- Jobdesk -->
      <div class="simple-section">
        <h5><i class="fa-solid fa-list-check text-primary"></i> Jobdesk & Kontribusi (${data.role})</h5>
        <ul class="simple-list">
          ${data.jobdesk.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>

<!-- Dokumentasi Proyek -->
${renderProjectImages(data.images)}

      <!-- Hasil & Metrik -->
      <div class="simple-section">
        <h5><i class="fa-solid fa-chart-line text-primary"></i> Hasil Utama</h5>
        <div class="row g-3 my-2">
          ${data.results
            .map(
              (r) => `
            <div class="col-6 col-sm-3">
              <div class="simple-stat">
                <strong>${r.value}</strong>
                <span>${r.label}</span>
              </div>
            </div>
          `,
            )
            .join("")}
        </div>
        <p class="mt-3 text-muted">${data.resultSummary}</p>
      </div>

      <!-- Action Bawah -->
      <div class="simple-footer-action">
        <a href="${data.github}" target="_blank" rel="noopener" class="btn-primary-custom">
          <i class="fa-brands fa-github"></i> Lihat Repository
        </a>
        <a href="index.html#projects" class="btn-outline-custom">
          Proyek Lainnya
        </a>
      </div>

    </div>
  `;
  initProjectCarousel();
});
