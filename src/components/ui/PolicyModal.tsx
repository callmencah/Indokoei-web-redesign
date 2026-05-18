import { motion, AnimatePresence } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

export type PolicyType = "privacy" | "cookie" | "terms" | null;

interface PolicyModalProps {
  type: PolicyType;
  onClose: () => void;
}

/* ─── Content ──────────────────────────────────────────────── */

type ContentStructure = Record<
  Exclude<PolicyType, null>,
  { title: string; lastUpdated: string; sections: { heading: string; body: string }[] }
>;

const contentEn: ContentStructure = {
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "1 January 2025",
    sections: [
      {
        heading: "1. Introduction",
        body: "Indokoei International (IKI), a Foreign Investment Company (PMA) incorporated under Indonesian law, is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our services.",
      },
      {
        heading: "2. Information We Collect",
        body: "We may collect personal information that you voluntarily provide to us when you fill out our contact form, request a quotation, or otherwise interact with our website. This may include your full name, email address, phone number, company name, and project inquiry details. We also automatically collect certain technical information such as IP addresses, browser type, device type, and pages visited through standard web server logs and cookies.",
      },
      {
        heading: "3. How We Use Your Information",
        body: "We use the information we collect to: (a) respond to your inquiries and provide requested services; (b) send administrative information such as confirmations and updates; (c) improve our website and service offerings; (d) comply with legal and regulatory obligations; (e) prevent fraudulent activity and maintain website security.",
      },
      {
        heading: "4. Disclosure of Your Information",
        body: "We do not sell, trade, or rent your personal information to third parties. We may share your information with: (a) affiliated entities within the Nippon Koei Group for the purpose of delivering services; (b) trusted third-party service providers who assist in operating our website or business, subject to confidentiality obligations; (c) government authorities or regulatory bodies when required by applicable law.",
      },
      {
        heading: "5. Data Retention",
        body: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law. When data is no longer needed, it is securely deleted or anonymized.",
      },
      {
        heading: "6. Security",
        body: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, disclosure, alteration, or destruction. However, no internet transmission or electronic storage method is 100% secure, and we cannot guarantee absolute security.",
      },
      {
        heading: "7. Your Rights",
        body: "Subject to applicable Indonesian data protection laws, you may have rights to access, correct, or request deletion of your personal information. To exercise these rights, please contact us at info@indokoei.co.id. We will respond to your request within a reasonable timeframe.",
      },
      {
        heading: "8. Third-Party Links",
        body: "Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies.",
      },
      {
        heading: "9. Changes to This Policy",
        body: "We may update this Privacy Policy periodically. We will notify you of material changes by posting the revised policy on this page with an updated date. Your continued use of our website after such changes constitutes acceptance of the updated policy.",
      },
      {
        heading: "10. Contact Us",
        body: "If you have questions about this Privacy Policy, please contact us at: Indokoei International — Jl. Sultan Hasanudin No.45, Melawai, Kebayoran Baru, Jakarta Selatan — Email: info@indokoei.co.id — Phone: +62 21 7237620.",
      },
    ],
  },

  cookie: {
    title: "Cookie Policy",
    lastUpdated: "1 January 2025",
    sections: [
      {
        heading: "1. What Are Cookies",
        body: "Cookies are small text files that are placed on your device by websites you visit. They are widely used to make websites work more efficiently, provide a better user experience, and give website owners information about how users interact with their site.",
      },
      {
        heading: "2. How We Use Cookies",
        body: "The Indokoei International website uses cookies for the following purposes: (a) Essential cookies — necessary for the website to function correctly, such as session management and security. These cannot be disabled. (b) Analytics cookies — help us understand how visitors interact with our website by collecting anonymous aggregate data. We use this information to improve our website's content and structure. (c) Preference cookies — remember your settings and choices to personalize your experience, such as language preferences.",
      },
      {
        heading: "3. Types of Cookies We Use",
        body: "Session cookies are temporary cookies deleted when you close your browser. Persistent cookies remain on your device for a set period or until you delete them. We do not use advertising or tracking cookies, and we do not share cookie data with third parties for marketing purposes.",
      },
      {
        heading: "4. Third-Party Cookies",
        body: "We may embed content from third-party services such as Google Maps (for our office location display). These third parties may set their own cookies in accordance with their respective privacy policies. We do not control these third-party cookies.",
      },
      {
        heading: "5. Managing Cookies",
        body: "You can control and manage cookies through your browser settings. Most browsers allow you to refuse cookies, delete existing cookies, or receive a warning before a cookie is stored. Please note that disabling certain cookies may affect the functionality of our website. Refer to your browser's help documentation for instructions on managing cookies.",
      },
      {
        heading: "6. Updates to This Policy",
        body: "We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our data practices. The updated policy will be posted on this page with a revised date.",
      },
      {
        heading: "7. Contact",
        body: "For questions about our use of cookies, please contact us at info@indokoei.co.id.",
      },
    ],
  },

  terms: {
    title: "Terms of Use",
    lastUpdated: "1 January 2025",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "By accessing and using the Indokoei International (IKI) website, you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this website.",
      },
      {
        heading: "2. Intellectual Property",
        body: "All content on this website — including but not limited to text, graphics, logos, photographs, project documentation, and design — is the property of Indokoei International or its content suppliers and is protected by Indonesian and international copyright law. You may not reproduce, distribute, modify, or publicly display any content without prior written permission from IKI.",
      },
      {
        heading: "3. Use of Website",
        body: "You may use this website for lawful purposes only. You agree not to: (a) use the website in any manner that could damage, disable, or impair the website; (b) attempt to gain unauthorized access to any part of the website or its related systems; (c) transmit any harmful, offensive, or unlawful material through the website; (d) misrepresent your identity or affiliation.",
      },
      {
        heading: "4. Disclaimer of Warranties",
        body: "The information on this website is provided 'as is' without warranty of any kind, express or implied. While we strive to keep information accurate and up to date, IKI makes no representations or warranties regarding the completeness, accuracy, reliability, or suitability of any information. Any reliance you place on such information is strictly at your own risk.",
      },
      {
        heading: "5. Limitation of Liability",
        body: "To the fullest extent permitted by applicable law, Indokoei International shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of this website, even if IKI has been advised of the possibility of such damages.",
      },
      {
        heading: "6. External Links",
        body: "Our website may contain links to external websites for your convenience. These links do not signify our endorsement of those sites. IKI has no responsibility for the content or availability of linked external sites.",
      },
      {
        heading: "7. Professional Services Disclaimer",
        body: "Information presented on this website regarding our services, projects, and expertise is for general informational purposes only and does not constitute professional engineering advice. Specific engineering services and solutions are subject to separate professional engagement agreements.",
      },
      {
        heading: "8. Governing Law",
        body: "These Terms of Use shall be governed by and construed in accordance with the laws of the Republic of Indonesia. Any disputes arising from your use of this website shall be subject to the exclusive jurisdiction of the courts of Jakarta, Indonesia.",
      },
      {
        heading: "9. Changes to Terms",
        body: "IKI reserves the right to modify these Terms of Use at any time without prior notice. Changes will be effective immediately upon posting. Your continued use of the website constitutes acceptance of the revised terms.",
      },
      {
        heading: "10. Contact",
        body: "For any questions regarding these Terms of Use, please contact us at info@indokoei.co.id or call +62 21 7237620.",
      },
    ],
  },
};

