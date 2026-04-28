import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="home" className="px-6 pb-20 pt-8 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-slate-200 shadow-[0_8px_20px_rgba(2,6,23,0.16)]">
            <Sparkles size={16} />
            Portfolio of Justine Abner Castres
          </div>

          <h1 className="mt-6 max-w-4xl font-['Space_Grotesk'] text-4xl font-bold leading-[1.02] text-white sm:text-5xl lg:text-[4.35rem]">
            Minimal, practical, and <span className="text-emerald-300">built for real use.</span>
          </h1>

          <p className="mt-6 text-lg font-medium text-slate-300 sm:text-xl">
            IT Student | Web Developer | Hardware Project Developer
          </p>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            I build web-based systems, hardware-integrated projects, and practical digital
            solutions for academic, business, and community use.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-200"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-slate-100 transition hover:border-amber-200/25 hover:bg-amber-200/8"
            >
              Contact Me
              <Mail size={18} />
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              { value: "11", label: "Featured projects" },
              { value: "Web + IoT", label: "Core direction" },
              { value: "Student-led", label: "Build mindset" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 + index * 0.08 }}
                className="rounded-[1.6rem] border border-white/8 bg-white/[0.03] p-5 shadow-[0_10px_30px_rgba(2,6,23,0.18)]"
              >
                <p className="font-['Space_Grotesk'] text-2xl font-bold text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-400">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[2.4rem] bg-emerald-300/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-5 shadow-[0_28px_80px_rgba(2,6,23,0.45)] backdrop-blur-xl sm:p-6">
            <div className="grid gap-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Featured Profile</p>
                  <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold text-white">
                    Quietly Technical
                  </h2>
                </div>
                <span className="rounded-full border border-amber-200/15 bg-amber-200/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-amber-100/90">
                  Portfolio 2026
                </span>
              </div>

              <div className="overflow-hidden rounded-[1.9rem] border border-white/8 bg-[linear-gradient(180deg,rgba(7,17,31,0.45),rgba(7,17,31,0.82))]">
                <img
                  src="/profile-cartoon.png"
                  alt="Cartoon profile of Justine Abner Castres"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-emerald-200/80">Approach</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    I focus on useful systems, thoughtful interfaces, and practical technology that
                    can move from concept to real-world use.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Specialty</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Web development, information systems, and hardware-supported projects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
