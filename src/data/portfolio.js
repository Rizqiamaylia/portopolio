export const profile = {
  name: 'Rizqi Anugrah Putri Amaylia',
  brand: 'RIZQI',
  brandAccent: '.A',
  role: 'Data Analyst & Business Analyst Enthusiast',
  location: 'Purwokerto, Indonesia',
  email: 'rizqitrilia958@gmail.com',
  phone: '+6282134746532',
  phoneLabel: '+62 821-3474-6532',
  whatsappUrl: 'https://wa.me/6282134746532',
  linkedin: 'https://www.linkedin.com/in/rizqi-anugrah-putri',
  instagram: 'https://instagram.com/rizqiamaylia_',
  cvUrl: '/docs/rizqi-amaylia-cv-business-data-analyst.pdf',
  summary:
    'Berfokus pada data analysis dan business analysis: mengolah informasi, membaca pola, menyusun laporan, dan menerjemahkan temuan menjadi insight yang mudah ditindaklanjuti.',
  about:
    'Lulusan Sistem Informasi dari Telkom University Purwokerto dengan minat pada Data Analyst dan Business Analyst. Pengalaman akademik, organisasi, dan freelance membentuk kemampuan analitis, pelaporan, administrasi, perencanaan, serta komunikasi lintas pihak. Terampil menggunakan Microsoft Excel, Google Workspace, presentation tools, Python, Pandas, dan Scikit-Learn untuk membaca data dan membantu perbaikan proses bisnis.',
};

export const navItems = [
  { href: '#about', label: 'Tentang' },
  { href: '#projects', label: 'Proyek' },
  { href: '#experience', label: 'Pengalaman' },
  { href: '#skills', label: 'Keahlian' },
  { href: '#contact', label: 'Kontak'},
];

export const stats = [
  { value: '3.82', label: 'IPK / 4.00' },
  { value: 'CADS', label: 'Data Scientist - BNSP' },
  { value: '2026', label: 'S1 Sistem Informasi' },
];

export const education = {
  school: 'Telkom University Purwokerto',
  meta: 'Sarjana Sistem Informasi · 2022 - 2026 · GPA 3.82/4.00',
  courses: [
    'Decision Support Systems',
    'Human-Computer Interaction',
    'Algorithms & Programming',
    'Organizational Behavior Management',
  ],
};

export const projectFilters = [
  { value: 'all', label: 'Semua' },
  { value: 'analytics', label: 'Data Analytics' },
  { value: 'business', label: 'Business & Ops' },
  { value: 'leadership', label: 'Leadership' },
];

export const projects = [
  {
    category: 'analytics',
    thumbClass: 'thumb-1',
    tag: 'Analytics · 2025-Sekarang',
    title: 'Sentiment Analysis of Hotel Reviews Using Machine Learning',
    shortTitle: 'Hotel Review Analytics',
    description:
      'Mengubah ulasan pelanggan hotel menjadi gambaran sentimen dan peluang peningkatan layanan.',
    chips: ['Python', 'Pandas', 'Scikit-Learn', 'TF-IDF', 'SMOTE'],
    details: [
      'Melakukan NLP preprocessing: case folding, tokenization, stopword removal, dan stemming.',
      'Mengubah teks ulasan menjadi fitur analitis menggunakan TF-IDF.',
      'Menangani class imbalance dengan SMOTE agar evaluasi model lebih representatif.',
      'Mengevaluasi model Machine Learning dengan Accuracy, Precision, Recall, dan F1-Score.',
      'Merangkum pola umpan balik pelanggan menjadi rekomendasi service quality improvement.',
    ],
  },
  {
    category: 'business',
    thumbClass: 'thumb-2',
    tag: 'Internship · Jan-Nov 2025',
    title: 'PT Cazh Teknologi Inovasi - WordPress Developer Intern',
    shortTitle: 'Website Operations',
    description:
      'Menjaga kualitas website melalui pembaruan konten, pengecekan informasi, dan kolaborasi lintas tim.',
    chips: ['WordPress', 'Content QA', 'Reporting', 'Troubleshooting'],
    details: [
      'Memelihara dan memperbarui website perusahaan menggunakan WordPress.',
      'Mengelola konten website dan memastikan informasi tetap akurat.',
      'Melakukan testing dan troubleshooting untuk menjaga kualitas website.',
      'Berkolaborasi dengan tim lintas fungsi selama proses update dan perbaikan.',
    ],
  },
  {
    category: 'business',
    thumbClass: 'thumb-3',
    tag: 'Freelance · 2024-2025',
    title: 'Wedding Organizer Freelance - Event Operations Staff',
    shortTitle: 'Event Operations',
    description:
      'Menangani alur kedatangan, registrasi, dan layanan tamu selama acara berlangsung.',
    chips: ['Coordination', 'Guest Flow', 'Operations Support'],
    details: [
      'Menyambut dan mendampingi tamu secara profesional dan ramah.',
      'Mengatur registrasi tamu dan alur kedatangan.',
      'Berkoordinasi dengan tim Wedding Organizer agar acara berjalan lancar dan tertib.',
      'Menangani pertanyaan serta kebutuhan tamu selama acara berlangsung.',
    ],
  },
  {
    category: 'business',
    thumbClass: 'thumb-4',
    tag: 'Organization · May 2023-May 2024',
    title: 'Student Executive Body - External & Social Program Staff',
    shortTitle: 'Stakeholder Coordination',
    description:
      'Merancang program sosial sekaligus menjembatani komunikasi dengan institusi eksternal dan media partner.',
    chips: ['Stakeholder Coordination', 'Program Planning', 'Communication'],
    details: [
      'Merancang dan mengorganisasi program sosial serta kegiatan amal.',
      'Menjadi liaison antara mahasiswa dan lembaga sosial eksternal.',
      'Berkolaborasi dengan media partner untuk memperluas jangkauan komunikasi organisasi.',
    ],
  },
  {
    category: 'business',
    thumbClass: 'thumb-1 thumb-green',
    tag: 'Organization · Apr 2023-Apr 2025',
    title: 'Futsal Student Club - Secretary',
    shortTitle: 'Documentation & Scheduling',
    description:
      'Menata jadwal, dokumentasi, komunikasi, dan administrasi organisasi secara konsisten.',
    chips: ['Schedule Management', 'Documentation', 'Administration'],
    details: [
      'Bertanggung jawab mengelola jadwal latihan dan rapat.',
      'Menangani komunikasi internal dan eksternal organisasi.',
      'Mengelola logistik dan administrasi aktivitas rutin organisasi.',
    ],
  },
  {
    category: 'leadership',
    thumbClass: 'thumb-2 thumb-gold',
    tag: 'Leadership · Apr 2024',
    title: 'Community Service in Kasegeran Village - Chairperson',
    shortTitle: 'Program Leadership',
    description:
      'Memimpin program lapangan melalui pembagian tugas, komunikasi tim, dan pengelolaan operasional.',
    chips: ['Leadership', 'Task Delegation', 'Operations'],
    details: [
      'Memimpin dan mengoordinasikan kegiatan bersama tim dan masyarakat setempat.',
      'Mengatur delegasi tugas dan memastikan kegiatan berjalan sesuai rencana.',
      'Menjaga komunikasi tim selama implementasi kegiatan.',
      'Menangani administrasi dan kebutuhan operasional aktivitas.',
    ],
  },
];