const contentId: ContentStructure = {
  privacy: {
    title: "Kebijakan Privasi",
    lastUpdated: "1 Januari 2025",
    sections: [
      {
        heading: "1. Pengantar",
        body: "Indokoei International (IKI), sebuah Penanaman Modal Asing (PMA) yang berbadan hukum berdasarkan hukum Indonesia, berkomitmen untuk melindungi privasi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, mengungkapkan, dan menjaga informasi Anda ketika Anda mengunjungi situs web kami atau menggunakan layanan kami.",
      },
      {
        heading: "2. Informasi yang Kami Kumpulkan",
        body: "Kami mungkin mengumpulkan informasi pribadi yang Anda berikan secara sukarela kepada kami ketika Anda mengisi formulir kontak kami, meminta penawaran, atau berinteraksi dengan situs web kami. Ini dapat mencakup nama lengkap, alamat email, nomor telepon, nama perusahaan, dan detail pertanyaan proyek Anda. Kami juga secara otomatis mengumpulkan informasi teknis tertentu seperti alamat IP, jenis browser, jenis perangkat, dan halaman yang dikunjungi melalui log server web standar dan cookie.",
      },
      {
        heading: "3. Bagaimana Kami Menggunakan Informasi Anda",
        body: "Kami menggunakan informasi yang kami kumpulkan untuk: (a) menanggapi pertanyaan Anda dan memberikan layanan yang diminta; (b) mengirim informasi administratif seperti konfirmasi dan pembaruan; (c) meningkatkan penawaran situs web dan layanan kami; (d) mematuhi kewajiban hukum dan peraturan; (e) mencegah aktivitas penipuan dan menjaga keamanan situs web.",
      },
      {
        heading: "4. Pengungkapan Informasi Anda",
        body: "Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. Kami dapat membagikan informasi Anda dengan: (a) entitas afiliasi dalam Nippon Koei Group untuk tujuan memberikan layanan; (b) penyedia layanan pihak ketiga tepercaya yang membantu dalam mengoperasikan situs web atau bisnis kami, tunduk pada kewajiban kerahasiaan; (c) otoritas pemerintah atau badan pengatur jika diwajibkan oleh hukum yang berlaku.",
      },
      {
        heading: "5. Retensi Data",
        body: "Kami menyimpan informasi pribadi Anda selama diperlukan untuk memenuhi tujuan yang diuraikan dalam kebijakan ini, kecuali periode retensi yang lebih lama diwajibkan atau diizinkan oleh hukum. Ketika data tidak lagi dibutuhkan, data tersebut dihapus secara aman atau dianonimkan.",
      },
      {
        heading: "6. Keamanan",
        body: "Kami menerapkan langkah-langkah teknis dan organisasi yang tepat untuk melindungi informasi pribadi Anda terhadap akses, pengungkapan, perubahan, atau penghancuran yang tidak sah. Namun, tidak ada transmisi internet atau metode penyimpanan elektronik yang 100% aman, dan kami tidak dapat menjamin keamanan mutlak.",
      },
      {
        heading: "7. Hak-hak Anda",
        body: "Tunduk pada undang-undang perlindungan data Indonesia yang berlaku, Anda mungkin memiliki hak untuk mengakses, mengoreksi, atau meminta penghapusan informasi pribadi Anda. Untuk menggunakan hak-hak ini, silakan hubungi kami di info@indokoei.co.id. Kami akan menanggapi permintaan Anda dalam jangka waktu yang wajar.",
      },
      {
        heading: "8. Tautan Pihak Ketiga",
        body: "Situs web kami mungkin berisi tautan ke situs web pihak ketiga. Kami tidak bertanggung jawab atas praktik privasi situs tersebut dan mendorong Anda untuk meninjau kebijakan privasi mereka.",
      },
      {
        heading: "9. Perubahan pada Kebijakan Ini",
        body: "Kami dapat memperbarui Kebijakan Privasi ini secara berkala. Kami akan memberi tahu Anda tentang perubahan materi dengan memposting kebijakan yang direvisi di halaman ini dengan tanggal yang diperbarui. Penggunaan Anda yang berkelanjutan atas situs web kami setelah perubahan tersebut merupakan penerimaan atas kebijakan yang diperbarui.",
      },
      {
        heading: "10. Hubungi Kami",
        body: "Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, silakan hubungi kami di: Indokoei International — Jl. Sultan Hasanudin No.45, Melawai, Kebayoran Baru, Jakarta Selatan — Email: info@indokoei.co.id — Telepon: +62 21 7237620.",
      },
    ],
  },

  cookie: {
    title: "Kebijakan Cookie",
    lastUpdated: "1 Januari 2025",
    sections: [
      {
        heading: "1. Apa Itu Cookie",
        body: "Cookie adalah file teks kecil yang ditempatkan pada perangkat Anda oleh situs web yang Anda kunjungi. Mereka banyak digunakan untuk membuat situs web bekerja lebih efisien, memberikan pengalaman pengguna yang lebih baik, dan memberikan informasi kepada pemilik situs web tentang bagaimana pengguna berinteraksi dengan situs mereka.",
      },
      {
        heading: "2. Bagaimana Kami Menggunakan Cookie",
        body: "Situs web Indokoei International menggunakan cookie untuk tujuan berikut: (a) Cookie penting — diperlukan agar situs web berfungsi dengan benar, seperti manajemen sesi dan keamanan. Ini tidak dapat dinonaktifkan. (b) Cookie analitik — membantu kami memahami bagaimana pengunjung berinteraksi dengan situs web kami dengan mengumpulkan data agregat anonim. Kami menggunakan informasi ini untuk meningkatkan konten dan struktur situs web kami. (c) Cookie preferensi — mengingat pengaturan dan pilihan Anda untuk mempersonalisasi pengalaman Anda, seperti preferensi bahasa.",
      },
      {
        heading: "3. Jenis Cookie yang Kami Gunakan",
        body: "Cookie sesi adalah cookie sementara yang dihapus saat Anda menutup browser Anda. Cookie persisten tetap berada di perangkat Anda untuk jangka waktu yang ditentukan atau sampai Anda menghapusnya. Kami tidak menggunakan cookie iklan atau pelacakan, dan kami tidak membagikan data cookie dengan pihak ketiga untuk tujuan pemasaran.",
      },
      {
        heading: "4. Cookie Pihak Ketiga",
        body: "Kami dapat menyematkan konten dari layanan pihak ketiga seperti Google Maps (untuk tampilan lokasi kantor kami). Pihak ketiga ini dapat menetapkan cookie mereka sendiri sesuai dengan kebijakan privasi masing-masing. Kami tidak mengontrol cookie pihak ketiga ini.",
      },
      {
        heading: "5. Mengelola Cookie",
        body: "Anda dapat mengontrol dan mengelola cookie melalui pengaturan browser Anda. Sebagian besar browser memungkinkan Anda untuk menolak cookie, menghapus cookie yang ada, atau menerima peringatan sebelum cookie disimpan. Harap dicatat bahwa menonaktifkan cookie tertentu dapat memengaruhi fungsionalitas situs web kami. Lihat dokumentasi bantuan browser Anda untuk instruksi tentang pengelolaan cookie.",
      },
      {
        heading: "6. Pembaruan pada Kebijakan Ini",
        body: "Kami dapat memperbarui Kebijakan Cookie ini dari waktu ke waktu untuk mencerminkan perubahan dalam teknologi, undang-undang, atau praktik data kami. Kebijakan yang diperbarui akan diposting di halaman ini dengan tanggal yang direvisi.",
      },
      {
        heading: "7. Kontak",
        body: "Untuk pertanyaan tentang penggunaan cookie kami, silakan hubungi kami di info@indokoei.co.id.",
      },
    ],
  },

  terms: {
    title: "Syarat Penggunaan",
    lastUpdated: "1 Januari 2025",
    sections: [
      {
        heading: "1. Penerimaan Syarat",
        body: "Dengan mengakses dan menggunakan situs web Indokoei International (IKI), Anda setuju untuk terikat oleh Syarat Penggunaan ini dan semua hukum dan peraturan yang berlaku. Jika Anda tidak setuju dengan salah satu syarat ini, Anda dilarang menggunakan situs web ini.",
      },
      {
        heading: "2. Kekayaan Intelektual",
        body: "Semua konten di situs web ini — termasuk namun tidak terbatas pada teks, grafik, logo, foto, dokumentasi proyek, dan desain — adalah milik Indokoei International atau pemasok kontennya dan dilindungi oleh hukum hak cipta Indonesia dan internasional. Anda tidak boleh mereproduksi, mendistribusikan, memodifikasi, atau menampilkan secara publik konten apa pun tanpa izin tertulis sebelumnya dari IKI.",
      },
      {
        heading: "3. Penggunaan Situs Web",
        body: "Anda dapat menggunakan situs web ini hanya untuk tujuan yang sah. Anda setuju untuk tidak: (a) menggunakan situs web dengan cara apa pun yang dapat merusak, menonaktifkan, atau merusak situs web; (b) mencoba mendapatkan akses tidak sah ke bagian mana pun dari situs web atau sistem terkaitnya; (c) mengirimkan materi yang berbahaya, menyinggung, atau melanggar hukum melalui situs web; (d) memalsukan identitas atau afiliasi Anda.",
      },
      {
        heading: "4. Penafian Jaminan",
        body: "Informasi di situs web ini disediakan 'sebagaimana adanya' tanpa jaminan dalam bentuk apa pun, tersurat maupun tersirat. Meskipun kami berusaha untuk menjaga keakuratan dan kemutakhiran informasi, IKI tidak membuat pernyataan atau jaminan mengenai kelengkapan, keakuratan, keandalan, atau kesesuaian informasi apa pun. Ketergantungan apa pun yang Anda tempatkan pada informasi tersebut sepenuhnya merupakan risiko Anda sendiri.",
      },
      {
        heading: "5. Batasan Tanggung Jawab",
        body: "Sejauh yang diizinkan oleh hukum yang berlaku, Indokoei International tidak akan bertanggung jawab atas kerugian tidak langsung, insidental, khusus, konsekuensial, atau hukuman yang timbul dari atau terkait dengan penggunaan Anda atas situs web ini, bahkan jika IKI telah diberi tahu tentang kemungkinan kerugian tersebut.",
      },
      {
        heading: "6. Tautan Eksternal",
        body: "Situs web kami mungkin berisi tautan ke situs web eksternal untuk kenyamanan Anda. Tautan ini tidak menandakan dukungan kami terhadap situs tersebut. IKI tidak bertanggung jawab atas konten atau ketersediaan situs eksternal yang ditautkan.",
      },
      {
        heading: "7. Penafian Layanan Profesional",
        body: "Informasi yang disajikan di situs web ini mengenai layanan, proyek, dan keahlian kami hanya untuk tujuan informasi umum dan bukan merupakan saran rekayasa profesional. Layanan dan solusi rekayasa spesifik tunduk pada perjanjian keterlibatan profesional terpisah.",
      },
      {
        heading: "8. Hukum yang Mengatur",
        body: "Syarat Penggunaan ini akan diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap perselisihan yang timbul dari penggunaan Anda atas situs web ini akan tunduk pada yurisdiksi eksklusif pengadilan Jakarta, Indonesia.",
      },
      {
        heading: "9. Perubahan Syarat",
        body: "IKI berhak untuk mengubah Syarat Penggunaan ini kapan saja tanpa pemberitahuan sebelumnya. Perubahan akan segera berlaku setelah diposting. Penggunaan Anda yang berkelanjutan atas situs web ini merupakan penerimaan atas syarat yang direvisi.",
      },
      {
        heading: "10. Kontak",
        body: "Untuk pertanyaan apa pun mengenai Syarat Penggunaan ini, silakan hubungi kami di info@indokoei.co.id atau hubungi +62 21 7237620.",
      },
    ],
  },
};

