import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import ServiceCard from "../ui/ServiceCard";
import { servicesEn, servicesId } from "../../data/services";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

export default function ServicesSection() {
  const { language } = useLanguage();
  const dict = t[language].services;
  const services = language === 'en' ? servicesEn : servicesId;

  return (
    <section id="services" className="relative py-28 bg-off-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-very-light/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="section-padding max-w-screen-2xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <SectionHeading
            tag={dict.tag}
            title={dict.title}
            highlight={dict.highlight}
            subtitle={dict.subtitle}
          />
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-sm text-light-green max-w-xs text-right hidden lg:block font-body italic"
          >
            {language === 'en' 
              ? "Backed by Nippon Koei Co., Ltd. Japan — one of the world's leading engineering consultancies."
              : "Didukung oleh Nippon Koei Co., Ltd. Jepang — salah satu konsultan rekayasa terkemuka di dunia."
            }
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
