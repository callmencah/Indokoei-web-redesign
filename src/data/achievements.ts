export interface Achievement {
  id: number;
  year: string;
  title: string;
  description: string;
  icon: string;
}

export const achievementsEn: Achievement[] = [
  {
    id: 1,
    year: "1992",
    title: "Company Founded",
    description: "Established as a Foreign Investment Company (PMA) supported by Nippon Koei Co., Ltd. Japan, beginning operations in Jakarta.",
    icon: "🏢",
  },
  {
    id: 2,
    year: "1998",
    title: "100+ Projects Milestone",
    description: "Reached our first major milestone of 100 completed projects across Indonesia, spanning water resources, transportation, and energy sectors.",
    icon: "🎯",
  },
  {
    id: 3,
    year: "2005",
    title: "ISO 9001 Certification",
    description: "Achieved ISO 9001 Quality Management System certification, affirming our commitment to delivering world-class engineering services.",
    icon: "🏆",
  },
  {
    id: 4,
    year: "2012",
    title: "Regional Expansion",
    description: "Extended services to 15+ provinces across Indonesia, establishing IKI as a truly national infrastructure engineering firm.",
    icon: "🗺️",
  },
  {
    id: 5,
    year: "2018",
    title: "Digital Engineering Division",
    description: "Launched our Digital Engineering division, integrating BIM, drone surveys, GIS, and digital twin technology into all project phases.",
    icon: "💻",
  },
  {
    id: 6,
    year: "2022",
    title: "500+ Projects Completed",
    description: "Surpassed 500 successfully completed infrastructure projects, reinforcing our position as one of Indonesia's premier engineering consultants.",
    icon: "⭐",
  },
  {
    id: 7,
    year: "2024",
    title: "30+ Years of Excellence",
    description: "Celebrating more than three decades of engineering excellence, sustainable development, and unwavering commitment to building Indonesia's future.",
    icon: "🌿",
  },
];

export const achievementsId: Achievement[] = [
  {
    id: 1,
    year: "1992",
    title: "Perusahaan Didirikan",
    description: "Didirikan sebagai Penanaman Modal Asing (PMA) yang didukung oleh Nippon Koei Co., Ltd. Jepang, memulai operasi di Jakarta.",
    icon: "🏢",
  },
  {
    id: 2,
    year: "1998",
    title: "Pencapaian 100+ Proyek",
    description: "Mencapai tonggak sejarah pertama dengan 100 proyek yang diselesaikan di seluruh Indonesia, mencakup sektor sumber daya air, transportasi, dan energi.",
    icon: "🎯",
  },
  {
    id: 3,
    year: "2005",
    title: "Sertifikasi ISO 9001",
    description: "Mencapai sertifikasi Sistem Manajemen Mutu ISO 9001, menegaskan komitmen kami untuk memberikan layanan rekayasa kelas dunia.",
    icon: "🏆",
  },
  {
    id: 4,
    year: "2012",
    title: "Ekspansi Regional",
    description: "Memperluas layanan ke 15+ provinsi di seluruh Indonesia, mengukuhkan IKI sebagai perusahaan konsultan infrastruktur tingkat nasional.",
    icon: "🗺️",
  },
  {
    id: 5,
    year: "2018",
    title: "Divisi Rekayasa Digital",
    description: "Meluncurkan divisi Rekayasa Digital kami, mengintegrasikan BIM, survei drone, GIS, dan teknologi digital twin ke dalam semua fase proyek.",
    icon: "💻",
  },
  {
    id: 6,
    year: "2022",
    title: "500+ Proyek Selesai",
    description: "Melampaui 500 proyek infrastruktur yang berhasil diselesaikan, memperkuat posisi kami sebagai salah satu konsultan rekayasa terkemuka di Indonesia.",
    icon: "⭐",
  },
  {
    id: 7,
    year: "2024",
    title: "30+ Tahun Keunggulan",
    description: "Merayakan lebih dari tiga dekade keunggulan rekayasa, pembangunan berkelanjutan, dan komitmen tak tergoyahkan untuk membangun masa depan Indonesia.",
    icon: "🌿",
  },
];

export const statsEn = [
  { value: 32, suffix: "+", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 15, suffix: "+", label: "Provinces Covered" },
  { value: 200, suffix: "+", label: "Expert Engineers" },
];

export const statsId = [
  { value: 32, suffix: "+", label: "Tahun Keunggulan" },
  { value: 500, suffix: "+", label: "Proyek Diselesaikan" },
  { value: 15, suffix: "+", label: "Provinsi Dijangkau" },
  { value: 200, suffix: "+", label: "Insinyur Ahli" },
];
