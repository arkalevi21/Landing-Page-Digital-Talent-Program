export interface BidangSpec {
  index: string;
  code: string;
  name: string;
  shortName: string;
  partner: string;
  partnerLogo?: string;
  /** Optional companion label shown beside or below the logo */
  partnerLabel?: string;
  partnerLabelPosition?: "side" | "bottom";
  partnerLogoClass?: {
    sm: string;
    md: string;
  };
  partnerLogoRounded?: boolean;
  simpleSummary: string;
  summary: string;
  coreSkills: string[];
  supportingSkills: string[];
  careerProspects: string[];
  tools: string[];
}

export interface CollaborationProject {
  title: string;
  disciplines: string;
  involvedCodes: string[];
  description: string;
}

export interface PhotoAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Fasilitas Kampus" | "Praktik & Tes";
  orientation: "landscape" | "portrait";
}

export interface VideoReelAsset {
  id: string;
  src: string;
  poster: string;
  title: string;
  tag: string;
  duration: string;
}

const rawPortalUrl =
  process.env.NEXT_PUBLIC_PORTAL_URL || "http://localhost:3000";
export const PORTAL_URL = rawPortalUrl.replace(/\/+$/, "");
export const PORTAL_LOGIN_URL = `${PORTAL_URL}/login`;

export const HERO_METRICS = [
  {
    value: "4.71/5",
    label: "Evaluasi Mitra Industri",
    detail: "Implementasi DTP Tahun Ajaran 2025/2026",
  },
  {
    value: "4.53/5",
    label: "Evaluasi Siswa DTP",
    detail: "Implementasi DTP Tahun Ajaran 2025/2026",
  },
  {
    value: "100%",
    label: "Proyek Relevan Industri",
    detail: "Dinilai Baik hingga Sangat Baik oleh mitra",
  },
  {
    value: "9 Bidang",
    label: "Spesialisasi Keahlian",
    detail: "Untuk Kelas XI Jurusan SIJA & TJAT",
  },
] as const;

export const STUDENT_BENEFITS = [
  {
    title: "Pembelajaran Berbasis Industri",
    desc: "Materi diselaraskan dengan standar dan kebutuhan kerja dunia teknologi.",
  },
  {
    title: "Pendampingan Mentor Profesional",
    desc: "Sinergi guru internal sekolah di hari Rabu dan praktisi mitra di hari Kamis.",
  },
  {
    title: "Pengalaman Mengerjakan Project",
    desc: "Siswa terbiasa menyelesaikan studi kasus dan proyek kolaborasi lintas bidang.",
  },
  {
    title: "Portfolio",
    desc: "Hasil pembelajaran, proyek, sertifikat, dan lomba terdokumentasi sebagai bukti kompetensi.",
  },
  {
    title: "Career Preparation",
    desc: "Pendampingan kesiapan karier termasuk penyusunan CV, GitHub, dan profil LinkedIn.",
  },
] as const;

export const PROGRAM_FOUNDATIONS = [
  "Analisis judul PKL 4 tahun terakhir",
  "Evaluasi PKL",
  "Kebutuhan mitra industri",
  "Kebutuhan lomba",
] as const;

export const LEARNING_RHYTHM = [
  {
    day: "Rabu",
    sessionTitle: "Internal Learning Session",
    lead: "Guru Produktif SMK Telkom Sidoarjo",
    description:
      "Membangun pemahaman teori, fondasi teknis, dan latihan terarah sebelum masuk ke tantangan proyek.",
    focus: [
      "Konsep",
      "Fundamental",
      "Demonstrasi",
      "Simulasi",
      "Latihan Dasar",
    ],
  },
  {
    day: "Kamis",
    sessionTitle: "Industry Practice Session",
    lead: "Praktisi & Mitra Industri",
    description:
      "Menerapkan fondasi hari Rabu secara langsung pada studi kasus, proyek nyata, dan evaluasi standar kerja.",
    focus: [
      "Hands-on Practice",
      "Studi Kasus",
      "Project",
      "Review",
      "Feedback",
      "Best Practice Industry",
    ],
  },
] as const;

