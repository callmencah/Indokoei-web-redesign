import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

// Clean SVG icons — no emoji, no AI look
const ValueIcons = {
  excellence: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  ),
  partnership: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  sustainability: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M2 22c1.25-1.25 2.5-2.5 3.75-2.5C7 19.5 7 21 8.25 21S9.5 19.5 10.75 19.5 11.75 21 13 21s1.25-1.5 2.5-1.5S16.75 21 18 21s1.25-1.5 2.5-1.5" />
      <path d="M12 14c0-4.4 3.6-8 8-8-4.4 0-8-3.6-8-8 0 4.4-3.6 8-8 8 4.4 0 8 3.6 8 8z" />
    </svg>
  ),
  innovation: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M9 8h6M9 11h4" />
    </svg>
  ),
} as const;

export default function AboutSection() {
  const { language } = useLanguage();
  const dict = t[language].about;

  const values: { iconKey: keyof typeof ValueIcons; title: string; desc: string }[] = [
    {
      iconKey: "excellence",
      title: dict.cards.excellence.title,
      desc: dict.cards.excellence.desc,
    },
    {
      iconKey: "partnership",
      title: dict.cards.partnership.title,
      desc: dict.cards.partnership.desc,
    },
    {
      iconKey: "sustainability",
      title: dict.cards.sustainable.title,
      desc: dict.cards.sustainable.desc,
    },
    {
      iconKey: "innovation",
      title: dict.cards.innovation.title,
      desc: dict.cards.innovation.desc,
    },
  ];

  return (
    <section id="about" className="relative py-28 bg-white overflow-hidden">
      {/* Decorative blob — right side only so it never clips mobile content */}
      <div className="absolute bottom-0 right-0 w-[320px] h-[320px] md:w-[400px] md:h-[400px] bg-off-white rounded-full translate-x-1/3 translate-y-1/4 pointer-events-none" />

      <div className="section-padding max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Left: Content */}
          <div>
            <SectionHeading
              tag={dict.tag}
              title={dict.title}
              highlight={dict.highlight}
              subtitle={dict.subtitle}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-medium-green leading-relaxed mb-8 font-body"
            >
              {language === 'en' 
                ? "We are a comprehensive infrastructure engineering consultancy covering the full project lifecycle — from feasibility studies and detailed design, to construction supervision and operation & maintenance. Our portfolio spans transportation, energy, water resources, urban development, and environmental management."
                : "Kami adalah konsultan rekayasa infrastruktur komprehensif yang mencakup seluruh siklus hidup proyek — mulai dari studi kelayakan dan desain detail, hingga pengawasan konstruksi dan operasi & pemeliharaan. Portofolio kami mencakup transportasi, energi, sumber daya air, tata kota, dan manajemen lingkungan."
              }
            </motion.p>

            {/* Highlights */}
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10"
            >
              {dict.highlights.map((item: string, i: number) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.06 }}
                  className="flex items-start gap-2.5 text-sm text-darkest"
                >
                  <CheckCircleIcon className="w-5 h-5 text-dark-green flex-shrink-0 mt-0.5" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-outline-dark"
              >
                {t[language].contact.title} {t[language].contact.highlight}
              </button>
            </motion.div>
          </div>

          {/* Right: Visual + Values */}
          <div className="flex flex-col gap-6">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden shadow-card-hover"
            >
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80"
                alt="Engineering team"
                className="w-full h-72 object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent" />
              {/* Badge */}
              <div className="absolute bottom-6 left-6 glass rounded-2xl px-5 py-3">
                <div className="font-accent font-bold text-off-white text-2xl">1992</div>
                <div className="text-very-light text-xs uppercase tracking-widest">{language === 'en' ? 'Year Founded' : 'Tahun Didirikan'}</div>
              </div>
              <div className="absolute top-6 right-6 glass rounded-2xl px-4 py-3 text-center">
                <div className="font-accent font-bold text-off-white text-xl">NK</div>
                <div className="text-very-light text-xs">{language === 'en' ? 'Partner' : 'Mitra'}</div>
              </div>
            </motion.div>

            {/* Value cards — 1-col on xs, 2-col on sm+ */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="min-w-0 bg-off-white rounded-2xl p-4 sm:p-5 border border-very-light hover:border-medium-green transition-all duration-300 group"
                >
                  {/* SVG icon — clean, no emoji */}
                  <div className="w-10 h-10 bg-white border border-very-light rounded-xl flex items-center justify-center mb-3 text-dark-green group-hover:bg-dark-green group-hover:text-off-white group-hover:border-dark-green transition-all duration-300 shadow-sm flex-shrink-0">
                    {ValueIcons[v.iconKey]}
                  </div>
                  <h4 className="font-heading font-semibold text-darkest text-sm mb-1 group-hover:text-dark-green transition-colors break-words">{v.title}</h4>
                  <p className="text-xs text-medium-green leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