/* ─── Modal Component ──────────────────────────────────────── */

export default function PolicyModal({ type, onClose }: PolicyModalProps) {
  const { language } = useLanguage();
  if (!type) return null;

  const content = language === 'en' ? contentEn : contentId;
  const data = content[type];
  const ui = language === 'en' ? {
    legalDoc: "Legal Document",
    lastUpdated: "Last Updated",
    intro: "This document has been prepared by",
    inAccordance: "in accordance with applicable Indonesian law and international best practices. Please read it carefully.",
    rights: "All rights reserved."
  } : {
    legalDoc: "Dokumen Hukum",
    lastUpdated: "Terakhir Diperbarui",
    intro: "Dokumen ini telah disiapkan oleh",
    inAccordance: "sesuai dengan hukum Indonesia yang berlaku dan praktik terbaik internasional. Harap baca dengan saksama.",
    rights: "Hak cipta dilindungi undang-undang."
  };

  return (
    <AnimatePresence>
      {type && (
        <>
          {/* Backdrop */}
          <motion.div
            key="policy-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-darkest/80 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            key="policy-panel"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-[5vh] bottom-[5vh] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-[71] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex-shrink-0 flex items-start justify-between gap-4 px-7 pt-7 pb-5 border-b border-very-light">
              <div>
                <p className="text-xs font-accent font-semibold text-medium-green uppercase tracking-widest mb-1">
                  {ui.legalDoc}
                </p>
                <h2 className="font-heading text-2xl font-bold text-darkest">{data.title}</h2>
                <p className="text-xs text-light-green mt-1">{ui.lastUpdated}: {data.lastUpdated}</p>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 w-9 h-9 bg-off-white rounded-full flex items-center justify-center text-medium-green hover:bg-very-light hover:text-dark-green transition-colors"
                aria-label="Close"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-7 py-6 space-y-6">
              {/* Intro banner */}
              <div className="bg-dark-green/5 border border-dark-green/15 rounded-2xl px-5 py-4 text-sm text-medium-green leading-relaxed">
                {ui.intro} <strong className="text-darkest">Indokoei International (IKI)</strong> {ui.inAccordance}
              </div>

              {data.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-heading font-bold text-darkest text-base mb-2">{section.heading}</h3>
                  <p className="text-sm text-medium-green leading-relaxed">{section.body}</p>
                </div>
              ))}

              {/* Footer note */}
              <div className="pt-4 border-t border-very-light text-xs text-light-green text-center">
                © {new Date().getFullYear()} Indokoei International. {ui.rights}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
