import { ArrowRight, Mail } from "lucide-react";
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
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-slate-200 shadow-[0_8px_20px_rgba(2,6,23,0.16)]">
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
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#059669_0%,#10b981_55%,#d97706_100%)] px-6 py-3 font-semibold text-white shadow-[0_12px_30px_rgba(5,150,105,0.22)] transition hover:-translate-y-0.5 hover:brightness-105"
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
          <div className="absolute inset-0 rounded-[2.4rem] bg-emerald-300/8 blur-3xl" />
          <div className="absolute inset-x-10 top-6 h-24 rounded-full bg-emerald-300/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem]">
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_0_80px_rgba(7,17,31,0.18)]" />
            <img
              src="/profile-cartoon.png"
              alt="Cartoon profile of Justine Abner Castres"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
