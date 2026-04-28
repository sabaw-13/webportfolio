import { useState } from "react";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Laptop2, GraduationCap, Cpu, Workflow } from "lucide-react";

const experiences = [
  {
    title: "IT Student / Developer",
    description:
      "Developing a strong foundation in software engineering, systems analysis, and practical application development.",
    icon: GraduationCap,
  },
  {
    title: "Web System Development",
    description:
      "Building role-based systems and responsive interfaces for academic and business-focused workflows.",
    icon: Laptop2,
  },
  {
    title: "OJT / Internship Experience",
    description:
      "Applying classroom learning to real environments through collaborative development and support tasks.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Capstone and Academic System Development",
    description:
      "Designing and refining system concepts that solve school and organizational problems with structured workflows.",
    icon: Workflow,
  },
  {
    title: "Hardware and IoT Prototyping",
    description:
      "Creating ESP32 and Arduino prototypes that integrate sensors, automation, and cloud-connected monitoring.",
    icon: Cpu,
  },
];

function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExperience = experiences[activeIndex];
  const ActiveIcon = activeExperience.icon;

  return (
    <section id="experience" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Experience
          </p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
            A simpler view of the work, learning, and systems experience behind the portfolio.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
          <div className="space-y-3">
            {experiences.map((experience, index) => (
              <motion.button
                key={experience.title}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onClick={() => setActiveIndex(index)}
                className={`flex w-full items-center gap-4 rounded-[1.5rem] border px-5 py-4 text-left transition ${
                  activeIndex === index
                    ? "border-emerald-300/30 bg-emerald-300/10 shadow-[0_16px_35px_rgba(2,6,23,0.18)]"
                    : "border-white/8 bg-white/[0.03] hover:border-white/14 hover:bg-white/[0.04]"
                }`}
              >
                <span className="font-['Space_Grotesk'] text-lg font-bold text-slate-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-base font-semibold text-white">{experience.title}</span>
                  <span className="mt-1 block text-sm text-slate-500">Click to view focus</span>
                </span>
              </motion.button>
            ))}
          </div>

          <motion.article
            key={activeExperience.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-[2rem] border border-white/8 bg-white/[0.03] p-6 shadow-[0_18px_42px_rgba(2,6,23,0.18)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4 text-emerald-200">
                <ActiveIcon size={24} />
              </div>
              <span className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-400">
                Stage {String(activeIndex + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-6 font-['Space_Grotesk'] text-3xl font-bold text-white">
              {activeExperience.title}
            </h3>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base">
              {activeExperience.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/8 bg-slate-950/30 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-emerald-200/80">Focus</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Strengthening practical problem-solving through system design, implementation,
                  and iteration.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/8 bg-slate-950/30 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Progress</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Building confidence across software, databases, and hardware-supported workflows.
                </p>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default Experience;
