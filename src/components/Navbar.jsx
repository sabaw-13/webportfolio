import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = ["Home", "About", "Skills", "Projects", "Certificates", "Experience"];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-[1.4rem] border px-5 py-3 transition-all duration-300 ${
          isScrolled
            ? "border-white/10 bg-slate-950/82 shadow-[0_18px_45px_rgba(2,6,23,0.45)] backdrop-blur-xl"
            : "border-white/8 bg-slate-950/55 shadow-[0_12px_30px_rgba(2,6,23,0.2)] backdrop-blur-md"
        }`}
      >
        <a href="#home" className="font-['Space_Grotesk'] text-lg font-bold tracking-wide text-white">
          Justine<span className="text-emerald-300">.</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-white transition hover:border-emerald-300/30 hover:bg-emerald-300/12 md:inline-flex"
        >
          Let&apos;s Connect
        </a>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="inline-flex rounded-full border border-white/10 p-2 text-slate-200 transition hover:border-emerald-300/30 hover:text-white md:hidden"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 max-w-7xl rounded-[1.6rem] border border-white/10 bg-slate-950/95 p-5 shadow-[0_18px_45px_rgba(2,6,23,0.55)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="rounded-2xl px-3 py-2 text-slate-300 transition hover:bg-white/5 hover:text-white"
                  onClick={closeMenu}
                >
                  {link}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 rounded-2xl border border-white/10 bg-white/6 px-3 py-2 text-center font-medium text-white"
                onClick={closeMenu}
              >
                Let&apos;s Connect
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
