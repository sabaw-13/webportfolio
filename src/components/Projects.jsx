import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ImageIcon, Monitor, Smartphone, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/projects";
import DetailModal from "./DetailModal";

const statusStyles = {
  Deployed: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
  "Prototype Mobile": "border-amber-200/20 bg-amber-200/10 text-amber-100",
  "Prototype Web": "border-sky-200/20 bg-sky-200/10 text-sky-100",
  Undeployed: "border-rose-200/20 bg-rose-200/10 text-rose-100",
};

function FeaturedPreview({ project }) {
  const [hasError, setHasError] = useState(false);
  const isMobileProject = project.status === "Prototype Mobile";

  if (!project.image || hasError) {
    return (
      <div className="rounded-[1.8rem] border border-white/8 bg-slate-950/35 p-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-100">
          <ImageIcon size={14} />
          Add Screenshot
        </div>
        <div className="mt-5 rounded-[1.35rem] border border-dashed border-white/10 bg-white/[0.03] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Screenshot Path</p>
          <p className="mt-3 break-all text-sm leading-7 text-slate-400">{project.image}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[1.8rem] border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(110,231,183,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.05),transparent_24%),rgba(2,6,23,0.36)] p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200">
          {isMobileProject ? <Smartphone size={14} /> : <Monitor size={14} />}
          {isMobileProject ? "Mobile Preview" : "Project Preview"}
        </span>
        <span
          className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${
            statusStyles[project.status] ?? "border-white/10 bg-white/[0.04] text-slate-200"
          }`}
        >
          {project.status}
        </span>
      </div>

      <div
        className={`overflow-hidden rounded-[1.4rem] border border-white/8 bg-slate-950/50 ${
          isMobileProject ? "mx-auto max-w-[18rem]" : ""
        }`}
      >
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className={`w-full transition duration-500 ${
            isMobileProject ? "aspect-[9/19.5] object-contain p-3" : "aspect-[16/10] object-contain"
          }`}
          onError={() => setHasError(true)}
        />
      </div>
    </div>
  );
}

function Projects() {
  const itemsPerPage = 4;
  const statuses = ["All", ...new Set(projects.map((project) => project.status))];
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [activeProjectTitle, setActiveProjectTitle] = useState(projects[0]?.title ?? "");
  const [currentPage, setCurrentPage] = useState(1);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const visibleProjects =
    selectedStatus === "All"
      ? projects
      : projects.filter((project) => project.status === selectedStatus);

  const totalPages = Math.max(1, Math.ceil(visibleProjects.length / itemsPerPage));
  const currentProjects = visibleProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (!currentProjects.some((project) => project.title === activeProjectTitle)) {
      setActiveProjectTitle(currentProjects[0]?.title ?? "");
    }
  }, [activeProjectTitle, currentProjects]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedStatus]);

  const activeProject =
    currentProjects.find((project) => project.title === activeProjectTitle) ?? currentProjects[0];

  return (
    <section id="projects" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
              Projects
            </p>
            <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
              Simple project browsing with one featured view at a time.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedStatus === status
                    ? "bg-emerald-300 text-slate-950"
                    : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/16 hover:text-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
          <div className="rounded-[2rem] border border-white/8 bg-white/[0.03] p-4 shadow-[0_18px_42px_rgba(2,6,23,0.18)]">
            <div className="space-y-3">
              {currentProjects.map((project, index) => {
                const isActive = project.title === activeProject?.title;
                const absoluteIndex = (currentPage - 1) * itemsPerPage + index;

                return (
                  <motion.button
                    key={project.title}
                    type="button"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.04 }}
                    onClick={() => setActiveProjectTitle(project.title)}
                    className={`w-full rounded-[1.5rem] border p-5 text-left transition ${
                      isActive
                        ? "border-emerald-300/30 bg-emerald-300/10 shadow-[0_16px_35px_rgba(2,6,23,0.18)]"
                        : "border-white/8 bg-white/[0.03] hover:border-white/14 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                          Project {String(absoluteIndex + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-2 font-['Space_Grotesk'] text-xl font-bold text-white">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className={isActive ? "text-emerald-200" : "text-slate-500"}
                      />
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${
                          statusStyles[project.status] ??
                          "border-white/10 bg-white/[0.04] text-slate-200"
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="text-xs text-slate-500">
                        {project.tech.length} technologies
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {totalPages > 1 ? (
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/8 px-2 pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                  disabled={currentPage === 1}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200 transition hover:border-white/16 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, index) => {
                    const page = index + 1;

                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`h-10 w-10 rounded-full text-sm font-medium transition ${
                          currentPage === page
                            ? "bg-emerald-300 text-slate-950"
                            : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/16 hover:text-white"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200 transition hover:border-white/16 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            ) : null}
          </div>

          {activeProject ? (
            <motion.article
              key={activeProject.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-[2rem] border border-white/8 bg-white/[0.03] p-6 shadow-[0_18px_42px_rgba(2,6,23,0.18)]"
            >
              <button
                type="button"
                data-clickable="true"
                onClick={() => setIsProjectModalOpen(true)}
                className="block w-full rounded-[1.8rem] text-left transition hover:scale-[1.01]"
              >
                <FeaturedPreview project={activeProject} />
              </button>

              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Selected Project</p>
                  <h3 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold text-white">
                    {activeProject.title}
                  </h3>
                </div>
                <span className="text-sm text-slate-500">
                  {visibleProjects.findIndex((project) => project.title === activeProject.title) + 1}/
                  {visibleProjects.length}
                </span>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsProjectModalOpen(true)}
                className="mt-6 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/16 hover:text-white"
              >
                Open full project details
              </button>
            </motion.article>
          ) : null}
        </div>
      </div>

      <DetailModal
        isOpen={Boolean(activeProject) && isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        label="Project Details"
        title={activeProject?.title}
        meta={
          activeProject ? (
            <div className="flex flex-wrap gap-3">
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-sm ${
                  statusStyles[activeProject.status] ??
                  "border-white/10 bg-white/[0.04] text-slate-200"
                }`}
              >
                {activeProject.status}
              </span>
              <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-slate-200">
                {activeProject.tech.length} technologies
              </span>
            </div>
          ) : null
        }
      >
        {activeProject ? (
          <div className="grid gap-6 lg:grid-cols-[0.58fr_0.42fr]">
            <FeaturedPreview project={activeProject} />
            <div className="rounded-[1.7rem] border border-white/8 bg-white/[0.03] p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Overview</p>
              <p className="mt-4 text-sm leading-8 text-slate-300">{activeProject.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </DetailModal>
    </section>
  );
}

export default Projects;
