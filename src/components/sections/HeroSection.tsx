import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownIcon, PlayIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

const floatingShapes = [
  { size: 320, top: "10%",  left: "5%",  delay: 0,   opacity: 0.06 },
  { size: 200, top: "60%",  left: "80%", delay: 1.5, opacity: 0.08 },
  { size: 150, top: "30%",  left: "70%", delay: 0.8, opacity: 0.05 },
  { size: 100, top: "75%",  left: "15%", delay: 2,   opacity: 0.07 },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const dict = t[language].hero;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y          = useTransform(scrollYProgress, [0, 1], ["0%",  "30%"]);
  const opacity    = useTransform(scrollYProgress, [0, 0.7], [1,    0]);
  const textY      = useTransform(scrollYProgress, [0, 1], ["0px", "-60px"]);

  const scrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero noise-overlay"
    >
      {/* Background image with parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=85"
          srcSet="
            https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=640&q=80 640w,
            https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1024&q=80 1024w,
            https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=85 1920w
          "
          sizes="100vw"
          alt="Infrastructure engineering"
          className="w-full h-full object-cover opacity-20"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-darkest/60 via-darkest/40 to-darkest/80" />
      </motion.div>

      {/* Floating geometric shapes — hidden on mobile to prevent overflow */}
      {floatingShapes.map((shape, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 7 + i * 1.5, repeat: Infinity, delay: shape.delay, ease: "easeInOut" }}
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            opacity: shape.opacity,
          }}
          className="hidden sm:block absolute border border-off-white/30 rounded-3xl rotate-12 pointer-events-none z-0"
        />
      ))}

      {/* Dot grid */}
      <div className="absolute inset-0 dot-pattern z-0 pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 section-padding max-w-screen-2xl mx-auto w-full pt-32 pb-20"
      >
        <div className="max-w-4xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-medium-green" />
            <span className="font-accent text-medium-green text-sm font-semibold uppercase tracking-widest">
              Est. 1992 · Jakarta, Indonesia
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold text-off-white leading-[1.08] mb-6"
          >
            {dict.engineering}
            <br />
            <span className="text-gradient-light italic">{dict.indonesia}</span>
            <br />
            {dict.future}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="text-lg md:text-xl text-very-light leading-relaxed max-w-xl mb-10 font-body"
          >
            {dict.subtitle}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-3 items-center mb-12 md:mb-16"
          >
            <button
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary text-base"
            >
              {dict.viewProjects}
              <ArrowDownIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline text-base"
            >
              <PlayIcon className="w-4 h-4" />
              {t[language].nav.getInTouch}
            </button>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="flex flex-wrap gap-6 md:gap-12"
          >
            {[
              { n: "32+", label: dict.stats.yearsActive },
              { n: "500+", label: dict.stats.projectsDelivered },
              { n: "15+", label: dict.stats.provincesCovered },
              { n: "200+", label: language === 'en' ? "Expert Engineers" : "Insinyur Ahli" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-accent text-3xl font-bold text-off-white">{stat.n}</div>
                <div className="font-body text-xs text-very-light uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-very-light text-xs font-accent uppercase tracking-widest hover:text-off-white transition-colors"
        aria-label="Scroll down"
      >
        <span>Scroll</span>
        <ArrowDownIcon className="w-5 h-5" />
      </motion.button>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-off-white to-transparent z-10 pointer-events-none" />
    </section>
  );
}
