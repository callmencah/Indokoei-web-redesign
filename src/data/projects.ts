export interface Project {
  id: number;
  title: string;
  location: string;
  category: string;
  description: string;
  image: string;
  year: string;
  client: string;
}

export const projectsEn: Project[] = [
  {
    id: 1,
    title: "Elevated Toll Road A.P. Pettarani",
    location: "Makassar, South Sulawesi",
    category: "Transportation",
    description:
      "Construction supervision of the elevated toll road connecting Makassar City with Gowa Regency, Soekarno-Hatta Port, Makassar New Port, and Sultan Hasanuddin International Airport.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    year: "2021",
    client: "BPJT / Kementerian PUPR",
  },
  {
    id: 2,
    title: "Sumber Jaya Hydroelectric Power Plant",
    location: "Way Besar River, West Lampung",
    category: "Energy",
    description:
      "Engineering and construction supervision of Sumber Jaya Mini Hydro Power Plant (MHPP) in Way Besar River, West Lampung Regency, Lampung Province.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    year: "2020",
    client: "PT PLN (Persero)",
  },
  {
    id: 3,
    title: "Aek Sibundong Mini Hydro Power Plant",
    location: "North Sumatra",
    category: "Energy",
    description:
      "Detailed engineering design and construction supervision of mini hydro power plant harnessing the Aek Sibundong river potential for sustainable energy generation.",
    image:
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80",
    year: "2019",
    client: "PT PLN (Persero)",
  },
  {
    id: 4,
    title: "Weatherford Facility",
    location: "Balikpapan, East Kalimantan",
    category: "Industrial Estate",
    description:
      "Comprehensive engineering design and supervision services for the Weatherford industrial facility, serving the oil & gas sector in East Kalimantan.",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80",
    year: "2018",
    client: "Weatherford International",
  },
  {
    id: 5,
    title: "Warehouse at KITIC Area",
    location: "Bekasi, West Java",
    category: "Industrial Estate",
    description:
      "Engineering design and construction management for a modern logistics warehouse complex within the Karawang International Industrial City (KITIC) area.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
    year: "2017",
    client: "PT KITIC",
  },
  {
    id: 6,
    title: "Jatigede Dam Project",
    location: "Sumedang, West Java",
    category: "Water Resources",
    description:
      "Construction supervision for one of Indonesia's largest dam projects, designed to support irrigation, hydropower generation, and flood control in the Cimanuk river basin.",
    image:
      "https://images.unsplash.com/photo-1542451542907-6cf80ff362d6?w=800&q=80",
    year: "2015",
    client: "Kementerian PUPR",
  },
];

export const projectsId: Project[] = [
  {
    id: 1,
    title: "Jalan Tol Layang A.P. Pettarani",
    location: "Makassar, Sulawesi Selatan",
    category: "Transportasi",
    description:
      "Pengawasan konstruksi jalan tol layang yang menghubungkan Kota Makassar dengan Kabupaten Gowa, Pelabuhan Soekarno-Hatta, Makassar New Port, dan Bandara Internasional Sultan Hasanuddin.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    year: "2021",
    client: "BPJT / Kementerian PUPR",
  },
  {
    id: 2,
    title: "Pembangkit Listrik Tenaga Air Sumber Jaya",
    location: "Sungai Way Besar, Lampung Barat",
    category: "Energi",
    description:
      "Rekayasa dan pengawasan konstruksi Pembangkit Listrik Tenaga Mikro Hidro (PLTMH) Sumber Jaya di Sungai Way Besar, Kabupaten Lampung Barat, Provinsi Lampung.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    year: "2020",
    client: "PT PLN (Persero)",
  },
  {
    id: 3,
    title: "Pembangkit Listrik Tenaga Air Aek Sibundong",
    location: "Sumatera Utara",
    category: "Energi",
    description:
      "Desain rekayasa detail dan pengawasan konstruksi pembangkit listrik tenaga mikro hidro yang memanfaatkan potensi sungai Aek Sibundong untuk pembangkitan energi berkelanjutan.",
    image:
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80",
    year: "2019",
    client: "PT PLN (Persero)",
  },
  {
    id: 4,
    title: "Fasilitas Weatherford",
    location: "Balikpapan, Kalimantan Timur",
    category: "Kawasan Industri",
    description:
      "Layanan desain rekayasa dan pengawasan komprehensif untuk fasilitas industri Weatherford, melayani sektor minyak & gas di Kalimantan Timur.",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80",
    year: "2018",
    client: "Weatherford International",
  },
  {
    id: 5,
    title: "Gudang di Kawasan KITIC",
    location: "Bekasi, Jawa Barat",
    category: "Kawasan Industri",
    description:
      "Desain rekayasa dan manajemen konstruksi untuk kompleks gudang logistik modern di dalam kawasan Karawang International Industrial City (KITIC).",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
    year: "2017",
    client: "PT KITIC",
  },
  {
    id: 6,
    title: "Proyek Bendungan Jatigede",
    location: "Sumedang, Jawa Barat",
    category: "Sumber Daya Air",
    description:
      "Pengawasan konstruksi untuk salah satu proyek bendungan terbesar di Indonesia, dirancang untuk mendukung irigasi, pembangkit listrik tenaga air, dan pengendalian banjir di cekungan sungai Cimanuk.",
    image:
      "https://images.unsplash.com/photo-1542451542907-6cf80ff362d6?w=800&q=80",
    year: "2015",
    client: "Kementerian PUPR",
  },
];

export const categoriesEn = ["All", "Transportation", "Energy", "Water Resources", "Industrial Estate"];
export const categoriesId = ["Semua", "Transportasi", "Energi", "Sumber Daya Air", "Kawasan Industri"];

