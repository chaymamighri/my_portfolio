import { motion, useReducedMotion } from "motion/react";
import {
  Code2,
  Database,
  Layers3,
  Wrench,
  Smartphone,
  Send,
  Repeat,
} from "lucide-react";

// Logos officiels (paquet devicon)
import reactLogo from "devicon/icons/react/react-original.svg";
import typescriptLogo from "devicon/icons/typescript/typescript-original.svg";
import javascriptLogo from "devicon/icons/javascript/javascript-original.svg";
import viteLogo from "devicon/icons/vitejs/vitejs-original.svg";
import reactRouterLogo from "devicon/icons/reactrouter/reactrouter-original.svg";
import htmlLogo from "devicon/icons/html5/html5-original.svg";
import cssLogo from "devicon/icons/css3/css3-original.svg";
import tailwindLogo from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import bootstrapLogo from "devicon/icons/bootstrap/bootstrap-original.svg";
import javaLogo from "devicon/icons/java/java-original.svg";
import hibernateLogo from "devicon/icons/hibernate/hibernate-original.svg";
import nodeLogo from "devicon/icons/nodejs/nodejs-original.svg";
import expressLogo from "devicon/icons/express/express-original.svg";
import postgresLogo from "devicon/icons/postgresql/postgresql-original.svg";
import mongoLogo from "devicon/icons/mongodb/mongodb-original.svg";
import flutterLogo from "devicon/icons/flutter/flutter-original.svg";
import dartLogo from "devicon/icons/dart/dart-original.svg";
import vscodeLogo from "devicon/icons/vscode/vscode-original.svg";
import intellijLogo from "devicon/icons/intellij/intellij-original.svg";
import gitLogo from "devicon/icons/git/git-original.svg";
import githubLogo from "devicon/icons/github/github-original.svg";
import postmanLogo from "devicon/icons/postman/postman-original.svg";
import androidStudioLogo from "devicon/icons/androidstudio/androidstudio-original.svg";
import npmLogo from "devicon/icons/npm/npm-original.svg";
import mavenLogo from "devicon/icons/maven/maven-original.svg";

