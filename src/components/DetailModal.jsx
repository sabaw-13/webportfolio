import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

function DetailModal({ isOpen, onClose, label, title, meta, children }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#081221] p-6 shadow-[0_28px_90px_rgba(2,6,23,0.55)] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex rounded-full border border-white/10 bg-white/[0.04] p-2 text-slate-200 transition hover:border-white/16 hover:text-white"
            >
              <X size={18} />
            </button>

            {(label || title || meta) ? (
              <div className="mb-6 pr-12">
                {label ? (
                  <p className="text-xs uppercase tracking-[0.28em] text-emerald-200/80">{label}</p>
                ) : null}
                {title ? (
                  <h3 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
                    {title}
                  </h3>
                ) : null}
                {meta ? <div className="mt-4">{meta}</div> : null}
              </div>
            ) : null}

            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default DetailModal;
