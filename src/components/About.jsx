import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  Database,
  GraduationCap,
  Languages,
  MapPin,
  Monitor,
  Server,
  ShieldCheck,
} from "lucide-react";
import { about } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const icons = {
  server: Server,
  monitor: Monitor,
  database: Database,
  shield: ShieldCheck,
  brain: Brain,
  chart: BarChart3,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  const { story, education, strengths, languages, location } = about;

  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-24">
      <div className="pointer-events-none absolute -left-20 top-1/3 h-96 w-96 rounded-full bg-violetGlow/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="My Journey"
          subtitle="From curiosity to building full-stack applications — and next, data."
        />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* Story */}
          <motion.article
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="glass relative flex flex-col overflow-hidden rounded-3xl p-7 shadow-panel sm:p-9"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orchidGlow/15 blur-3xl" />
            <h3 className="relative font-display text-sm font-semibold uppercase tracking-[0.3em] text-violet-200">
              My Story
            </h3>
            <div className="relative mt-5 space-y-5 text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              {story.map((para) => (
                <p key={para.slice(0, 20)}>{para}</p>
              ))}
            </div>

            <div className="relative mt-auto flex flex-wrap gap-3 pt-8 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-stroke bg-white/5 px-4 py-2">
                <MapPin size={15} className="text-violet-300" />
                {location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-stroke bg-white/5 px-4 py-2">
                <Languages size={15} className="text-violet-300" />
                {languages.join(" · ")}
              </span>
            </div>
          </motion.article>

          <div className="flex flex-col gap-6">
            {/* Education */}
            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -4 }}
              className="glass relative overflow-hidden rounded-3xl p-6 shadow-panel transition-colors hover:border-violetGlow/50"
            >
              <div className="flex items-start gap-4">
                <span className="rounded-2xl bg-gradient-to-br from-violetGlow to-orchidGlow p-3 shadow-neon">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-200">
                    Education
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{education.college}</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-stroke bg-white/5 p-3 text-center">
                  <p className="font-display text-xl font-bold">{education.cgpa}</p>
                  <p className="mt-0.5 text-xs text-slate-400">CGPA</p>
                </div>
                <div className="rounded-2xl border border-stroke bg-white/5 p-3 text-center">
                  <p className="font-display text-xl font-bold">{education.year}</p>
                  <p className="mt-0.5 text-xs text-slate-400">Graduation</p>
                </div>
              </div>
            </motion.article>

            {/* Strengths */}
            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
              className="grid grid-cols-2 gap-3"
            >
              {strengths.map(({ icon, label, detail }) => {
                const Icon = icons[icon] ?? Brain;
                return (
                  <motion.li
                    key={label}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="glass group rounded-2xl p-4 transition-colors hover:border-violetGlow/50"
                  >
                    <Icon
                      size={20}
                      className="text-violet-300 transition group-hover:text-orchidGlow"
                    />
                    <p className="mt-3 text-sm font-semibold text-white">{label}</p>
                    <p className="mt-1 text-xs leading-snug text-slate-400">{detail}</p>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