export const BIDANG_SPECS: BidangSpec[] = [
  {
    index: "01",
    code: "DEV-01",
    name: "Software Developer",
    shortName: "Software Dev",
    partner: "PT Floo Integra Digital",
    partnerLogo: "/partners/floo.webp",
    partnerLabel: "PT Floo Integra Digital",
    partnerLabelPosition: "bottom",
    partnerLogoClass: { sm: "h-4", md: "h-6" },
    simpleSummary:
      "Belajar membuat website dan aplikasi dari nol sampai siap dipakai pengguna.",
    summary:
      "Mempelajari cara membuat website dan aplikasi mulai dari merancang database, menulis kode program, menghubungkan data melalui API, hingga mempublikasikan aplikasi.",
    coreSkills: [
      "Algoritma, HTML, CSS & JavaScript",
      "PHP / Laravel & Database",
      "REST API & Integrasi Data",
      "Git, Docker & Linux",
      "Deployment Aplikasi",
    ],
    supportingSkills: [
      "UI/UX Fundamental",
      "Wireframing",
      "Git Collaboration",
      "AI Coding Assistant",
      "Agile Development & Testing",
    ],
    careerProspects: [
      "Software Developer",
      "Backend Developer",
      "Frontend Developer",
      "Full Stack Developer",
    ],
    tools: ["VS Code", "GitHub", "Laravel", "MySQL", "Postman", "Docker", "Linux", "Figma"],
  },
  {
    index: "02",
    code: "NSA-01",
    name: "Network System Administrator",
    shortName: "Network SysAdmin",
    partner: "PT Radnet Digital Indonesia",
    partnerLogo: "/partners/radnet.webp",
    partnerLabel: "PT Radnet Digital Indonesia",
    partnerLabelPosition: "bottom",
    partnerLogoClass: { sm: "h-5", md: "h-7" },
    simpleSummary:
      "Belajar mengatur server agar jaringan dan layanan digital berjalan stabil serta aman.",
    summary:
      "Mempelajari cara mengelola server agar dapat digunakan bersama secara aman, stabil, serta mendukung berbagai layanan di lingkungan sekolah maupun perusahaan.",
    coreSkills: [
      "Linux Server & Windows Server",
      "Virtualization (VMware / Proxmox)",
      "Active Directory",
      "DNS & DHCP Services",
      "Web & Database Server",
      "Backup, Recovery & Server Security",
    ],
    supportingSkills: [
      "Server Troubleshooting",
      "Technical Documentation",
      "Basic Automation (Python)",
      "AI Productivity",
      "IT Service Management",
    ],
    careerProspects: [
      "System Administrator",
      "Network Administrator",
      "NOC Engineer",
    ],
    tools: ["Ubuntu Server", "Windows Server", "VMware", "Proxmox", "Docker", "VirtualBox"],
  },
  {
    index: "03",
    code: "NIE-01",
    name: "Network Infrastructure Engineer",
    shortName: "Network Infra",
    partner: "PT Global Infra Teknologi",
    partnerLogo: "/partners/pt-global.webp",
    partnerLabel: "PT Global Infra Teknologi",
    partnerLabelPosition: "bottom",
    partnerLogoClass: { sm: "h-4", md: "h-5" },
    simpleSummary:
      "Belajar memasang kabel fiber optik, router, dan perangkat jaringan dari lab hingga gedung.",
    summary:
      "Pembangunan dan pengelolaan infrastruktur jaringan komputer serta telekomunikasi, mulai dari instalasi fiber optik, konfigurasi perangkat, hingga pengujian sesuai standar industri.",
    coreSkills: [
      "Desain Infrastruktur Jaringan",
      "Terminasi Jaringan Fiber Optic",
      "Konfigurasi OLT, ONT, MikroTik, AP & IP CCTV",
      "Pengujian, Analisis & Evaluasi Fiber Optic",
    ],
    supportingSkills: [
      "Dasar Sistem Telekomunikasi",
      "Media Transmisi Jaringan",
      "Model OSI & TCP/IP",
      "IP Addressing & Subnetting",
      "Parameter Sinyal Telekomunikasi",
    ],
    careerProspects: [
      "Drafter",
      "Network Engineer",
      "Core Network Engineer",
    ],
    tools: ["Ubuntu Server", "Windows Server", "MikroTik", "VMware", "Proxmox"],
  },
  {
    index: "04",
    code: "VCD-01",
    name: "Visual Communication Designer",
    shortName: "Visual Design",
    partner: "Lakku Studio",
    partnerLogo: "/partners/lakku.webp",
    partnerLogoClass: { sm: "h-5", md: "h-7" },
    simpleSummary:
      "Belajar membuat desain grafis, tampilan aplikasi (UI), ilustrasi, foto, video, dan animasi.",
    summary:
      "Mempelajari cara merancang komunikasi visual melalui desain grafis, UI Design, ilustrasi, motion graphic, fotografi, videografi, dan editorial design sesuai kebutuhan industri.",
    coreSkills: [
      "Graphic Design & Branding Visual Identity",
      "Editorial & Packaging Design",
      "UI Design & Prototype",
      "Motion Graphic",
      "Photography, Videography & Film Production",
      "Digital Illustration",
    ],
    supportingSkills: [
      "Typography & Color Theory",
      "Layout & Grid System",
      "Design Thinking",
      "Storytelling Visual",
      "AI for Design Productivity",
      "Project Management & Presentasi",
    ],
    careerProspects: [
      "Graphic Designer",
      "Visual Communication Designer",
      "Brand & UI Designer",
      "Motion Graphic & Multimedia Designer",
    ],
    tools: [
      "Adobe Illustrator",
      "Photoshop",
      "InDesign",
      "Figma",
      "After Effects",
      "Premiere Pro",
      "Lightroom",
      "Blender",
    ],
  },
  {
    index: "05",
    code: "IOT-01",
    name: "Internet of Things (IoT) Engineer",
    shortName: "IoT Engineer",
    partner: "Teknoprivat",
    partnerLogo: "/partners/teknoprivat.webp",
    partnerLabel: "Teknoprivat",
    partnerLogoClass: { sm: "h-4", md: "h-5" },
    simpleSummary:
      "Belajar merakit perangkat pintar bersensor yang bisa dipantau dan dikendalikan lewat internet.",
    summary:
      "Mempelajari cara menghubungkan perangkat elektronik dengan internet sehingga dapat melakukan monitoring, pengendalian, dan otomasi secara real-time.",
    coreSkills: [
      "ESP32 & MicroPython Programming",
      "Sensor & Actuator Integration",
      "IoT Communication (HTTP & MQTT)",
      "IoT Dashboard & Flask Web Development",
      "SQLite Database, PLC & HMI",
    ],
    supportingSkills: [
      "Basic Electronics",
      "Python Programming",
      "Basic Networking",
      "AI Productivity",
      "Technical Documentation",
    ],
    careerProspects: [
      "IoT Engineer",
      "Embedded System Engineer",
      "Automation Engineer",
      "Smart Device Developer",
    ],
    tools: [
      "ESP32",
      "MicroPython",
      "Thonny IDE",
      "VS Code",
      "Flask",
      "SQLite",
      "MQTT (Mosquitto)",
      "Postman",
    ],
  },
  {
    index: "06",
    code: "CLD-01",
    name: "Cloud Engineer",
    shortName: "Cloud Engineer",
    partner: "Google Cloud Dev",
    partnerLogo: "/partners/google-cloud.webp",
    partnerLogoClass: { sm: "h-3.5", md: "h-[18px]" },
    simpleSummary:
      "Belajar menaruh dan menjaga aplikasi agar tetap online dan otomatis berjalan di layanan cloud.",
    summary:
      "Mempelajari cara mengelola server berbasis cloud untuk menyimpan data, menjalankan aplikasi, melakukan deployment, serta memonitor layanan digital.",
    coreSkills: [
      "Dasar Cloud Computing & Linux Server",
      "Virtualisasi, Docker & Containerization",
      "Cloud Storage & Cloud Deployment",
      "CI/CD Dasar & Monitoring Server",
      "Infrastructure as Code & Cloud Security Dasar",
    ],
    supportingSkills: [
      "Dasar Jaringan Komputer",
      "Bash Scripting & Python Dasar",
      "Git & GitHub",
      "DevOps Culture",
      "Dokumentasi Teknis",
    ],
    careerProspects: [
      "Cloud Engineer",
      "Cloud Administrator",
      "Junior DevOps Engineer",
      "Cloud Support Engineer",
    ],
    tools: [
      "Ubuntu Server",
      "Docker",
      "GitHub Actions",
      "Nginx",
      "AWS",
      "Google Cloud (GCP)",
      "Microsoft Azure",
      "Grafana",
      "Prometheus",
    ],
  },
  {
    index: "07",
    code: "AIS-01",
    name: "Artificial Intelligence (AI) Specialist",
    shortName: "AI Specialist",
    partner: "Telkom University",
    partnerLogo: "/partners/telu.webp",
    partnerLogoClass: { sm: "h-4", md: "h-6" },
    simpleSummary:
      "Belajar melatih komputer mengolah data, mengenali gambar atau teks, dan membuat fitur AI.",
    summary:
      "Berfokus pada pengembangan teknologi Artificial Intelligence melalui analisis data, Machine Learning, Natural Language Processing (NLP), Computer Vision, serta implementasi model AI.",
    coreSkills: [
      "Python & Data Collection / EDA",
      "Machine Learning & Deep Learning Dasar",
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Model Training, Evaluation & Deployment",
    ],
    supportingSkills: [
      "Statistika & Aljabar Linear Dasar",
      "Database Dasar & Cloud Dasar",
      "API Integration & Data Visualization",
      "Design Thinking",
      "Git & GitHub",
    ],
    careerProspects: [
      "AI Engineer",
      "Machine Learning Engineer",
      "NLP / Computer Vision Engineer",
      "Data Analyst / Junior Data Scientist",
    ],
    tools: [
      "Python",
      "Jupyter Notebook",
      "Google Colab",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "OpenCV",
      "Hugging Face",
    ],
  },
  {
    index: "08",
    code: "DMS-01",
    name: "Digital Marketing Specialist",
    shortName: "Digital Marketing",
    partner: "PT Titian Kreatif Solutama",
    partnerLogo: "/partners/titian-kreatif.webp",
    partnerLabel: "PT Titian Kreatif Solutama",
    partnerLabelPosition: "bottom",
    partnerLogoClass: { sm: "h-4", md: "h-6" },
    simpleSummary:
      "Belajar memasarkan produk lewat media sosial, konten kreatif, iklan digital, dan analisis performa.",
    summary:
      "Mempelajari strategi pemasaran digital melalui media sosial, pembuatan konten, optimasi mesin pencari (SEO/SEM), iklan digital, serta analisis performa kampanye.",
    coreSkills: [
      "Market Research & Buyer Persona",
      "Branding, Copywriting & Content Marketing",
      "Social Media & Video Marketing",
      "SEO, SEM & Digital Advertising",
      "Marketplace Management & Analytics",
    ],
    supportingSkills: [
      "Consumer Behavior & BMC",
      "Digital Entrepreneurship",
      "Public Speaking & Business Presentation",
      "AI for Marketing Productivity",
      "CRM & Reporting",
    ],
    careerProspects: [
      "Digital Marketing Specialist",
      "Social Media & Content Strategist",
      "SEO / SEM Specialist",
      "Performance Marketing Analyst",
    ],
    tools: [
      "Google Analytics 4",
      "Google Search Console",
      "Google Ads",
      "Meta Ads Manager",
      "Looker Studio",
      "Canva",
      "CapCut",
      "HubSpot CRM",
    ],
  },
  {
    index: "09",
    code: "SEC-01",
    name: "Cyber Security Specialist",
    shortName: "Cyber Security",
    partner: "Cybersecurity.or.id",
    partnerLogo: "/partners/cybersecurity.webp",
    partnerLabel: "Cybersecurity.or.id",
    partnerLogoClass: { sm: "h-5", md: "h-7" },
    partnerLogoRounded: true,
    simpleSummary:
      "Belajar menguji celah keamanan sistem, melindungi jaringan, dan menjaga data dari ancaman siber.",
    summary:
      "Mempelajari keamanan sistem informasi, jaringan, aplikasi, dan data melalui identifikasi kerentanan, pengujian keamanan, serta penerapan kontrol keamanan.",
    coreSkills: [
      "Linux & Network Security",
      "Infrastructure Hardening & Firewall",
      "Vulnerability Assessment & Penetration Testing",
      "Web Security & Digital Forensics",
      "SOC Monitoring & Incident Response",
    ],
    supportingSkills: [
      "TCP/IP & Windows Administration",
      "Python Programming Dasar",
      "Virtualization & Cloud Security",
      "Security Documentation",
      "AI Security Awareness",
    ],
    careerProspects: [
      "Cyber Security Specialist",
      "Security & SOC Analyst",
      "Penetration Tester",
      "Incident Response Analyst",
    ],
    tools: [
      "Kali Linux",
      "Wireshark",
      "Nmap",
      "Burp Suite",
      "Metasploit",
      "OWASP ZAP",
      "Autopsy",
      "Splunk",
    ],
  },
];

