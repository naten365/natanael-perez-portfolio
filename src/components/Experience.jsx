import { useState } from "react";
import { useInView } from "../hooks/useInView";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const EXPERIENCE = [
  {
    id: 1,
    company: "Politécnico ITLA",
    role: "Software student",
    period: "2019 — 2025",
    duration: "6 years",
    type: "Full-time",
    location: "Santo Domingo, Las Americas",
    logo: "P",
    logoColor: { bg: "#000", text: "#fff" },
    current: true,
    description: "Development and maintenance of dashboards using PHP and SQL. Optimization of Web Vitals, micro-frontend architecture, and technical leadership of a team of 4 developers.",
    achievements: [
      "Reduje el bundle size un 38% con code-splitting y tree-shaking",
      "I implemented micro-frontend architecture with Module Federation",
      "I led the migration from Javascript to technologies like PHP",
      "I add value by assigning roles to my colleague and improving the optimization and efficiency of the system.",
    ],
    stack: ["Javascript", "PHP", "Tailwind", "SQL"],
    // images: [
    //   "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    // ],
  },
//   {
//     id: 2,
//     company: "Stripe",
//     role: "Fullstack Developer",
//     period: "2021 — 2023",
//     duration: "2 años",
//     type: "Full-time",
//     location: "Híbrido · Dublin, IE",
//     logo: "S",
//     logoColor: { bg: "#635bff", text: "#fff" },
//     current: false,
//     description:
//       "Desarrollo de funcionalidades críticas en el portal de desarrolladores de Stripe. Integración de APIs de pago y construcción de SDKs internos usados por 200+ equipos.",
//     achievements: [
//       "Construí el SDK interno de pagos adoptado por 200+ equipos",
//       "Desarrollé el sistema de webhooks con retry automático y dead-letter queue",
//       "Reduje el tiempo de integración de nuevos merchants de 5 días a 8 horas",
//       "Escribí documentación técnica con 95% de satisfacción en encuestas internas",
//     ],
//     stack: ["React", "Node.js", "Go", "PostgreSQL", "Redis"],
//   },
//   {
//     id: 3,
//     company: "Cabify",
//     role: "Frontend Developer",
//     period: "2019 — 2021",
//     duration: "2 años",
//     type: "Full-time",
//     location: "Presencial · Madrid, ES",
//     logo: "C",
//     logoColor: { bg: "#7c3aed", text: "#fff" },
//     current: false,
//     description:
//       "Desarrollo de la app web de Cabify para pasajeros y conductores. Implementación del design system interno y mejora de la experiencia de reserva en mercados latinoamericanos.",
//     achievements: [
//       "Construí el design system base usado por 12 equipos de producto",
//       "Implementé internacionalización (i18n) para 10 países de LATAM",
//       "Aumenté la tasa de conversión del funnel de reserva un 22%",
//       "Migré la app de Angular a React con zero downtime",
//     ],
//     stack: ["React", "TypeScript", "Sass", "Jest", "Cypress"],
//   },
//   {
//     id: 4,
//     company: "Freelance",
//     role: "Web Developer",
//     period: "2018 — 2019",
//     duration: "1 año",
//     type: "Freelance",
//     location: "Remote",
//     logo: "F",
//     logoColor: { bg: "#f59e0b", text: "#fff" },
//     current: false,
//     description:
//       "Desarrollo de proyectos web para pequeñas y medianas empresas. E-commerce, landing pages y aplicaciones a medida para clientes de España y México.",
//     achievements: [
//       "Entregué 18 proyectos con NPS promedio de 9.2/10",
//       "Construí una tienda online con 10k+ productos para cliente retail",
//       "Automaticé reportes de ventas reduciendo 6h/semana de trabajo manual",
//     ],
//     stack: ["Vue.js", "PHP", "MySQL", "WordPress"],
//   },
];

const PHILOSOPHY = [
  {
    id: 1,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Code as craft",
    body: "I write code with the next developer who will read it in mind. Readability isn't a luxury—it's an architectural decision. A well-named system is a self-documenting system.",
    tag: "clean code",
  },
  {
    id: 2,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Default performance",
    body: "Performance isn't an afterthought—it's a design constraint from the very first commit. Every kilobyte of JS has a real cost on mid-range devices.",
    tag: "performance",
  },
  {
    id: 3,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Empathy with the user",
    body: "Every UI decision has a human impact. Design for the person with 3 tabs open, the phone at 12% battery, and little time. Accessibility isn't optional.",
    tag: "ux",
  },
  {
    id: 4,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Simplicity over ingenuity",
    body: "I prefer boring solutions that work to brilliant abstractions that nobody understands. Unresolved complexity tends to accumulate until it becomes an unpayable debt.",
    tag: "pragmatism",
  },
  {
    id: 5,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Continuous iteration",
    body: "The best code is the one that can be changed. Rapid shipping with real observability surpasses any paper architecture plan. Real data beats assumptions.",
    tag: "agile",
  },
  {
    id: 6,
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "Continuous learning",
    body: "Technology changes faster than any roadmap. I invest time each week in reading RFCs, reviewing source code of open-source projects, and studying patterns of scalable systems.",
    tag: "growth",
  },
];

