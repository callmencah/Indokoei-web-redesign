import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { clients } from "../../data/clients";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

export default function ClientsSection() {
  const { language } = useLanguage();
  const dict = t[language].clients;

  // Duplicate for infinite marquee
  const doubled = [...clients, ...clients];

  return (
    <section id="clients" className="relative py-24 bg-white overflow-hidden">
      <div className="section-padding max-w-screen-2xl mx-auto mb-14">
        <SectionHeading
          tag={dict.tag}
          title={dict.title}
          highlight={dict.highlight}
          subtitle={dict.subtitle}
          center
        />
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="marquee-track">
          {doubled.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              className="flex-shrink-0 mx-4 group"
            >
              <div className="flex items-center gap-3 bg-off-white border border-very-light rounded-2xl px-7 py-5 hover:border-medium-green hover:shadow-card transition-all duration-300 cursor-default min-w-max">
                {/* Logo placeholder */}
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-accent font-bold text-sm flex-shrink-0 ${
                    client.type === "group"
                      ? "bg-dark-green/10 text-dark-green"
                      : client.type === "government"
                      ? "bg-blue-50 text-blue-600"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {client.logo.slice(0, 2)}
                </div>
                <span className="font-body font-medium text-darkest text-sm whitespace-nowrap">
                  {client.name}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-accent ${
                    client.type === "group"
                      ? "bg-dark-green/10 text-dark-green"
                      : client.type === "government"
                      ? "bg-blue-50 text-blue-600"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {client.type === "group" ? dict.types.group : client.type === "government" ? dict.types.gov : dict.types.private}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partner categories */}
      <div className="section-padding max-w-screen-2xl mx-auto mt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              color: "bg-dark-green/5 border-dark-green/20",
              dot: "bg-dark-green",
              label: dict.categories[0].label,
              desc: dict.categories[0].desc,
              count: dict.categories[0].count,
            },
            {
              color: "bg-blue-50 border-blue-200",
              dot: "bg-blue-500",
              label: dict.categories[1].label,
              desc: dict.categories[1].desc,
              count: dict.categories[1].count,
            },
            {
              color: "bg-amber-50 border-amber-200",
              dot: "bg-amber-500",
              label: dict.categories[2].label,
              desc: dict.categories[2].desc,
              count: dict.categories[2].count,
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl border px-6 py-5 ${item.color} flex items-center gap-4`}
            >
              <div className={`w-3 h-3 rounded-full ${item.dot} flex-shrink-0`} />
              <div>
                <div className="font-heading font-semibold text-darkest">{item.label}</div>
                <div className="text-xs text-medium-green mt-0.5">{item.desc}</div>
              </div>
              <span className="ml-auto font-accent font-bold text-sm text-medium-green whitespace-nowrap">{item.count}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
