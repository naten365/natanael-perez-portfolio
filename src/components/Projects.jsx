import { useState } from "react";
import { useInView } from "../hooks/useInView";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PROJECTS = [
  // {
  //   id: 1,
  //   name: "codeflow",
  //   visibility: "public",
  //   description: "Plataforma full-stack para gestión de proyectos con tableros Kanban en tiempo real y colaboración de equipos.",
  //   tags: ["React", "Node.js", "PostgreSQL"],
  //   lang: "TypeScript",
  //   langColor: "#3178c6",
  //   stars: 131,
  //   forks: 24,
  //   updated: "hace 2 días",
  //   demo: "https://demo.dev",
  //   repo: "https://github.com",
  //   details: {
  //     longDescription: "CodeFlow es una plataforma completa de gestión de proyectos inspirada en Jira y Linear. Soporta tableros Kanban en tiempo real usando WebSockets, roles de usuario, notificaciones push y una API REST documentada con Swagger.",
  //     highlights: ["WebSockets para colaboración en tiempo real", "Autenticación JWT + OAuth2", "API REST con 40+ endpoints documentados", "Deploy automatizado con GitHub Actions"],
  //     role: "Arquitecto y desarrollador principal",
  //     year: "2023",
  //     images: [
  //       "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  //       "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
  //       "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  //     ],
  //   },
  // },
];


// Colors for the languages (could be extended with more languages and colors)
const LANG_COLORS = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
};

// ─── ICONS ────────────────────────────────────────────────────────────────────
const IconRepo = () => (
  <svg className="h-3.5 w-3.5 flex-shrink-0 text-gray-400" viewBox="0 0 16 16" fill="currentColor">
    <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z" />
  </svg>
);
const IconLock = () => (
  <svg className="h-3.5 w-3.5 flex-shrink-0 text-gray-400" viewBox="0 0 16 16" fill="currentColor">
    <path d="M4 4a4 4 0 018 0v2h.25c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0112.25 15h-8.5A1.75 1.75 0 012 13.25v-5.5C2 6.784 2.784 6 3.75 6H4V4zm4-2.5A2.5 2.5 0 005.5 4v2h5V4A2.5 2.5 0 008 1.5zm-3 8a3 3 0 106 0 3 3 0 00-6 0z" />
  </svg>
);
const IconStar = () => (
  <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
  </svg>
);
const IconFork = () => (
  <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor">
    <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75v-.878a2.25 2.25 0 111.5 0v.878a2.25 2.25 0 01-2.25 2.25h-1.5v2.128a2.251 2.251 0 11-1.5 0V8.5h-1.5A2.25 2.25 0 013 6.25v-.878a2.25 2.25 0 111.5 0zM5 3.25a.75.75 0 10-1.5 0 .75.75 0 001.5 0zm6.75.75a.75.75 0 100-1.5.75.75 0 000 1.5zm-3 8.75a.75.75 0 10-1.5 0 .75.75 0 001.5 0z" />
  </svg>
);
const IconExternal = () => (
  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);