export const experiences = [
  {
    title: 'PT Cazh Teknologi Inovasi',
    role: 'WordPress Developer Intern',
    type: 'Business Ops',
    period: 'Jan 2025 - Nov 2025',
    details: [
      'Memperbarui konten website, memastikan akurasi informasi, dan membantu proses testing.',
      'Berkolaborasi lintas tim untuk troubleshooting dan perbaikan website.',
    ],
  },
  {
    title: 'Sentiment Analysis of Hotel Reviews',
    role: 'Undergraduate Thesis',
    type: 'Analytics',
    period: '2025 - Sekarang',
    details: [
      'Membangun workflow NLP dari preprocessing, TF-IDF, SMOTE, hingga evaluasi model.',
      'Mengolah customer feedback menjadi insight peningkatan kualitas layanan.',
    ],
  },
  {
    title: 'Futsal Student Club',
    role: 'Secretary',
    type: 'Operations',
    period: 'Apr 2023 - Apr 2025',
    details: [
      'Mengelola jadwal latihan dan rapat.',
      'Menangani komunikasi, logistik, dokumentasi, dan administrasi organisasi.',
    ],
  },
  {
    title: 'Wedding Organizer Freelance',
    role: 'Event Operations Staff',
    type: 'Freelance',
    period: '2024 - 2025',
    details: [
      'Menangani registrasi, guest flow, dan kebutuhan tamu selama acara.',
      'Berkoordinasi dengan tim agar operasional acara berjalan tertib.',
    ],
  },
  {
    title: 'Student Executive Body',
    role: 'External & Social Program Staff',
    type: 'Stakeholder',
    period: 'May 2023 - May 2024',
    details: [
      'Merancang program sosial dan kegiatan amal bersama tim.',
      'Mengelola komunikasi eksternal dengan lembaga sosial dan media partner.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Business Analysis',
    subtitle: 'Memahami proses, kebutuhan, dan peluang perbaikan',
    items: [
      'Strategic Planning',
      'Business Reporting',
      'Stakeholder Coordination',
      'Decision Support',
      'Problem Solving',
      'Process Documentation',
    ],
  },
  {
    title: 'Data Analytics',
    subtitle: 'Dari data mentah menjadi insight',
    items: [
      'Data Cleaning',
      'Data Preprocessing',
      'Data Visualization',
      'Sentiment Analysis',
      'Machine Learning',
      'Statistical Analysis',
    ],
  },
  {
    title: 'Tools & Reporting',
    subtitle: 'Perangkat kerja analisis dan administrasi',
    items: [
      'Microsoft Excel',
      'Google Sheets',
      'Google Workspace',
      'Microsoft PowerPoint',
      'Python',
      'Canva',
    ],
  },
  {
    title: 'Operational Support',
    subtitle: 'Koordinasi kerja yang rapi dan terstruktur',
    items: [
      'Administrative Support',
      'Data Entry',
      'Schedule Management',
      'Documentation Management',
      'Team Coordination',
      'Attention to Detail',
    ],
  },
];

export const certificates = [
  {
    title: 'Sertifikasi',
    items: [
      { name: 'Certified Associate Data Scientist (CADS) - BNSP', when: 'Mei 2026' },
    ],
  },
  {
    title: 'Pelatihan',
    items: [
      { name: 'Project Management Training - Dicoding', when: 'Agu 2024' },
      { name: 'Python Training - Dicoding', when: 'Des 2023' },
      { name: 'Product Roadmap Training - My Skills', when: 'Jul 2022' },
    ],
  },
];
