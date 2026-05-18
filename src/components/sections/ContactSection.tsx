import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { PhoneIcon, EnvelopeIcon, MapPinIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

interface FormData {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  company: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { language } = useLanguage();
  const dict = t[language].contact;

  const contactInfo = [
    {
      icon: PhoneIcon,
      label: dict.labels.phone,
      value: "+62 21 7237620",
      href: "tel:+62217237620",
    },
    {
      icon: EnvelopeIcon,
      label: dict.labels.email,
      value: "info@indokoei.co.id",
      href: "mailto:info@indokoei.co.id",
    },
    {
      icon: MapPinIcon,
      label: dict.labels.address,
      value: "Jl. Sultan Hasanudin No.45, Melawai, Kebayoran Baru, Jakarta Selatan",
      href: "https://maps.app.goo.gl/Jx8QKgeumPtaitU48",
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-28 bg-off-white overflow-hidden">
      {/* BG decoration */}
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-very-light rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-very-light rounded-full blur-3xl pointer-events-none" />

      <div className="section-padding max-w-screen-2xl mx-auto">
        <div className="text-center mb-16">
          <SectionHeading
            tag={dict.tag}
            title={dict.title}
            highlight={dict.highlight}
            subtitle={dict.subtitle}
            center
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 xl:gap-16">
          {/* Left: Contact info + map placeholder */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Info cards */}
            <div className="flex flex-col gap-5">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.label === dict.labels.address ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-very-light hover:border-medium-green hover:shadow-card transition-all duration-300 group"
                >
                  <div className="w-11 h-11 bg-off-white group-hover:bg-dark-green rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    <info.icon className="w-5 h-5 text-dark-green group-hover:text-off-white transition-colors duration-300" />
                  </div>
                  <div>
                    <div className="font-accent text-xs text-medium-green uppercase tracking-widest mb-1">{info.label}</div>
                    <div className="font-body text-darkest text-sm leading-snug">{info.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="rounded-2xl overflow-hidden border border-very-light shadow-card flex-1 min-h-52"
            >
              <iframe
                title="Indokoei Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2880786576516!2d106.79700031413918!3d-6.243049395499434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f69e0b1bcf%3A0xf19edca7fa6e3327!2sJl.%20Sultan%20Hasanudin%20No.45%2C%20Melawai%2C%20Kec.%20Kby.%20Baru%2C%20Kota%20Jakarta%20Selatan!5e0!3m2!1sen!2sid!4v1716028800000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "200px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-card border border-very-light">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 bg-off-white rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">🎉</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-darkest mb-3">{dict.form.successTitle}</h3>
                  <p className="text-medium-green mb-6">
                    {dict.form.successDesc}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline-dark text-sm"
                  >
                    {dict.form.sendAnother}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h3 className="font-heading text-2xl font-bold text-darkest mb-2">{dict.form.title}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-accent font-semibold text-medium-green uppercase tracking-widest mb-2">
                        {dict.form.fullName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-off-white border border-very-light rounded-xl px-4 py-3 text-darkest text-sm focus:outline-none focus:border-dark-green focus:ring-2 focus:ring-dark-green/10 transition-all placeholder:text-light-green"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-accent font-semibold text-medium-green uppercase tracking-widest mb-2">
                        {dict.form.emailAddress}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="w-full bg-off-white border border-very-light rounded-xl px-4 py-3 text-darkest text-sm focus:outline-none focus:border-dark-green focus:ring-2 focus:ring-dark-green/10 transition-all placeholder:text-light-green"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-accent font-semibold text-medium-green uppercase tracking-widest mb-2">
                      {dict.form.company}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="PT. Example Indonesia"
                      className="w-full bg-off-white border border-very-light rounded-xl px-4 py-3 text-darkest text-sm focus:outline-none focus:border-dark-green focus:ring-2 focus:ring-dark-green/10 transition-all placeholder:text-light-green"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-accent font-semibold text-medium-green uppercase tracking-widest mb-2">
                      {dict.form.subject}
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-off-white border border-very-light rounded-xl px-4 py-3 text-darkest text-sm focus:outline-none focus:border-dark-green focus:ring-2 focus:ring-dark-green/10 transition-all"
                    >
                      <option value="">{dict.form.subjectOptions.placeholder}</option>
                      <option value="project-inquiry">{dict.form.subjectOptions.inquiry}</option>
                      <option value="engineering-consultation">{dict.form.subjectOptions.consultation}</option>
                      <option value="partnership">{dict.form.subjectOptions.partnership}</option>
                      <option value="vendor">{dict.form.subjectOptions.vendor}</option>
                      <option value="other">{dict.form.subjectOptions.other}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-accent font-semibold text-medium-green uppercase tracking-widest mb-2">
                      {dict.form.message}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder={dict.form.messagePlaceholder}
                      className="w-full bg-off-white border border-very-light rounded-xl px-4 py-3 text-darkest text-sm focus:outline-none focus:border-dark-green focus:ring-2 focus:ring-dark-green/10 transition-all resize-none placeholder:text-light-green"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary justify-center py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        {dict.form.sending}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        {dict.form.sendButton}
                        <PaperAirplaneIcon className="w-4 h-4" />
                      </span>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
