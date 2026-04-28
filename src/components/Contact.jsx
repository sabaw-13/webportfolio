import { motion } from "framer-motion";
import { Mail, Github, Facebook, Linkedin } from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "castresjustine28@gmail.com",
    href: "mailto:castresjustine28@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "Not available for now",
    href: "",
    icon: Github,
  },
  {
    label: "Facebook",
    value: "facebook.com/abner.castres",
    href: "https://facebook.com/abner.castres",
    icon: Facebook,
  },
  {
    label: "LinkedIn",
    value: "Not available for now",
    href: "",
    icon: Linkedin,
  },
];

function Contact() {
  return (
    <section id="contact" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] border border-white/8 bg-white/[0.03] p-7 shadow-[0_18px_42px_rgba(2,6,23,0.18)]"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Contact</p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white">
            Let&apos;s talk about systems, ideas, and collaboration.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-400">
            If you want to discuss a project, internship opportunity, or collaboration idea, feel
            free to reach out through the details below or the contact form.
          </p>

          <div className="mt-8 space-y-4">
            {contactLinks.map(({ label, value, href, icon: Icon }) => {
              const isAvailable = Boolean(href);

              if (!isAvailable) {
                return (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-2xl border border-white/8 bg-slate-950/30 px-4 py-4 opacity-75"
                  >
                    <span className="inline-flex rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-slate-400">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-sm text-slate-400">{label}</span>
                      <span className="block text-sm font-medium text-slate-300">{value}</span>
                    </span>
                  </div>
                );
              }

              return (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noreferrer"}
                  className="flex items-center gap-4 rounded-2xl border border-white/8 bg-slate-950/30 px-4 py-4 transition hover:border-emerald-300/20 hover:bg-white/[0.05]"
                >
                  <span className="inline-flex rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-emerald-200">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-400">{label}</span>
                    <span className="block text-sm font-medium text-slate-100">{value}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="rounded-[2rem] border border-white/8 bg-white/[0.03] p-7 shadow-[0_18px_42px_rgba(2,6,23,0.18)]"
        >
          <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                id="message"
                rows="6"
                placeholder="Tell me about your project or message..."
                className="w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-emerald-300 px-6 py-3 font-semibold text-slate-950 transition hover:translate-y-[-2px] hover:bg-emerald-200"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