export const COLLABORATION_PROJECTS: CollaborationProject[] = [
  {
    title: "Smart School Ecosystem",
    disciplines: "AI · IoT · Software · Cloud · Cyber · Network · VCD · Digital Marketing",
    involvedCodes: ["DEV-01", "NSA-01", "NIE-01", "VCD-01", "IOT-01", "CLD-01", "AIS-01", "DMS-01", "SEC-01"],
    description: "Platform terpadu untuk layanan akademik, perangkat pintar, jaringan, dan publikasi sekolah.",
  },
  {
    title: "Smart Parking",
    disciplines: "IoT · AI · Software · Cloud · VCD",
    involvedCodes: ["IOT-01", "AIS-01", "DEV-01", "CLD-01", "VCD-01"],
    description: "Parkir otomatis dengan sensor slot kosong, kamera AI kendaraan, dan aplikasi pantau.",
  },
  {
    title: "Smart Attendance",
    disciplines: "AI · Software · Cloud · Cyber",
    involvedCodes: ["AIS-01", "DEV-01", "CLD-01", "SEC-01"],
    description: "Absensi pengenalan wajah otomatis ke sistem sekolah dengan perlindungan keamanan data.",
  },
  {
    title: "Smart Classroom",
    disciplines: "IoT · AI · Network · Cloud",
    involvedCodes: ["IOT-01", "AIS-01", "NSA-01", "NIE-01", "CLD-01"],
    description: "Kontrol otomatis lampu, suhu, dan perangkat kelas berbasis sensor lewat dashboard cloud.",
  },
  {
    title: "School Digital Service",
    disciplines: "Software · Cloud · Cyber · VCD",
    involvedCodes: ["DEV-01", "CLD-01", "SEC-01", "VCD-01"],
    description: "Aplikasi layanan sekolah berbasis web dan mobile agar informasi siswa cepat diakses.",
  },
  {
    title: "Smart CCTV Analytics",
    disciplines: "AI · IoT · Cloud · Network",
    involvedCodes: ["AIS-01", "IOT-01", "CLD-01", "NSA-01", "NIE-01"],
    description: "Kamera pengawas berbasis AI untuk mendeteksi aktivitas area kampus secara real-time.",
  },
  {
    title: "Digital Company Profile",
    disciplines: "VCD · Software · Digital Marketing",
    involvedCodes: ["VCD-01", "DEV-01", "DMS-01"],
    description: "Desain identitas visual, website profil perusahaan atau UMKM, beserta promosi digitalnya.",
  },
  {
    title: "Smart Greenhouse",
    disciplines: "IoT · AI · Cloud",
    involvedCodes: ["IOT-01", "AIS-01", "CLD-01"],
    description: "Pemantauan suhu dan kelembapan tanaman lewat sensor IoT serta prediksi AI.",
  },
  {
    title: "Cyber Security Audit",
    disciplines: "Cyber · Cloud · Network · Software",
    involvedCodes: ["SEC-01", "CLD-01", "NSA-01", "NIE-01", "DEV-01"],
    description: "Pengujian kerentanan aplikasi, jaringan, dan server cloud agar sistem aman dari serangan.",
  },
  {
    title: "E-Commerce & Digital Campaign",
    disciplines: "Software · VCD · Digital Marketing · AI",
    involvedCodes: ["DEV-01", "VCD-01", "DMS-01", "AIS-01"],
    description: "Toko online lengkap dengan desain produk, transaksi, analitik AI, dan iklan digital.",
  },
];

