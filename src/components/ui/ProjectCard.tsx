import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "../../data/projects";
import {
  ArrowUpRightIcon,
  MapPinIcon,
  CalendarIcon,
  XMarkIcon,
  UserGroupIcon,
  TagIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const categoryColors: Record<string, string> = {
  Transportation:    "bg-blue-100 text-blue-700",
  Transportasi:      "bg-blue-100 text-blue-700",
  Energy:            "bg-amber-100 text-amber-700",
  Energi:            "bg-amber-100 text-amber-700",
  "Water Resources": "bg-cyan-100 text-cyan-700",
  "Sumber Daya Air": "bg-cyan-100 text-cyan-700",
  "Industrial Estate": "bg-purple-100 text-purple-700",
  "Kawasan Industri": "bg-purple-100 text-purple-700",
};

const categoryIconBg: Record<string, string> = {
  Transportation:    "bg-blue-50",
  Transportasi:      "bg-blue-50",
  Energy:            "bg-amber-50",
  Energi:            "bg-amber-50",
  "Water Resources": "bg-cyan-50",
  "Sumber Daya Air": "bg-cyan-50",
  "Industrial Estate": "bg-purple-50",
  "Kawasan Industri": "bg-purple-50",
};

// Extended detail per project (keyed by id)
const projectDetailsEn: Record<number, {
  scope: string[];
  challenge: string;
  outcome: string;
  sector: string;
}> = {
  1: {
    sector: "Transportation Infrastructure",
    scope: [
      "Construction supervision & quality control",
      "Traffic engineering & capacity assessment",
      "Structural monitoring of elevated deck (4.3 km span)",
      "Contract management & progress reporting",
      "Safety audit & environmental compliance",
    ],
    challenge:
      "Managing construction in an active urban corridor with heavy daily traffic volumes while coordinating between three major contractors and minimizing road closure impact on Makassar city residents.",
    outcome:
      "The A.P. Pettarani Elevated Toll Road was completed on schedule, providing a direct link from southern Makassar to Soekarno-Hatta Port, Makassar New Port, and Sultan Hasanuddin International Airport — significantly reducing travel time by up to 40%.",
  },
  2: {
    sector: "Renewable Energy",
    scope: [
      "Detailed engineering design of turbine & generator systems",
      "Hydrology study & water flow analysis",
      "Civil works design (headworks, penstock, powerhouse)",
      "Construction supervision & commissioning support",
      "Environmental impact monitoring",
    ],
    challenge:
      "Designing a reliable hydro system in a remote river basin with limited access roads, seasonal rainfall variability, and strict environmental regulations protecting the West Lampung watershed ecosystem.",
    outcome:
      "The Sumber Jaya MHPP now generates clean, renewable electricity for surrounding communities in West Lampung, reducing dependence on diesel generators and contributing to PLN's rural electrification program.",
  },
  3: {
    sector: "Renewable Energy",
    scope: [
      "Feasibility study & site investigation",
      "Turbine selection & hydraulic design",
      "Penstock & powerhouse civil design",
      "Construction supervision (all phases)",
      "O&M manual preparation",
    ],
    challenge:
      "Working in the highland terrain of North Sumatra required extensive geotechnical surveys to assess slope stability and determine optimal penstock alignment through forested mountainous terrain.",
    outcome:
      "Aek Sibundong MHPP successfully harnesses the natural flow of the Aek Sibundong river, providing stable baseload power to the North Sumatra grid and reducing carbon emissions compared to conventional generation.",
  },
  4: {
    sector: "Industrial Facilities",
    scope: [
      "Conceptual & detailed facility layout design",
      "Structural engineering (warehouse, workshop, offices)",
      "MEP (Mechanical, Electrical & Plumbing) design",
      "Construction supervision & quality assurance",
      "Site acceptance testing",
    ],
    challenge:
      "Meeting Weatherford's international facility standards within local Indonesian regulatory frameworks, coordinating with the Balikpapan port authority and managing a remote logistics supply chain in East Kalimantan.",
    outcome:
      "The Weatherford facility was delivered to international specifications, fully operational as a strategic service base for oil & gas operations in East Kalimantan, enhancing Weatherford's field service capacity in the region.",
  },
  5: {
    sector: "Industrial Estate & Logistics",
    scope: [
      "Site master planning & logistics flow design",
      "Structural design of warehouse complex (25,000 m²)",
      "Road access, drainage & utility infrastructure",
      "Construction supervision & safety management",
      "Final inspection & handover",
    ],
    challenge:
      "Designing a high-throughput logistics warehouse within KITIC's strict industrial estate guidelines while accommodating future expansion phases and heavy vehicle circulation patterns.",
    outcome:
      "The KITIC warehouse complex became a benchmark logistics facility in Bekasi, West Java, supporting the growing manufacturing and distribution needs of tenants within Karawang International Industrial City.",
  },
  6: {
    sector: "Water Resources Management",
    scope: [
      "Geotechnical & structural design review",
      "Dam instrumentation & safety monitoring",
      "Hydraulic structure analysis",
      "Construction supervision & quality assurance",
      "Environmental mitigation strategies",
    ],
    challenge:
      "Managing complex geological conditions in the Cimanuk river valley and coordinating a massive earth-fill dam construction scale while ensuring the safety of surrounding communities.",
    outcome:
      "The Jatigede Dam now serves as a multi-purpose infrastructure, providing irrigation for 90,000 hectares of agricultural land, generating 110 MW of hydropower, and significantly mitigating flood risks in the region.",
  },
};

const projectDetailsId: Record<number, {
  scope: string[];
  challenge: string;
  outcome: string;
  sector: string;
}> = {
  1: {
    sector: "Infrastruktur Transportasi",
    scope: [
      "Pengawasan konstruksi & kontrol kualitas",
      "Rekayasa lalu lintas & penilaian kapasitas",
      "Pemantauan struktural dek layang (bentang 4,3 km)",
      "Manajemen kontrak & pelaporan kemajuan",
      "Audit keselamatan & kepatuhan lingkungan",
    ],
    challenge:
      "Mengelola konstruksi di koridor kota yang aktif dengan volume lalu lintas harian yang padat sambil berkoordinasi antara tiga kontraktor besar dan meminimalkan dampak penutupan jalan terhadap penduduk kota Makassar.",
    outcome:
      "Jalan Tol Layang A.P. Pettarani selesai tepat waktu, menyediakan jalur langsung dari selatan Makassar ke Pelabuhan Soekarno-Hatta, Makassar New Port, dan Bandara Internasional Sultan Hasanuddin — secara signifikan mengurangi waktu tempuh hingga 40%.",
  },
  2: {
    sector: "Energi Terbarukan",
    scope: [
      "Desain rekayasa detail sistem turbin & generator",
      "Studi hidrologi & analisis aliran air",
      "Desain pekerjaan sipil (headworks, penstock, powerhouse)",
      "Pengawasan konstruksi & dukungan commissioning",
      "Pemantauan dampak lingkungan",
    ],
    challenge:
      "Merancang sistem hidro yang andal di daerah aliran sungai yang terpencil dengan akses jalan terbatas, variabilitas curah hujan musiman, dan peraturan lingkungan yang ketat untuk melindungi ekosistem DAS Lampung Barat.",
    outcome:
      "PLTMH Sumber Jaya kini menghasilkan listrik bersih dan terbarukan untuk masyarakat sekitar di Lampung Barat, mengurangi ketergantungan pada generator diesel dan berkontribusi pada program elektrifikasi pedesaan PLN.",
  },
  3: {
    sector: "Energi Terbarukan",
    scope: [
      "Studi kelayakan & investigasi lokasi",
      "Pemilihan turbin & desain hidrolik",
      "Desain sipil penstock & powerhouse",
      "Pengawasan konstruksi (semua fase)",
      "Penyusunan manual O&M",
    ],
    challenge:
      "Bekerja di dataran tinggi Sumatera Utara membutuhkan survei geoteknik ekstensif untuk menilai stabilitas lereng dan menentukan jalur penstock yang optimal melalui medan pegunungan berhutan.",
    outcome:
      "PLTMH Aek Sibundong berhasil memanfaatkan aliran alami sungai Aek Sibundong, menyediakan daya beban dasar yang stabil untuk jaringan listrik Sumatera Utara dan mengurangi emisi karbon dibandingkan dengan pembangkit konvensional.",
  },
  4: {
    sector: "Fasilitas Industri",
    scope: [
      "Desain tata letak fasilitas konseptual & detail",
      "Rekayasa struktural (gudang, bengkel, kantor)",
      "Desain MEP (Mekanikal, Elektrikal & Pemipaan)",
      "Pengawasan konstruksi & jaminan kualitas",
      "Pengujian penerimaan lokasi (Site acceptance testing)",
    ],
    challenge:
      "Memenuhi standar fasilitas internasional Weatherford dalam kerangka peraturan lokal Indonesia, berkoordinasi dengan otoritas pelabuhan Balikpapan dan mengelola rantai pasokan logistik jarak jauh di Kalimantan Timur.",
    outcome:
      "Fasilitas Weatherford dikirim ke spesifikasi internasional, beroperasi penuh sebagai pangkalan layanan strategis untuk operasi minyak & gas di Kalimantan Timur, meningkatkan kapasitas layanan lapangan Weatherford di wilayah tersebut.",
  },
  5: {
    sector: "Kawasan Industri & Logistik",
    scope: [
      "Perencanaan induk lokasi & desain aliran logistik",
      "Desain struktural kompleks gudang (25.000 m²)",
      "Akses jalan, drainase & infrastruktur utilitas",
      "Pengawasan konstruksi & manajemen keselamatan",
      "Inspeksi akhir & serah terima",
    ],
    challenge:
      "Merancang gudang logistik berkapasitas tinggi dalam pedoman kawasan industri KITIC yang ketat sambil mengakomodasi fase ekspansi di masa depan dan pola sirkulasi kendaraan berat.",
    outcome:
      "Kompleks gudang KITIC menjadi fasilitas logistik tolak ukur di Bekasi, Jawa Barat, mendukung pertumbuhan kebutuhan manufaktur dan distribusi penyewa di dalam Kawasan Internasional Industri Karawang.",
  },
  6: {
    sector: "Manajemen Sumber Daya Air",
    scope: [
      "Tinjauan desain geoteknik & struktural",
      "Instrumentasi bendungan & pemantauan keselamatan",
      "Analisis struktur hidrolik",
      "Pengawasan konstruksi & jaminan kualitas",
      "Strategi mitigasi lingkungan",
    ],
    challenge:
      "Mengelola kondisi geologi yang kompleks di lembah sungai Cimanuk dan mengkoordinasikan skala konstruksi bendungan urugan tanah yang masif sambil memastikan keselamatan masyarakat sekitar.",
    outcome:
      "Bendungan Jatigede kini berfungsi sebagai infrastruktur multi-tujuan, menyediakan irigasi untuk 90.000 hektar lahan pertanian, menghasilkan 110 MW tenaga air, dan secara signifikan memitigasi risiko banjir di wilayah tersebut.",
  },
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const { language } = useLanguage();
  const dict = t[language].projects;
  const projectDetails = language === 'en' ? projectDetailsEn : projectDetailsId;
  const detail = projectDetails[project.id];

  return (
    <>
      {/* ── Card ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
        onClick={() => setModalOpen(true)}
        className="group relative bg-white rounded-2xl overflow-hidden shadow-card hover-lift cursor-pointer"
      >
        {/* Image */}
        <div className="relative overflow-hidden h-56">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className={`text-xs font-accent font-semibold px-3 py-1 rounded-full ${categoryColors[project.category] || "bg-gray-100 text-gray-700"}`}>
              {project.category}
            </span>
          </div>

          {/* Arrow icon on hover */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <div className="w-9 h-9 bg-off-white rounded-full flex items-center justify-center shadow-lg">
              <ArrowUpRightIcon className="w-4 h-4 text-dark-green" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-heading text-xl font-bold text-darkest mb-2 group-hover:text-dark-green transition-colors duration-300 line-clamp-2">
            {project.title}
          </h3>
          <p className="text-medium-green text-sm leading-relaxed mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-light-green">
            <span className="flex items-center gap-1">
              <MapPinIcon className="w-3.5 h-3.5" />
              {project.location}
            </span>
            <span className="flex items-center gap-1">
              <CalendarIcon className="w-3.5 h-3.5" />
              {project.year}
            </span>
          </div>

          {/* "View Detail" hint */}
          <div className="mt-4 flex items-center gap-1.5 text-xs font-accent font-semibold text-dark-green opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
            {dict.viewDetail}
          </div>

          {/* Bottom border reveal */}
          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-dark-green group-hover:w-full transition-all duration-500 ease-out" />
        </div>
      </motion.div>

      {/* ── Modal ─────────────────────────────────────── */}
      <AnimatePresence>
        {modalOpen && detail && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 z-[60] bg-darkest/75 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-4 top-[5vh] bottom-[5vh] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-3xl z-[61] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Hero image */}
              <div className="relative h-56 min-h-[14rem] md:h-72 md:min-h-[18rem] flex-none w-full">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkest/80 via-darkest/30 to-transparent" />

                {/* Close button */}
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                  aria-label="Close"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>

                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className={`text-xs font-accent font-semibold px-3 py-1 rounded-full mb-3 inline-block ${categoryColors[project.category] || "bg-gray-100 text-gray-700"}`}>
                    {project.category}
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-white leading-tight">
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-7">

                {/* Meta row */}
                <div className={`grid grid-cols-3 gap-4 rounded-2xl p-4 ${categoryIconBg[project.category] || "bg-gray-50"}`}>
                  {[
                    { icon: MapPinIcon,              label: language === 'en' ? "Location" : "Lokasi", value: project.location },
                    { icon: CalendarIcon,            label: language === 'en' ? "Year" : "Tahun",     value: project.year },
                    { icon: UserGroupIcon,           label: language === 'en' ? "Client" : "Klien",   value: project.client },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="text-center">
                      <Icon className="w-5 h-5 text-dark-green mx-auto mb-1" />
                      <div className="text-[10px] font-accent font-semibold text-medium-green uppercase tracking-widest mb-0.5">{label}</div>
                      <div className="text-xs font-body text-darkest font-medium leading-snug">{value}</div>
                    </div>
                  ))}
                </div>

                {/* Sector */}
                <div className="flex items-center gap-2">
                  <TagIcon className="w-4 h-4 text-medium-green flex-shrink-0" />
                  <span className="text-xs font-accent font-semibold text-medium-green uppercase tracking-widest">{detail.sector}</span>
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-heading font-bold text-darkest text-lg mb-2">{dict.projectOverview}</h4>
                  <p className="text-medium-green text-sm leading-relaxed">{project.description}</p>
                </div>

                {/* Scope of Work */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <ClipboardDocumentListIcon className="w-5 h-5 text-dark-green" />
                    <h4 className="font-heading font-bold text-darkest text-lg">{dict.scopeOfWork}</h4>
                  </div>
                  <ul className="space-y-2">
                    {detail.scope.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-darkest">
                        <span className="w-5 h-5 bg-dark-green/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-dark-green font-accent font-bold text-[10px]">
                          {i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenge */}
                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                  <h4 className="font-heading font-bold text-amber-800 text-base mb-2">{dict.keyChallenge}</h4>
                  <p className="text-amber-700 text-sm leading-relaxed">{detail.challenge}</p>
                </div>

                {/* Outcome */}
                <div className="bg-dark-green/5 border border-dark-green/15 rounded-2xl p-5">
                  <h4 className="font-heading font-bold text-dark-green text-base mb-2">{dict.projectOutcome}</h4>
                  <p className="text-medium-green text-sm leading-relaxed">{detail.outcome}</p>
                </div>

              </div>

              {/* Footer actions */}
              <div className="flex-shrink-0 px-6 md:px-8 py-4 border-t border-very-light flex justify-between items-center gap-4">
                <p className="text-xs text-light-green">
                  Indokoei International · {project.year}
                </p>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-primary text-sm py-2.5 px-5"
                >
                  {dict.discussSimilar}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
