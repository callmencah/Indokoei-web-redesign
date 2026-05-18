import { motion } from "framer-motion";
import { statsEn, statsId } from "../../data/achievements";
import AnimatedCounter from "../ui/AnimatedCounter";
import { useLanguage } from "../../context/LanguageContext";

export default function StatsSection() {
  const { language } = useLanguage();
  const stats = language === 'en' ? statsEn : statsId;

  return (
    <section className="relative bg-dark-green py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 dot-pattern pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-medium-green/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-dark-bg/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative section-padding max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                light
              />
              {/* Divider */}
              {index < stats.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 -right-8 w-px h-16 bg-medium-green/40" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