export const PHOTO_ASSETS: PhotoAsset[] = [
  {
    id: "fasad",
    src: "/media/kampus-hero.webp",
    alt: "Gedung utama SMK Telkom Sidoarjo dari sudut diagonal",
    caption: "Gedung utama SMK Telkom Sidoarjo.",
    category: "Fasilitas Kampus",
    orientation: "landscape",
  },
  {
    id: "fiber-fokus",
    src: "/media/praktek-fiber-fokus.webp",
    alt: "Siswa mengoperasikan alat fusion splicer saat tes praktik DTP",
    caption: "Tes praktik terminasi fiber optik menggunakan fusion splicer.",
    category: "Praktik & Tes",
    orientation: "landscape",
  },
  {
    id: "presentasi",
    src: "/media/praktek-presentasi.webp",
    alt: "Siswa mempresentasikan hasil pekerjaannya di laptop kepada penguji",
    caption: "Sesi uji lisan dan demo hasil praktik di hadapan penguji.",
    category: "Praktik & Tes",
    orientation: "landscape",
  },
  {
    id: "fiber-top",
    src: "/media/praktek-fiber-top.webp",
    alt: "Dua siswa melakukan penyambungan kabel fiber optik saat tes praktik",
    caption: "Pelaksanaan tes praktik penyambungan kabel fiber optik.",
    category: "Praktik & Tes",
    orientation: "portrait",
  },
  {
    id: "coding-laptop",
    src: "/media/praktek-coding-laptop.webp",
    alt: "Siswa mengerjakan soal praktik pemrograman pada laptop",
    caption: "Pengerjaan tes praktik pemrograman di kelas.",
    category: "Praktik & Tes",
    orientation: "landscape",
  },
  {
    id: "lobi-prestasi",
    src: "/media/kampus-lobi-prestasi.webp",
    alt: "Lobi gedung SMK Telkom Sidoarjo dengan lemari piala prestasi",
    caption: "Lobi prestasi siswa SMK Telkom Sidoarjo.",
    category: "Fasilitas Kampus",
    orientation: "landscape",
  },
  {
    id: "evaluasi-timer",
    src: "/media/praktek-evaluasi-timer.webp",
    alt: "Ruang kelas tes praktik dengan layar penghitung waktu",
    caption: "Suasana ruang tes praktik DTP dengan penghitung waktu di depan kelas.",
    category: "Praktik & Tes",
    orientation: "landscape",
  },
  {
    id: "desain-ui",
    src: "/media/praktek-desain-ui.webp",
    alt: "Tampilan layar pengerjaan desain siswa saat sesi tes praktik",
    caption: "Pengerjaan tugas visual pada layar laptop saat tes praktik.",
    category: "Praktik & Tes",
    orientation: "landscape",
  },
  {
    id: "koridor",
    src: "/media/kampus-koridor.webp",
    alt: "Koridor gedung berwarna merah dan putih SMK Telkom Sidoarjo",
    caption: "Koridor ruang kelas SMK Telkom Sidoarjo.",
    category: "Fasilitas Kampus",
    orientation: "landscape",
  },
  {
    id: "kelas-penuh",
    src: "/media/praktek-kelas-penuh.webp",
    alt: "Suasana ruangan tes praktik DTP yang diikuti siswa kelas XI",
    caption: "Suasana peserta saat mengikuti sesi tes praktik DTP.",
    category: "Praktik & Tes",
    orientation: "landscape",
  },
  {
    id: "gazebo",
    src: "/media/kampus-gazebo.webp",
    alt: "Area gazebo luar ruang SMK Telkom Sidoarjo",
    caption: "Area gazebo dan ruang diskusi di lingkungan sekolah.",
    category: "Fasilitas Kampus",
    orientation: "landscape",
  },
  {
    id: "innovation-lab",
    src: "/media/kampus-innovation-lab.webp",
    alt: "Gedung Innovation Laboratory SMK Telkom Sidoarjo berlogo Telkom Schools",
    caption: "Gedung Innovation Laboratory SMK Telkom Sidoarjo.",
    category: "Fasilitas Kampus",
    orientation: "landscape",
  },
  {
    id: "gedung-lab",
    src: "/media/kampus-gedung-lab.webp",
    alt: "Gedung ruang kelas dan laboratorium tiga lantai SMK Telkom Sidoarjo",
    caption: "Gedung ruang belajar dan laboratorium SMK Telkom Sidoarjo.",
    category: "Fasilitas Kampus",
    orientation: "landscape",
  },
];