const IconClose = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const IconCheck = () => (
  <svg className="h-3.5 w-3.5 flex-shrink-0 text-green-500 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

// ─── DETAILS MODAL ────────────────────────────────────────────────────────
function ProjectModal({ project, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  if (!project) return null;

  const hasImages = project.details.images && project.details.images.length > 0;
  const currentImage = hasImages ? project.details.images[currentImageIndex] : null;
  
  const goToPrevImage = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev - 1 + project.details.images.length) % project.details.images.length);
    }
  };
  
  const goToNextImage = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev + 1) % project.details.images.length);
    }
  };

  return (
    // Overlay
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
    >
      {/* Panel */}
      <div
        className="relative w-full max-w-2xl rounded-xl border border-gray-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-start justify-between border-b border-gray-100 px-6 py-4">
          <div className="flex items-center gap-2">
            {project.visibility === "public" ? <IconRepo /> : <IconLock />}
            <span className="font-mono text-sm text-gray-500">natanael/</span>
            <span className="font-mono text-sm font-semibold text-gray-900">{project.name}</span>
            <span className={`rounded-full border px-2 py-0.5 text-xs ${
              project.visibility === "public"
                ? "border-gray-200 text-gray-500"
                : "border-orange-200 bg-orange-50 text-orange-600"
            }`}>
              {project.visibility}
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close"
          >
            <IconClose />
          </button>
        </div>

        {/* Body — Column layout */}
        <div className="px-6 py-5 flex flex-col gap-5 max-h-96 overflow-y-auto">
          
          {/* Details content (above) */}
          <div className="flex flex-col gap-5">
            {/* Long description */}
            <p className="text-sm leading-relaxed text-gray-600">
              {project.details.longDescription}
            </p>

            {/* Key highlights */}
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-gray-400">
                Key features
              </p>
              <ul className="flex flex-col gap-2">
                {project.details.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-gray-700">
                    <IconCheck />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Rol",  value: project.details.role },
                { label: "Año",  value: project.details.year },
                { label: "Lang", value: project.lang          },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
                  <p className="text-xs text-gray-400">{label}</p>
                  <p className="text-sm font-medium text-gray-800">{value}</p>
                </div>
              ))}
            </div>

            {/* Technology tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-xs text-gray-600"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Image gallery (below) */}
          {hasImages && (
            <div className="border-t border-gray-100 pt-5">
              {/* Current image */}
              <div className="relative mb-3 rounded-lg overflow-hidden bg-gray-100 w-full" style={{ aspectRatio: "16/9" }}>
                <img src={currentImage}  alt={`${project.name} screenshot ${currentImageIndex + 1}`} className="w-full h-full object-cover"/>
              </div>
              
              {/* Navigation buttons */}
              {project.details.images.length > 1 && (
                <div className="flex items-center justify-between gap-3 pt-3">
                  <button
                    onClick={goToPrevImage}
                    className="flex-1 flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-700 font-medium transition-all hover:bg-gray-50 hover:border-gray-400 active:scale-95"
                    aria-label="Previous image"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200">
                    <span className="text-xs font-semibold text-gray-700">
                      {currentImageIndex + 1} <span className="text-gray-400 font-normal">/ {project.details.images.length}</span>
                    </span>
                  </div>
                  <button
                    onClick={goToNextImage}
                    className="flex-1 flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-700 font-medium  transition-all hover:bg-gray-50 hover:border-gray-400 active:scale-95"
                    aria-label="Next image"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer — Call to action buttons */}
        <div className="flex items-center justify-end gap-2 border-t border-gray-100 px-6 py-4">
          {/* Link to view the project demo */}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-gray-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-gray-700"
            >
              <IconExternal />
              View demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PROJECT CARD ─────────────────────────────────────────────────────────────
function ProjectCard({ project, onDetails }) {
  const [starred, setStarred] = useState(false);

  return (
    <article className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5  shadow-[0_2px_6px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.06)] transition-all duration-200 hover:border-gray-300">
      {/* Card header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {project.visibility === "public" ? <IconRepo /> : <IconLock />}
          <div className="min-w-0">
            <span className="block font-mono text-xs text-gray-400 truncate">natanael /</span>
            <span className="block font-semibold text-gray-900 text-sm leading-tight truncate">
              {project.name}
            </span>
          </div>
        </div>
        <span className={`flex-shrink-0 rounded-full border px-2 py-0.5 text-xs ${
          project.visibility === "public"
            ? "border-gray-200 text-gray-500"
            : "border-orange-200 bg-orange-50 text-orange-600"
        }`}>
          {project.visibility}
        </span>
      </div>

      {/* Description */}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-500 line-clamp-2">
        {project.description}
      </p>

      {/* Technology tags */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-xs text-gray-600"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Visual separator */}
      <div className="my-4 h-px bg-gray-100" />

      {/* Footer: Statistics and call-to-action */}
      <div className="flex items-center justify-between gap-2">
        {/* Left statistics */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          {/* Language */}
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full border border-white shadow-sm"
              style={{ backgroundColor: project.langColor }}
            />
            {project.lang}
          </span>

          {/* Stars */}
          {/* <button
            onClick={() => setStarred(!starred)}
            className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 transition-all
              hover:bg-yellow-50 ${starred ? "text-yellow-500" : "text-gray-500 hover:text-yellow-500"}`}
            aria-label="Star"
          >
            <IconStar />
            <span className="font-medium">{project.stars + (starred ? 1 : 0)}</span>
          </button> */}

          {/* Forks */}
          {/* <span className="flex items-center gap-1 text-gray-400">
            <IconFork />
            {project.forks}
          </span> */}
        </div>

        {/* Details button */}
        <button
          onClick={() => onDetails(project)}
          className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-900 hover:text-white active:scale-95 cursor-pointer"
        >
          Details
          <svg className="h-3 w-3 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Last update timestamp */}
      <p className="mt-2.5 text-right text-xs text-gray-400">
        Updated {project.updated}
      </p>
    </article>
  );
}

// ─── FILTER BAR ───────────────────────────────────────────────────────────────
const FILTERS = ["All", "TypeScript", "JavaScript", "Python"];

function FilterBar({ active, onChange, total }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => onChange(f)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-all ${
              active === f
                ? "bg-gray-900 text-white shadow-sm"
                : "border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-500">
        {total} Projects
      </span>
    </div>
  );
}

// ─── SECTION PRINCIPAL ────────────────────────────────────────────────────────
function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [contentRef, visible] = useInView();

  const filtered = activeFilter === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.lang === activeFilter);

  return (
    <>
      <section
        id="projects"
        className="bg-gray-50/60 px-6 py-16 md:px-12 lg:px-20"
        aria-label="Featured projects"
      >
        <div ref={contentRef} className={`mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>

          {/* Section header */}
          <div className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-xs text-gray-400 uppercase tracking-widest">
              # projects
            </span>
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  Featured projects
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Projects sorted by recent activity
                </p>
              </div>
              <a
                href="https://github.com/naten365"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 transition-colors"
              >
                View all on GitHub
                <IconExternal />
              </a>
            </div>
          </div>

          {/* Filtering options */}
          <div className="mb-6">
            <FilterBar
              active={activeFilter}
              onChange={setActiveFilter}
              total={filtered.length}
            />
          </div>

          {/* Project cards grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDetails={setSelectedProject}
              />
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-20 text-center">
              <p className="text-sm font-medium text-gray-500">
                No projects found with this filter
              </p>
              <button
                onClick={() => setActiveFilter("All")}
                className="text-xs text-gray-400 underline underline-offset-2 hover:text-gray-700"
              >
                View all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Project detail modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}

export default Projects;