// Logos de marque absents de devicon
import {
  SiSpringboot,
  SiSpringsecurity,
  SiSpring,
  SiJsonwebtokens,
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa";

import SectionTitle from "../components/SectionTitle";
import FallingStars from "../components/FallingStars";

const skillGroups = [
  {
    title: "Frontend",
    subtitle: "Building modern interfaces",
    icon: Layers3,
    skills: [
      { name: "React.js", logo: reactLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "Vite", logo: viteLogo },
      { name: "React Router", logo: reactRouterLogo },
      { name: "HTML5", logo: htmlLogo },
      { name: "CSS3", logo: cssLogo },
      { name: "Tailwind CSS", logo: tailwindLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    subtitle: "Building reliable APIs",
    icon: Code2,
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Spring Boot", icon: SiSpringboot, color: "text-[#6DB33F]" },
      {
        name: "Spring Security",
        icon: SiSpringsecurity,
        color: "text-[#6DB33F]",
      },
      {
        name: "Spring Data JPA",
        icon: SiSpring,
        color: "text-[#6DB33F]",
      },
      { name: "Hibernate", logo: hibernateLogo },
      { name: "Node.js", logo: nodeLogo },
      { name: "Express.js", logo: expressLogo, className: "dark:invert" },
      { name: "REST API", icon: Send, color: "text-violet-500" },
      {
        name: "JWT",
        icon: SiJsonwebtokens,
        color: "text-slate-800 dark:text-pink-400",
      },
    ],
  },
  {
    title: "Databases",
    subtitle: "Managing application data",
    icon: Database,
    skills: [
      { name: "PostgreSQL", logo: postgresLogo },
      { name: "MongoDB", logo: mongoLogo },
      { name: "SQL", icon: FaDatabase, color: "text-indigo-500" },
    ],
  },
  {
    title: "Mobile Development",
    subtitle: "Building cross-platform applications",
    icon: Smartphone,
    skills: [
      { name: "Flutter", logo: flutterLogo },
      { name: "Dart", logo: dartLogo },
    ],
  },
  {
    title: "Tools & Methodology",
    subtitle: "Tools and practices for an efficient workflow",
    icon: Wrench,
    skills: [
      { name: "VS Code", logo: vscodeLogo },
      { name: "IntelliJ IDEA", logo: intellijLogo },
      { name: "Android Studio", logo: androidStudioLogo },
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo, className: "dark:invert" },
      { name: "Postman", logo: postmanLogo },
      { name: "npm", logo: npmLogo },
      { name: "Maven", logo: mavenLogo },
      { name: "Agile / Scrum", icon: Repeat, color: "text-emerald-500" },
    ],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="skills"
      className="section-padding relative isolate overflow-hidden bg-slate-50/70 dark:bg-slate-950"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 top-20 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl dark:bg-emerald-500/5" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-teal-300/10 blur-3xl dark:bg-teal-500/5" />
        <FallingStars />
      </div>

      <div className="container-custom">
        <SectionTitle
          eyebrow="My Tech Stack"
          title="Technologies I work with"
          description="The technologies and tools I use to build modern web and mobile applications."
        />

        <motion.div
          className="grid gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.12,
              },
            },
          }}
        >
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <motion.article
                key={group.title}
                variants={reveal}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -5, transition: { duration: 0.22 } }
                }
                whileTap={
                  shouldReduceMotion ? undefined : { scale: 0.985 }
                }
                className="group relative h-full rounded-3xl p-px"
              >
                {/* Gradient border */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-400/35 via-teal-400/15 to-cyan-400/30 opacity-70 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"
                />

                {/* Main card */}
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] border border-slate-200/70 bg-white/95 p-5 shadow-sm transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-emerald-900/5 dark:border-slate-800/80 dark:bg-slate-900/95 dark:group-hover:shadow-emerald-500/5 sm:p-7">
                  {/* Decorative glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-emerald-400/10 blur-3xl transition-colors duration-300 group-hover:bg-emerald-400/20 group-active:bg-emerald-400/20"
                  />

                  <div className="relative">
                    {/* Group heading */}
                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={
                          shouldReduceMotion
                            ? undefined
                            : { rotate: -5, scale: 1.06 }
                        }
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.92 }
                        }
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700 transition-colors duration-300 group-hover:border-emerald-200 dark:border-emerald-900/60 dark:from-emerald-950/60 dark:to-teal-950/40 dark:text-emerald-400 dark:group-hover:border-emerald-700/70"
                      >
                        <GroupIcon
                          size={23}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </motion.div>

                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                          {group.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Technology items */}
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {group.skills.map((skill, skillIndex) => {
                        const SkillIcon = skill.icon;

                        return (
                          <motion.div
                            key={skill.name}
                            initial={{
                              opacity: 0,
                              y: shouldReduceMotion ? 0 : 12,
                            }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.35,
                              delay: shouldReduceMotion
                                ? 0
                                : Math.min(skillIndex * 0.04, 0.2),
                              ease: "easeOut",
                            }}
                            whileHover={
                              shouldReduceMotion
                                ? undefined
                                : {
                                    y: -4,
                                    scale: 1.025,
                                    transition: { duration: 0.18 },
                                  }
                            }
                            whileTap={
                              shouldReduceMotion
                                ? undefined
                                : {
                                    scale: 0.94,
                                    transition: { duration: 0.12 },
                                  }
                            }
                            className="group/skill flex min-h-[88px] touch-manipulation flex-col items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 px-2 py-4 text-center transition-[border-color,background-color,box-shadow] duration-200 hover:border-emerald-200 hover:bg-emerald-50/70 hover:shadow-md hover:shadow-emerald-900/5 active:border-emerald-300 active:bg-emerald-50 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-emerald-900 dark:hover:bg-emerald-950/30 dark:active:border-emerald-700/70 dark:active:bg-emerald-950/50"
                          >
                            <motion.div
                              whileHover={
                                shouldReduceMotion
                                  ? undefined
                                  : { rotate: 5, scale: 1.12 }
                              }
                              whileTap={
                                shouldReduceMotion
                                  ? undefined
                                  : { scale: 0.85 }
                              }
                              transition={{ duration: 0.18 }}
                            >
                              {skill.logo ? (
                                <img
                                  src={skill.logo}
                                  alt=""
                                  width={28}
                                  height={28}
                                  loading="lazy"
                                  className={`h-7 w-7 object-contain ${skill.className ?? ""}`}
                                />
                              ) : (
                                <SkillIcon
                                  size={28}
                                  aria-hidden="true"
                                  className={skill.color}
                                />
                              )}
                            </motion.div>

                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 sm:text-sm">
                              {skill.name}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}