export const VIDEO_REELS: VideoReelAsset[] = [
  {
    id: "reel-fiber",
    src: "/videos/reel-fiber-splicing.mp4",
    poster: "/videos/reel-fiber-splicing-poster.webp",
    title: "Terminasi Fiber Optic",
    tag: "Tes Praktik",
    duration: "0:06",
  },
  {
    id: "reel-hardware",
    src: "/videos/reel-hardware-rakit.mp4",
    poster: "/videos/reel-hardware-rakit-poster.webp",
    title: "Praktik Kabel & Perangkat",
    tag: "Tes Praktik",
    duration: "0:07",
  },
  {
    id: "reel-coding",
    src: "/videos/reel-coding-session.mp4",
    poster: "/videos/reel-coding-session-poster.webp",
    title: "Pengerjaan Kode di Kelas",
    tag: "Tes Praktik",
    duration: "0:06",
  },
  {
    id: "reel-team",
    src: "/videos/reel-kolaborasi-tim.mp4",
    poster: "/videos/reel-kolaborasi-tim-poster.webp",
    title: "Suasana Ruang Praktik",
    tag: "Tes Praktik",
    duration: "0:05",
  },
];

export const LONG_ROADMAP = [
  {
    step: "01",
    title: "Common Skills",
    desc: "Membangun kompetensi dasar yang wajib dimiliki seluruh peserta DTP.",
  },
  {
    step: "02",
    title: "Bidang Spesialisasi",
    desc: "Murid memilih dan mendalami satu bidang sesuai minat, bakat, dan kebutuhan industri.",
  },
  {
    step: "03",
    title: "Industry Mentoring",
    desc: "Belajar langsung dari praktisi industri melalui workshop, coaching, guest lecture, dan project review.",
  },
  {
    step: "04",
    title: "Project",
    desc: "Mengimplementasikan kompetensi yang telah dipelajari melalui proyek nyata.",
  },
  {
    step: "05",
    title: "Portfolio & LKS",
    desc: "Hasil pembelajaran, proyek, sertifikat, dan pengalaman lomba didokumentasikan menjadi portofolio profesional.",
  },
  {
    step: "06",
    title: "Praktik Kerja Lapangan (PKL)",
    desc: "Menerapkan kompetensi di dunia kerja melalui pengalaman langsung di mitra industri.",
  },
  {
    step: "07",
    title: "BMW (Bekerja, Melanjutkan, Wirausaha)",
    desc: "Mempersiapkan lulusan yang kompeten, adaptif, dan siap memilih jalur karier setelah lulus.",
  },
] as const;

