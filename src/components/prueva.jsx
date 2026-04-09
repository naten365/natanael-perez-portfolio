
import { useState, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
// Externalizada: fácil de mantener, escalar y pasar como props en el futuro

const PROFILE = {
  name: "Pablo Hernández",
  role: "Full Stack Developer",
  location: "Madrid, España",
  available: true,
  bio: "Desarrollador web con +5 años construyendo productos que escalan. Me especializo en arquitecturas modernas, experiencias de usuario cuidadas y código que otros devs disfrutan leer.",
  github: "github.com/pablo",
  email: "pablo@dev.io",
  stats: [
    { label: "Proyectos",      value: "24+"  },
    { label: "Contribuciones", value: "1.2k" },
    { label: "Años exp.",      value: "5+"   },
    { label: "Clientes",       value: "18"   },
  ],
};

const TECH_STACK = [
  // [ nombre, color de punto, bg badge, text badge ]
  { name: "React",      dot: "#61dafb", bg: "#e0f7fd", text: "#0e7490" },
  { name: "TypeScript", dot: "#3178c6", bg: "#dbeafe", text: "#1d4ed8" },
  { name: "Node.js",    dot: "#68a063", bg: "#dcfce7", text: "#15803d" },
  { name: "Next.js",    dot: "#000000", bg: "#f3f4f6", text: "#111827" },
  { name: "PostgreSQL", dot: "#336791", bg: "#ede9fe", text: "#6d28d9" },
  { name: "AWS",        dot: "#ff9900", bg: "#fff7ed", text: "#c2410c" },
  { name: "Docker",     dot: "#2496ed", bg: "#dbeafe", text: "#1e40af" },
  { name: "Python",     dot: "#3572a5", bg: "#e0f2fe", text: "#0369a1" },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

// ─── BADGE de tecnología ──────────────────────────────────────────────────────
function TechBadge({ name, dot, bg, text }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-transform hover:scale-105"
      style={{ backgroundColor: bg, color: text }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: dot }}
      />
      {name}
    </span>
  );
}

// ─── STAT card ───────────────────────────────────────────────────────────────
function StatCard({ value, label }) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-xl border border-gray-200 bg-white px-5 py-3 shadow-sm">
      <span className="text-xl font-bold tracking-tight text-gray-900">{value}</span>
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  const [visible, setVisible] = useState(false);

  // Entrada con fade-in al montar
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-white px-6 pb-20 pt-16 md:px-12 lg:px-20"
      aria-label="Hero — Presentación"
    >
      {/* ── Fondo decorativo sutil (grid dots GitHub-style) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* ── Gradiente de fade en la parte inferior ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"
      />

      {/* ── Contenido principal ── */}
      <div
        className={`relative mx-auto max-w-5xl transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Layout: foto izquierda / texto derecha en desktop */}
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-14">

          {/* ── COLUMNA IZQUIERDA: Avatar + redes ── */}
          <div className="flex flex-col items-center gap-4 md:items-start">

            {/* Avatar */}
            <div className="relative">
              {/* Anillo exterior decorativo */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-gray-200 via-gray-100 to-gray-300" />
              <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white shadow-md">
                {/*
                  ✅ Reemplaza este div con tu <img> real:
                  <img src="/avatar.jpg" alt="Pablo Hernández" className="h-full w-full object-cover" />
                */}
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 text-3xl font-bold text-white">
                  PH
                </div>
              </div>

              {/* Badge de disponibilidad */}
              {PROFILE.available && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 shadow-sm whitespace-nowrap">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
                  </span>
                  Disponible
                </span>
              )}
            </div>

            {/* Redes sociales */}
            <div className="flex gap-2">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white p-2 text-gray-500 shadow-sm transition-all hover:border-gray-300 hover:text-gray-900 hover:shadow"
                >
                  {icon}
                </a>
              ))}
            </div>

            {/* Ubicación */}
            <p className="flex items-center gap-1.5 text-xs text-gray-400">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {PROFILE.location}
            </p>
          </div>

          {/* ── COLUMNA DERECHA: Contenido ── */}
          <div className="flex flex-1 flex-col gap-5 text-center md:text-left">

            {/* Etiqueta decorativa tipo GitHub */}
            <span className="inline-flex w-fit items-center gap-1.5 self-center rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs text-gray-500 md:self-start">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              pablo-hernandez / portfolio
            </span>

            {/* Nombre + Rol */}
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
                {PROFILE.name}
              </h1>
              <p className="mt-1.5 font-mono text-base text-gray-500">
                <span className="text-green-600">const</span>{" "}
                <span className="text-blue-600">role</span>{" "}
                <span className="text-gray-400">=</span>{" "}
                <span className="text-orange-500">"{PROFILE.role}"</span>
              </p>
            </div>

            {/* Bio */}
            <p className="max-w-xl text-base leading-relaxed text-gray-600">
              {PROFILE.bio}
            </p>

            {/* Stack de tecnologías */}
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-gray-400">
                Tech Stack
              </p>
              <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                {TECH_STACK.map((tech) => (
                  <TechBadge key={tech.name} {...tech} />
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-gray-700 hover:shadow-md active:scale-95"
              >
                Ver proyectos
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-md active:scale-95"
              >
                <svg className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contactar
              </a>

              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-md active:scale-95"
              >
                <svg className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Descargar CV
              </a>
            </div>
          </div>
        </div>

        {/* ── STATS STRIP ── */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PROFILE.stats.map(({ value, label }) => (
            <StatCard key={label} value={value} label={label} />
          ))}
        </div>

        {/* ── DIVIDER decorativo tipo GitHub README ── */}
        <div className="mt-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="font-mono text-xs text-gray-400">
            &lt;scroll to explore /&gt;
          </span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>
      </div>
    </section>
  );
}

export default Hero;