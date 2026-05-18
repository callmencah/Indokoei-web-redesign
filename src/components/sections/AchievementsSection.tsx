import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { achievementsEn, achievementsId } from "../../data/achievements";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

export default function AchievementsSection() {
  const { language } = useLanguage();
  const dict = t[language].achievements;
  const achievements = language === 'en' ? achievementsEn : achievementsId;

  return (
    <section id="achievements" className="relative py-28 bg-gradient-hero overflow-hidden noise-overlay">
      {/* Decorations */}
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-medium-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative section-padding max-w-screen-2xl mx-auto">
        <div className="text-center mb-20">
          <SectionHeading
            tag={dict.tag}
            title={dict.title}
            highlight={dict.highlight}
            subtitle={dict.subtitle}
            light
            center
          />
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-medium-green to-transparent hidden md:block" />

          <div className="flex flex-col gap-8 md:gap-12">
            {achievements.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Mobile: left border accent */}
                <div className="md:hidden flex items-start gap-4 w-full">
                  <div className="flex-shrink-0 w-10 h-10 bg-dark-green border-2 border-medium-green rounded-full flex items-center justify-center shadow-glow">
                    <span className="font-accent font-bold text-off-white text-[10px]">{item.year.slice(2)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-accent text-medium-green text-xs uppercase tracking-widest mb-1">{item.year}</div>
                    <div className="glass rounded-2xl p-5">
                      <h3 className="font-heading text-lg font-bold text-off-white mb-1">{item.title}</h3>
                      <p className="text-very-light text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>

                {/* Desktop: alternating layout */}
                <div className={`hidden md:block flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div
                    className={`glass rounded-2xl p-7 hover:border-medium-green/40 transition-colors duration-300 ${
                      index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                    } max-w-md`}
                  >
                    {/* SVG icon — clean, no emoji */}
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-4 text-light-green group-hover:bg-dark-green group-hover:text-off-white transition-all duration-300">
                      {item.id === 1 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      )}
                      {item.id === 2 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      )}
                      {item.id === 3 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      )}
                      {item.id === 4 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                      {item.id === 5 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      )}
                      {item.id === 6 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                        </svg>
                      )}
                      {item.id === 7 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      )}
                    </div>
                    <div className="font-accent text-medium-green text-sm uppercase tracking-widest mb-1">
                      {item.year}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-off-white mb-2">{item.title}</h3>
                    <p className="text-very-light text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* Center dot (desktop only) */}
                <div className="hidden md:flex w-14 h-14 bg-dark-green border-4 border-medium-green rounded-full items-center justify-center flex-shrink-0 z-10 shadow-glow">
                  <span className="font-accent font-bold text-off-white text-xs">{item.year.slice(2)}</span>
                </div>

                {/* Empty spacer (desktop only) */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
