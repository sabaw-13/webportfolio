import { Github, Facebook, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { label: "Email", href: "mailto:castresjustine28@gmail.com", icon: Mail, available: true },
  { label: "GitHub", href: "", icon: Github, available: false },
  { label: "Facebook", href: "https://facebook.com/abner.castres", icon: Facebook, available: true },
  { label: "LinkedIn", href: "", icon: Linkedin, available: false },
];

function Footer() {
  return (
    <footer className="border-t border-white/8 px-6 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-['Space_Grotesk'] text-lg font-semibold text-white">
            Justine Abner Castres
          </p>
          <p className="mt-1 text-sm text-slate-400">Built with React, Vite, and Tailwind CSS.</p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map(({ label, href, icon: Icon, available }) =>
            available ? (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noreferrer"}
                aria-label={label}
                className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-3 text-slate-300 transition hover:border-emerald-300/20 hover:bg-emerald-300/8 hover:text-white"
              >
                <Icon size={18} />
              </a>
            ) : (
              <span
                key={label}
                aria-label={`${label} not available`}
                title={`${label} not available for now`}
                className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-3 text-slate-500 opacity-70"
              >
                <Icon size={18} />
              </span>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
