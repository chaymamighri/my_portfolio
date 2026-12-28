import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import SectionTitle from "../components/SectionTitle";
import FallingStars from "../components/FallingStars";

const projects = [
  {
    title: "InVera ERP",
    category: "Full Stack · ERP · SaaS",
    featured: true,
    description:
      "Cloud-based multi-tenant ERP solution for SMEs, with a complementary Flutter mobile application.",
    highlights: [
      "Sales, purchasing and supplier management",
      "Inventory tracking and electronic invoicing",
      "Intelligent notifications and AI-powered assistant",
    ],
    images: [
      "/projects/invera/invera.png",
      "/projects/invera/invera1.png",
      "/projects/invera/inveraLog.png",
      "/projects/invera/invera2.png",
      "/projects/invera/invera3.png",
      "/projects/invera/invera4.png",
    ],
    technologies: ["React", "Spring Boot", "PostgreSQL", "Flutter", "JWT", "OpenRouter"],
  },
  {
    title: "Medical Appointment Management",
    category: "Full Stack · MERN",
    description:
      "A web application designed to digitize medical office workflows and simplify scheduling.",
    highlights: [
      "Patient records and appointments",
      "Workspaces for doctors and secretaries",
    ],
    images: [
      "/projects/medical_office/medical1.png",
      "/projects/medical_office/medical2.png",
      "/projects/medical_office/medical3.png",
    ],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    title: "AlloMaison — Home Services App",
    category: "Mobile Application · Flutter",
    description:
      "Mobile application to browse and book home services such as plumbing, electricity, cleaning, painting, gardening and babysitting.",
    highlights: [
      "Service browsing and booking",
      "Administration of providers, services and reservations",
    ],
    images: [
      "/projects/alloMaison/AlloMaison.png",
      "/projects/alloMaison/AlloMaison1.png",
      "/projects/alloMaison/AlloMaison2.png",
      "/projects/alloMaison/AlloMaison3.png",
      "/projects/alloMaison/AlloMaison4.png",
    ],
    technologies: ["Flutter", "Dart", "PHP", "MySQL", "REST API"],
  },
];

const arrowClass =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:bg-slate-900/95 dark:text-white dark:hover:text-emerald-400";

function Arrows({ title, onPrev, onNext }) {
  return (
    <>
      <button type="button" onClick={onPrev} aria-label={`Previous screenshot of ${title}`} className={`${arrowClass} left-2`}>
        <ChevronLeft size={19} aria-hidden="true" />
      </button>
      <button type="button" onClick={onNext} aria-label={`Next screenshot of ${title}`} className={`${arrowClass} right-2`}>
        <ChevronRight size={19} aria-hidden="true" />
      </button>
    </>
  );
}

// Fenêtre plein écran : <dialog> gère la touche Échap et le focus
function Lightbox({ src, title, onPrev, onNext, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} screenshots`}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") onPrev();
        if (event.key === "ArrowRight") onNext();
      }}
      className="fixed inset-0 m-0 flex h-dvh max-h-none w-screen max-w-none items-center justify-center bg-slate-950/90 p-4"
    >
      <img src={src} alt={`${title} screenshot`} className="max-h-[85vh] max-w-full rounded-xl object-contain" />
      <Arrows title={title} onPrev={onPrev} onNext={onNext} />
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
      >
        <X size={22} aria-hidden="true" />
      </button>
    </dialog>
  );
}

function ImageCarousel({ images, title, reduceMotion }) {
  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const total = images.length;

  const next = () => setCurrent((previous) => (previous + 1) % total);
  const prev = () => setCurrent((previous) => (previous - 1 + total) % total);

  return (
    <div className="flex h-full flex-col justify-center bg-slate-100/70 p-3 dark:bg-slate-950/60 sm:p-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Enlarge screenshot of ${title}`}
          className="absolute inset-0 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-500"
        >
          <motion.img
            key={images[current]}
            src={images[current]}
            alt={`${title} — screenshot ${current + 1} of ${total}`}
            loading="lazy"
            initial={{ opacity: reduceMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full object-contain"
          />
        </button>

        <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-slate-900/75 px-2.5 py-1 text-xs font-medium tabular-nums text-white">
          {current + 1} / {total}
          <Maximize2 size={12} aria-hidden="true" />
        </span>

        {total > 1 && <Arrows title={title} onPrev={prev} onNext={next} />}
      </div>

      {total > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Show screenshot ${index + 1} of ${title}`}
              aria-current={current === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                current === index
                  ? "w-6 bg-emerald-600 dark:bg-emerald-400"
                  : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600"
              }`}
            />
          ))}
        </div>
      )}

      {isOpen && (
        <Lightbox
          src={images[current]}
          title={title}
          onPrev={prev}
          onNext={next}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, reduceMotion }) {
  const { title, category, description, highlights, technologies, images, featured } = project;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/95 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 dark:border-slate-800 dark:bg-slate-900/95 dark:hover:border-emerald-800 ${
        featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.25fr_1fr]" : ""
      }`}
    >
      <div>
        <ImageCarousel images={images} title={title} reduceMotion={reduceMotion} />
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-7 ${featured ? "lg:justify-center lg:p-9" : ""}`}>
        {featured && (
          <span className="mb-4 self-start rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
            Featured project
          </span>
        )}

        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
          {category}
        </p>

        <h3 className={`mt-2 font-bold tracking-tight text-slate-900 dark:text-white ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
          {description}
        </p>

        <ul className="mt-4 space-y-2">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              {highlight}
            </li>
          ))}
        </ul>

        <ul className={`flex flex-wrap gap-2 pt-6 ${featured ? "" : "mt-auto"}`}>
          {technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="section-padding relative isolate overflow-hidden bg-slate-50/70 dark:bg-slate-950"
    >
      {/* Étoiles en arrière-plan */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <FallingStars />
      </div>

      <div className="container-custom">
        <SectionTitle
          eyebrow="Projects"
          title="Some things I've built"
          description="Projects that demonstrate my experience in web, backend, mobile and business applications."
        />

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} reduceMotion={shouldReduceMotion} />
          ))}
        </div>
      </div>
    </section>
  );
}