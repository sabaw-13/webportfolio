import { motion } from "framer-motion";
import { Braces, Database, Cpu, Wrench } from "lucide-react";
import { skillGroups } from "../data/skills";

const icons = {
  Frontend: Braces,
  "Backend / Database": Database,
  "Hardware / IoT": Cpu,
  Tools: Wrench,
};

function Skills() {
  return (
    <section id="skills" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Skills</p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
            Tools and technologies I use across frontend, systems, and hardware projects.
          </h2>
        </motion.div>

        <div className="mt-12 space-y-5">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.title];

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[1.8rem] border border-white/8 bg-white/[0.03] p-6 shadow-[0_14px_38px_rgba(2,6,23,0.18)]"
              >
                <div className="grid gap-6 lg:grid-cols-[0.32fr_0.68fr] lg:items-start">
                  <div className="flex items-center gap-4">
                    <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-emerald-200">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                      <p className="text-sm text-slate-400">{group.skills.length} core tools</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.01 }}
                      className="rounded-full border border-white/10 bg-slate-950/45 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-300/25 hover:bg-emerald-300/8 hover:text-white"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
