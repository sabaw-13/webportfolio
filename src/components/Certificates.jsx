import { useState } from "react";
import { motion } from "framer-motion";
import { Award, CalendarDays, Building2, ImageIcon } from "lucide-react";
import { certificates } from "../data/certificates";
import DetailModal from "./DetailModal";

function CertificatePreview({ title, image }) {
  const [hasError, setHasError] = useState(false);

  if (!image || hasError) {
    return (
      <div className="rounded-[1.5rem] border border-white/8 bg-slate-950/35 p-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-100">
          <ImageIcon size={14} />
          Add Certificate Image
        </div>
        <div className="mt-5 rounded-[1.2rem] border border-dashed border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Image Path</p>
          <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-bold text-white">{title}</h3>
          <p className="mt-3 break-all text-sm leading-7 text-slate-400">{image}</p>
          <p className="mt-2 text-sm text-slate-500">
            Put the PNG in the `public/certificates` folder using this exact filename.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-white/8 bg-slate-950/35 p-3">
      <div className="overflow-hidden rounded-[1.2rem] border border-white/8 bg-slate-900/70">
        <img
          src={image}
          alt={`${title} certificate`}
          className="aspect-[4/3] w-full object-contain bg-slate-950/40"
          onError={() => setHasError(true)}
        />
      </div>
    </div>
  );
}

function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="certificates" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Certificates
          </p>
          <h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
            Certifications, trainings, and learning milestones that support my technical growth.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.button
              key={`${certificate.title}-${index}`}
              type="button"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedCertificate(certificate)}
              className="rounded-[1.9rem] border border-white/8 bg-white/[0.03] p-6 text-left shadow-[0_18px_42px_rgba(2,6,23,0.18)] transition hover:border-white/14 hover:bg-white/[0.04]"
            >
              <CertificatePreview title={certificate.title} image={certificate.image} />

              <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-emerald-200">
                <Award size={20} />
              </div>

              <h3 className="mt-5 font-['Space_Grotesk'] text-2xl font-bold text-white">
                {certificate.title}
              </h3>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <Building2 size={16} className="text-emerald-200" />
                  <span>{certificate.issuer}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <CalendarDays size={16} className="text-amber-100" />
                  <span>{certificate.year}</span>
                </div>
              </div>

              <div className="mt-5 inline-flex rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
                {certificate.type}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <DetailModal
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        label="Certificate Details"
        title={selectedCertificate?.title}
        meta={
          selectedCertificate ? (
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-slate-200">
                <Building2 size={14} className="text-emerald-200" />
                {selectedCertificate.issuer}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-slate-200">
                <CalendarDays size={14} className="text-amber-100" />
                {selectedCertificate.year}
              </span>
              <span className="inline-flex rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-sm text-slate-200">
                {selectedCertificate.type}
              </span>
            </div>
          ) : null
        }
      >
        {selectedCertificate ? (
          <div className="grid gap-6 lg:grid-cols-[0.58fr_0.42fr]">
            <CertificatePreview
              title={selectedCertificate.title}
              image={selectedCertificate.image}
            />
            <div className="rounded-[1.7rem] border border-white/8 bg-white/[0.03] p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Certificate Info</p>
              <div className="mt-4 space-y-4 text-sm text-slate-300">
                <p>
                  <span className="text-slate-500">Title:</span> {selectedCertificate.title}
                </p>
                <p>
                  <span className="text-slate-500">Issuer:</span> {selectedCertificate.issuer}
                </p>
                <p>
                  <span className="text-slate-500">Date:</span> {selectedCertificate.year}
                </p>
                <p>
                  <span className="text-slate-500">Type:</span> {selectedCertificate.type}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </DetailModal>
    </section>
  );
}

export default Certificates;