// ─── EXPERIENCE CARD ──────────────────────────────────────────────────────────
function ExperienceCard({ job, isLast }) {
  const [expanded, setExpanded] = useState(job.current);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const hasImages = job.images && job.images.length > 0;
  const currentImage = hasImages ? job.images[currentImageIndex] : null;

  const goToPrevImage = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev - 1 + job.images.length) % job.images.length);
    }
  };

  const goToNextImage = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev + 1) % job.images.length);
    }
  };

  return (
    <div className="relative flex gap-5">

      {/* Timeline line */}
      <div className="flex flex-col items-center">
        {/* Timeline dot marker */}
        <div className={`relative z-10 flex h-9 w-9 flex-shrink-0 items-center justify-center
          rounded-full text-xs font-bold shadow-sm border-2
          ${job.current
            ? "border-gray-900 bg-gray-900 text-white"
            : "border-gray-200 bg-white text-gray-600"
          }`}
          style={!job.current ? {} : {}}
        >
          {job.logo}
          {job.current && (
            <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
          )}
        </div>
        {/* Vertical connector line */}
        {!isLast && (
          <div className="mt-1 w-px flex-1 bg-gray-200" style={{ minHeight: 32 }} />
        )}
      </div>

      {/* Content card */}
      <div className={`mb-8 flex-1 rounded-xl border bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.06)]  transition-all duration-200
        ${job.current ? "border-gray-300" : "border-gray-200"}
        ${expanded ? "" : "hover:border-gray-300 hover:shadow-md"}`}
      >
        {/* Card header */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-gray-900">{job.role}</h3>
              {job.current && (
                <span className="rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                  Current
                </span>
              )}
              <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs text-gray-500">
                {job.type}
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium text-gray-700">{job.company}</span>
              <span className="text-gray-300">·</span>
              <span className="text-gray-500">{job.location}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-xs text-gray-500">{job.period}</p>
            <p className="font-mono text-xs text-gray-400">{job.duration}</p>
          </div>
        </div>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-gray-500">{job.description}</p>

        {/* Technology stack pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {job.stack.map((s) => (
            <span
              key={s}
              className="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-xs text-gray-600"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Toggle achievements */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 flex items-center gap-1.5 text-xs font-medium text-gray-500
                     transition-colors hover:text-gray-900"
          aria-expanded={expanded}
        >
          <svg
            className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? "rotate-90" : ""}`}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          {expanded ? "Hide achievements" : `Show ${job.achievements.length} achievements`}
        </button>

        {/* Expandable achievements list */}
        {expanded && (
          <ul className="mt-3 flex flex-col gap-2 border-t border-gray-100 pt-3">
            {job.achievements.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-green-500" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {a}
              </li>
            ))}
          </ul>
        )}

        {/* Image gallery (below) */}
        {hasImages && (
          <div className="border-t border-gray-100 pt-4 mt-4">
            {/* Current image display */}
            <div className="relative rounded-lg overflow-hidden bg-gray-100 w-full" style={{ aspectRatio: "16/9" }}>
              <img
                src={currentImage}
                alt={`${job.company}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PHILOSOPHY CARD ──────────────────────────────────────────────────────────
function PhilosophyCard({ item }) {
  return (
    <div className="group flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.06)] transition-all duration-200 hover:border-gray-300">
      {/* Icon + Tag */}
      <div className="flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-600
                        transition-colors group-hover:border-gray-900 group-hover:bg-gray-900 group-hover:text-white">
          {item.icon}
        </div>
        <span className="font-mono text-xs text-gray-400">#{item.tag}</span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-gray-900">{item.title}</h3>

      {/* Body */}
      <p className="text-sm leading-relaxed text-gray-500">{item.body}</p>
    </div>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────
function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="mb-10 flex flex-col gap-1.5">
      <span className="font-mono text-xs uppercase tracking-widest text-gray-400">{tag}</span>
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h2>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
    </div>
  );
}

// ─── MAIN SECTION ─────────────────────────────────────────────────────────────
function Experience() {
  return (
    <section
      id="experience"
      className="bg-white px-6 py-16 md:px-12 lg:px-20"
      aria-label="Experience and Philosophy"
    >
      <div className="mx-auto max-w-5xl">

        {/* ════════════════════════════════════════
            SECTION 1 — PROFESSIONAL EXPERIENCE
        ════════════════════════════════════════ */}
        <SectionHeader
          tag="# experience"
          title="Professional career"
          subtitle="Companies and centers where I have created real impact with production code"
        />


        {/* Experience timeline */}
        <div>
          {EXPERIENCE.map((job, i) => (
            <ExperienceCard
              key={job.id}
              job={job}
              isLast={i === EXPERIENCE.length - 1}
            />
          ))}
        </div>

        {/* Separator between sections */}
        <div id="philosophy" className="my-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="font-mono text-xs text-gray-400">&lt;philosophy /&gt;</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* ════════════════════════════════════════
            SECTION 2 — PHILOSOPHY & VALUES
        ════════════════════════════════════════ */}
        <SectionHeader
          tag="#  Philosophy"
          title="How I think about development"
          subtitle="Programming is a means to achieve amazing things."
        />

        {/* Philosophy principles grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHILOSOPHY.map((item) => (
            <PhilosophyCard key={item.id} item={item} />
          ))}
        </div>

        {/* Closing quote section */}
        <div className="mt-12 rounded-xl border border-gray-200 bg-gray-50 px-6 py-5">
          <div className="flex gap-4">
            <div className="mt-1 flex-shrink-0 text-2xl font-serif text-gray-300 leading-none">❝</div>
            <div>
              <p className="text-sm leading-relaxed text-gray-600 italic">
                The goal isn't to impress other developers with sophisticated architectures.
                The goal is for the product to work, for users to love it, and for the team to be able to continue iterating rapidly in two years
              </p>
              <p className="mt-2 font-mono text-xs text-gray-400">— Natanael Pérez</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;