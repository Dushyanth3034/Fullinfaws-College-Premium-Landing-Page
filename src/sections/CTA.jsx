import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { collegeInfo } from '../data/collegeData';

const CTA = () => (
  <section className="section-shell relative overflow-hidden bg-transparent py-28">
    <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(15,23,42,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.015)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    <div className="absolute left-1/2 top-1/2 z-0 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#123d6b]/10 to-yellow-500/8 blur-3xl" />

    <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass-premium premium-card rounded-[2.5rem] px-6 py-14 shadow-[0_30px_80px_rgba(11,39,66,0.12)] sm:px-10"
      >
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5f697c] backdrop-blur-md">
          <Sparkles size={14} className="animate-pulse text-yellow-500" />
          Admissions Open 2024-25
        </div>

        <h2 className="mb-6 font-playfair text-4xl font-extrabold leading-tight tracking-tight text-[#162033] sm:text-5xl lg:text-6xl">
          Ready to Shape <br />
          <span className="gradient-text-gold">Your Future?</span>
        </h2>

        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-[#5f697c] sm:text-lg">
          Join thousands of successful alumni who shaped their careers at Fullinfaws College. Your journey to excellence begins here.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.a
            href={collegeInfo.admissionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#123d6b] px-10 py-5 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_16px_30px_rgba(18,61,107,0.2)] sm:w-auto"
          >
            Apply Now <ArrowRight size={16} />
          </motion.a>

          <motion.a
            href={collegeInfo.website}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-white/70 bg-white/78 px-10 py-5 text-sm font-bold uppercase tracking-[0.18em] text-[#162033] transition-colors duration-300 hover:bg-white sm:w-auto"
          >
            Download Brochure <Download size={15} />
          </motion.a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTA;