export const DAT_WEIGHTS = [
  { label: "Logical & Computational Thinking", percent: 30 },
  { label: "Problem Solving", percent: 25 },
  { label: "Digital Literacy", percent: 20 },
  { label: "Creativity & Analytical Thinking", percent: 15 },
  { label: "English for Technology (Dasar)", percent: 10 },
] as const;

export const PARENT_ROLES = [
  {
    title: "Memberikan motivasi",
    detail: "Menjaga semangat dan kepercayaan diri siswa saat mengerjakan proyek industri.",
  },
  {
    title: "Mengingatkan jadwal",
    detail: "Memastikan siswa hadir disiplin pada sesi DTP setiap Rabu dan Kamis.",
  },
  {
    title: "Mendukung project",
    detail: "Memberi ruang eksplorasi dan apresiasi terhadap karya serta portofolio siswa.",
  },
  {
    title: "Mengawasi penggunaan gadget",
    detail: "Mengarahkan pemakaian laptop dan gawai agar tetap fokus untuk belajar & riset.",
  },
  {
    title: "Menjalin komunikasi dengan sekolah",
    detail: "Berdiskusi aktif dengan wali kelas dan pembimbing mengenai progres anak.",
  },
] as const;

export const AUDIENCE_PATHS = [
  {
    role: "Siswa",
    headline: "Temukan bidang yang cocok",
    desc: "Pahami gambaran tiap spesialisasi, proyek lintas bidang, dan prospek karier.",
    cta: "Lihat 9 Bidang",
    href: "#bidang",
  },
  {
    role: "Orang Tua / Wali",
    headline: "Pahami peminatan & progres",
    desc: "Alur seleksi transparan berbasis tes potensi, pendampingan, hingga kesiapan PKL.",
    cta: "Panduan Orang Tua",
    href: "#orang-tua",
  },
  {
    role: "Guru Internal",
    headline: "Sinergi pembinaan Rabu–Kamis",
    desc: "Peran guru produktif dalam membekali fondasi teori serta memantau perkembangan siswa.",
    cta: "Peran Pendidik",
    href: "#ekosistem-peran",
  },
  {
    role: "Mitra Industri",
    headline: "Kolaborasi & mentoring nyata",
    desc: "Berbagi studi kasus, pendampingan praktisi Kamis, hingga evaluasi proyek siswa.",
    cta: "Peluang Kolaborasi",
    href: "#ekosistem-peran",
  },
] as const;

