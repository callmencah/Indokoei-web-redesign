import { useState } from "react";
import { motion } from "framer-motion";
import { PhoneIcon, EnvelopeIcon, MapPinIcon, ArrowUpIcon, CheckBadgeIcon } from "@heroicons/react/24/outline";
import PolicyModal, { type PolicyType } from "../ui/PolicyModal";
import Logo from "../ui/Logo";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";
import { servicesEn, servicesId } from "../../data/services";

const groupCompanies = [
  "Nippon Koei Co., Ltd.",
  "Philkoei International",
  "Nippon Koei Vietnam",
  "Nippon Koei India",
  "Nippon Koei Bangladesh",
  "BDP Holdings Limited",
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);
  const { language } = useLanguage();
  const dict = t[language];
  const footerDict = dict.footer;
  const services = language === 'en' ? servicesEn : servicesId;

  const quickLinks = [
    { label: dict.nav.about,   href: "#about" },
    { label: dict.nav.services,   href: "#services" },
    { label: dict.nav.projects,     href: "#projects" },
    { label: dict.nav.achievements, href: "#achievements" },
    { label: dict.nav.contact,   href: "#contact" },
  ];

  return (
    <>
      <footer className="bg-darkest relative overflow-hidden">
        {/* Decorative top border */}
        <div className="h-px bg-gradient-to-r from-transparent via-dark-green to-transparent" />

        {/* Dot pattern */}
        <div className="absolute top-0 right-0 w-96 h-96 dot-pattern opacity-20 pointer-events-none" />

        <div className="section-padding max-w-screen-2xl mx-auto pt-20 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <Logo light />
              </div>
              <p className="text-very-light text-sm leading-relaxed mb-6">
                {footerDict.desc}
              </p>
              <div className="flex flex-col gap-3 text-sm">
                <a href="tel:+62217237620" className="flex items-center gap-3 text-very-light hover:text-off-white transition-colors group">
                  <PhoneIcon className="w-4 h-4 text-medium-green group-hover:text-light-green flex-shrink-0" />
                  +62 21 7237620
                </a>
                <a href="mailto:info@indokoei.co.id" className="flex items-center gap-3 text-very-light hover:text-off-white transition-colors group">
                  <EnvelopeIcon className="w-4 h-4 text-medium-green group-hover:text-light-green flex-shrink-0" />
                  info@indokoei.co.id
                </a>
                <a
                  href="https://maps.app.goo.gl/Jx8QKgeumPtaitU48"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-very-light hover:text-off-white transition-colors group"
                >
                  <MapPinIcon className="w-4 h-4 text-medium-green group-hover:text-light-green flex-shrink-0 mt-0.5" />
                  Jl. Sultan Hasanudin No.45, Melawai, Kebayoran Baru, Jakarta Selatan
                </a>
              </div>

              {/* Certified Company Badges */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex flex-wrap gap-4">
                  {['9001:2015', '14001:2015', '45001:2018'].map((iso) => (
                    <div key={iso} className="flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg p-1 group relative cursor-help">
                      <div className="w-full h-full rounded-full border-2 border-dark-green flex flex-col items-center justify-center bg-off-white">
                        <span className="text-[7px] font-accent font-bold text-dark-green uppercase tracking-tighter leading-none mt-0.5">Certified</span>
                        <span className="text-[11px] font-sans font-black text-darkest leading-none mt-0.5">ISO</span>
                        <span className="text-[6.5px] font-sans font-bold text-medium-green leading-none mb-0.5">{iso}</span>
                      </div>
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-dark-bg text-off-white text-[10px] px-2.5 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        ISO {iso} Certified
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-off-white text-lg mb-6">{footerDict.quickLinks}</h4>
              <ul className="flex flex-col gap-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => {
                        const el = document.querySelector(link.href);
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-very-light hover:text-off-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <span className="w-4 h-px bg-medium-green group-hover:w-6 group-hover:bg-light-green transition-all duration-300" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-heading font-bold text-off-white text-lg mb-6">{footerDict.services}</h4>
              <ul className="flex flex-col gap-3">
                {services.map((s) => (
                  <li key={s.id} className="text-very-light text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-medium-green rounded-full flex-shrink-0" />
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Group Companies */}
            <div>
              <h4 className="font-heading font-bold text-off-white text-lg mb-6">Group Companies</h4>
              <ul className="flex flex-col gap-3">
                {groupCompanies.map((c) => (
                  <li key={c} className="text-very-light text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-medium-green rounded-full flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-very-light text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Indokoei International. {footerDict.copyright}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-xs text-very-light">
              <button
                onClick={() => setActivePolicy("privacy")}
                className="hover:text-off-white transition-colors hover:underline underline-offset-2"
              >
                {footerDict.privacyPolicy}
              </button>
              <button
                onClick={() => setActivePolicy("cookie")}
                className="hover:text-off-white transition-colors hover:underline underline-offset-2"
              >
                {footerDict.cookiePolicy}
              </button>
              <button
                onClick={() => setActivePolicy("terms")}
                className="hover:text-off-white transition-colors hover:underline underline-offset-2"
              >
                {footerDict.termsOfUse}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll to top — raised higher on mobile to avoid overlap */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-11 h-11 md:w-12 md:h-12 bg-dark-green rounded-full flex items-center justify-center shadow-glow z-50 hover:bg-medium-green transition-colors duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUpIcon className="w-5 h-5 text-off-white" />
        </motion.button>
      </footer>

      {/* Policy modals — rendered at root level to overlay everything */}
      <PolicyModal type={activePolicy} onClose={() => setActivePolicy(null)} />
    </>
  );
}
