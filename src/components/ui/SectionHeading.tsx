import { motion } from "framer-motion";

interface SectionHeadingProps {
  tag: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionHeading({
  tag,
  title,
  highlight,
  subtitle,
  light = false,
  center = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={center ? "text-center" : ""}
    >
      <span className={`section-tag mb-4 block ${light ? "text-very-light" : "text-medium-green"}`}>
        <span className={`w-8 h-px inline-block align-middle mr-2 ${light ? "bg-very-light" : "bg-medium-green"}`} />
        {tag}
        <span className={`w-8 h-px inline-block align-middle ml-2 ${light ? "bg-very-light" : "bg-medium-green"}`} />
      </span>

      <h2 className={`font-heading text-4xl md:text-5xl font-bold leading-tight mb-4 ${light ? "text-off-white" : "text-darkest"}`}>
        {title}{" "}
        {highlight && (
          <span className={light ? "text-gradient-light" : "text-gradient"}>
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className={`text-lg leading-relaxed max-w-2xl ${center ? "mx-auto" : ""} ${light ? "text-very-light" : "text-medium-green"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
