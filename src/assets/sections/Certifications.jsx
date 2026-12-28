import { motion, useReducedMotion } from "motion/react";
import { Award, ExternalLink } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const certifications = [
  {
    title: "Cypher Fundamentals",
    issuer: "Neo4j GraphAcademy",
    date: "March 2025",
    image:
      "https://graphacademy.neo4j.com/c/2b6a2622-62f1-4161-a482-1e66e872bc7a/opengraph-image?8ec231672a057bb4",
    link: "https://graphacademy.neo4j.com/c/2b6a2622-62f1-4161-a482-1e66e872bc7a",
  },
  {
    title: "Neo4j Fundamentals",
    issuer: "Neo4j GraphAcademy",
    date: "February 2025",
    image:
      "https://graphacademy.neo4j.com/c/948d1e2c-f28d-4329-9f63-0f2046a5c01d/opengraph-image?8ec231672a057bb4",
    link: "https://graphacademy.neo4j.com/c/948d1e2c-f28d-4329-9f63-0f2046a5c01d",
  },
];

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="section-padding bg-slate-50 dark:bg-slate-900"
    >
      <div className="container-custom">
        <SectionTitle
          eyebrow="Certifications"
          title="My certifications"
          description="Certifications that support my development skills."
        />

        <div className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
          {certifications.map((certification, index) => (
            <motion.article
              key={certification.link}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-500/5 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-emerald-800"
            >
              {/* Certificate preview, opens the certificate page in a new tab */}
              <a
                href={certification.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View certificate: ${certification.title}`}
                className="block aspect-[1200/630] overflow-hidden bg-slate-100 p-3 dark:bg-slate-800"
              >
                <img
                  src={certification.image}
                  alt={`${certification.title} certificate`}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </a>

              <div className="flex flex-1 flex-col p-6">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <Award size={14} aria-hidden="true" />
                  {certification.issuer} · {certification.date}
                </p>

                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                  {certification.title}
                </h3>

                <a
                  href={certification.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  Verify certificate
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}