export const PARENT_FAQS = [
  {
    q: "Apakah anak harus sudah bisa pemrograman atau punya skill teknis sebelumnya?",
    a: "Tidak wajib. Program dirancang bertahap: setiap hari Rabu siswa dibekali teori, fundamental, dan latihan dasar bersama guru produktif sekolah sebelum mempraktikkan proyek pada hari Kamis.",
  },
  {
    q: "Bagaimana sekolah menentukan bidang yang sesuai untuk anak?",
    a: "Setiap siswa wajib mencoba minimal 4 bidang pada masa pengenalan dan memilih 3 prioritas minat, lalu dipadukan dengan hasil Digital Aptitude Test (DAT), Career Interview, tes praktik, dan portofolio.",
  },
  {
    q: "Bagaimana jika bidang rekomendasi tes berbeda dengan keinginan awal anak?",
    a: "Sekolah mengundang siswa dan orang tua melalui sesi Career Counseling untuk berdiskusi dan mengevaluasi potensi terbaik agar penempatan tetap realistis dan nyaman dijalani.",
  },
  {
    q: "Bagaimana perkembangan dan hasil belajar anak selama DTP dipantau?",
    a: "Kehadiran, logbook harian, jurnal sesi Rabu–Kamis, hingga dokumentasi karya dan sertifikat siswa terekam di Portal DTP dan berjalan beriringan dengan peran komunikasi wali murid.",
  },
] as const;

export const ECOSYSTEM_ROLES = {
  teacher: {
    tag: "Peran Pendidik",
    title: "Guru Produktif SMK Telkom Sidoarjo",
    desc: "Menjadi fondasi utama keberlanjutan belajar siswa agar materi sekolah nyambung langsung dengan standar praktik industri.",
    points: [
      "Mengampu Internal Learning Session setiap Rabu (konsep, fundamental, & simulasi)",
      "Menyelaraskan kesiapan siswa sebelum praktik langsung di hari Kamis",
      "Memantau presensi, jurnal kelas, logbook harian, dan capaian portofolio di Portal DTP",
    ],
  },
  industry: {
    tag: "Peluang Kolaborasi",
    title: "Mitra & Praktisi Industri",
    desc: "Menghadirkan pengalaman dunia kerja nyata ke ruang kelas XI SIJA & TJAT melalui kolaborasi terstruktur tiap pekan.",
    points: [
      "Mentoring & pendampingan langsung pada Industry Practice Session setiap Kamis",
      "Berbagi studi kasus riil, workshop terapan, dan project review lintas bidang",
      "Evaluasi relevansi kompetensi serta penjajakan kesiapan talenta menuju PKL",
    ],
  },
} as const;
