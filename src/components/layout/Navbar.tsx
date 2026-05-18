import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bars3Icon, XMarkIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import Logo from "../ui/Logo";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const { language, toggleLanguage } = useLanguage();
  const dict = t[language].nav;

  const navLinks = [
    { label: dict.home,         href: "#home" },
    { label: dict.about,        href: "#about" },
    { label: dict.services,     href: "#services" },
    { label: dict.projects,     href: "#projects" },
    { label: dict.achievements, href: "#achievements" },
    { label: dict.contact,      href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark shadow-[0_4px_30px_rgba(0,0,0,0.3)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="section-padding flex items-center justify-between max-w-screen-2xl mx-auto">
          {/* Logo */}
          <button onClick={() => handleNavClick("#home")} className="flex items-center group pt-1">
            <Logo light={true} />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-4 py-2 font-accent text-sm font-medium rounded-full transition-all duration-300 ${
                  activeLink === link.href
                    ? "text-off-white"
                    : "text-very-light hover:text-off-white"
                }`}
              >
                {activeLink === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-dark-green rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          {/* CTA & Lang Switcher */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Lang Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-very-light hover:text-off-white transition-colors text-sm font-accent font-medium px-2"
              aria-label="Toggle Language"
            >
              <GlobeAltIcon className="w-5 h-5" />
              <span>{language === 'en' ? 'EN' : 'ID'}</span>
            </button>
            
            <button
              onClick={() => handleNavClick("#contact")}
              className="btn-primary text-sm py-2.5 px-5"
            >
              {dict.getInTouch}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="text-off-white p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-1 font-accent text-sm font-medium"
            >
              <GlobeAltIcon className="w-5 h-5" />
              {language.toUpperCase()}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-off-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-40 glass-dark shadow-xl"
          >
            <nav className="section-padding py-6 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-left px-4 py-3 rounded-xl font-accent font-medium transition-colors duration-200 ${
                    activeLink === link.href
                      ? "bg-dark-green text-off-white"
                      : "text-very-light hover:text-off-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <button
                onClick={() => handleNavClick("#contact")}
                className="btn-primary mt-2 justify-center"
              >
                {dict.getInTouch}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
