import { motion } from "framer-motion";
import { Globe, Cpu, GraduationCap, Lightbulb } from "lucide-react";

const highlights = [
  {
    title: "Web Systems",
    text: "Clean interfaces and practical workflows for users and organizations.",
    icon: Globe,
  },
  {
    title: "IoT Projects",
    text: "Sensor-based prototypes and connected devices built for real use cases.",
    icon: Cpu,
  },
  {
    title: "Academic Systems",
    text: "Student-focused platforms for monitoring, records, and communication.",
    icon: GraduationCap,
  },
  {
    title: "Practical Solutions",
    text: "Technology that solves everyday needs in school, business, and community settings.",
    icon: Lightbulb,
  },
];

function About() {
  return (
    <section id="about" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">About Me</p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
            A practical builder focused on systems that are clear, useful, and ready to grow.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            I am an IT student focused on building practical technology solutions through web
            development, Firebase systems, PHP and MySQL applications, and Arduino or ESP32-based
            projects. I enjoy combining software and hardware to create systems that support
            academic work, business processes, and community-driven initiatives.
          </p>
          <div className="mt-8 rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-6 shadow-[0_12px_30px_rgba(2,6,23,0.18)]">
            <p className="text-xs uppercase tracking-[0.26em] text-amber-100/80">Core Interest</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Turning student-led ideas into systems that feel polished enough to use beyond the
              classroom.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {highlights.map(({ title, text, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-6 shadow-[0_14px_36px_rgba(2,6,23,0.18)] transition"
            >
              <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-emerald-200">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
