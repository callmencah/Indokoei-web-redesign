import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../ui/ProjectCard";
import { projectsEn, projectsId, categoriesEn, categoriesId } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../i18n/translations";

export default function ProjectsSection() {
  const { language } = useLanguage();
  const dict = t[language].projects;
  const projects = language === 'en' ? projectsEn : projectsId;
  const categories = language === 'en' ? categoriesEn : categoriesId;

  // The activeCategory state stores the index of the selected category 
  // so switching languages doesn't break the filter.
  const [activeCatIndex, setActiveCatIndex] = useState(0);

  const filtered =
    activeCatIndex === 0
      ? projects
      : projects.filter((p) => p.category === categories[activeCatIndex]);

  return (
    <section id="projects" className="relative py-28 bg-off-white overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-very-light/50 rounded-full translate-x-1/2 blur-3xl pointer-events-none" />

      <div className="section-padding max-w-screen-2xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <SectionHeading
            tag={dict.tag}
            title={dict.title}
            highlight={dict.highlight}
            subtitle={dict.subtitle}
          />

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat, index) => (
              <button
                key={cat}
                onClick={() => setActiveCatIndex(index)}
                className={`px-4 py-2 rounded-full text-sm font-accent font-medium transition-all duration-300 ${
                  activeCatIndex === index
                    ? "bg-dark-green text-off-white shadow-card"
                    : "bg-white text-medium-green border border-very-light hover:border-medium-green hover:text-dark-green"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7"
        >
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="text-medium-green mb-6 font-body">
            {language === 'en'
              ? "These are just a few highlights from our portfolio of 500+ completed projects."
              : "Ini hanya beberapa sorotan dari portofolio 500+ proyek kami yang telah selesai."
            }
          </p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-outline-dark"
          >
            {dict.discussSimilar}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
