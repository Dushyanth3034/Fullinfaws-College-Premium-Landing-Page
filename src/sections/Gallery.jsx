import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { galleryImages } from '../data/collegeData';
import { X, ZoomIn, Images } from 'lucide-react';

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const { ref, controls } = useScrollAnimation();

  const categories = ['All', ...new Set(galleryImages.map(img => img.category))];
  const filtered = activeFilter === 'All' ? galleryImages : galleryImages.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="section-shell relative overflow-hidden bg-transparent py-24">
      {/* Background radial glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-yellow-500/[0.02] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="glass-premium mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">
            <Images size={14} className="text-rose-500" />
            Campus Gallery
          </motion.span>
          <h2 variants={fadeInUp} className="mb-4 font-playfair text-4xl font-extrabold tracking-tight text-[#162033] sm:text-5xl">
            Life at <span className="gradient-text-gold">Fullinfaws</span>
          </h2>
          <p variants={fadeInUp} className="mx-auto max-w-xl text-base text-[#5f697c]">
            Explore our laboratory facilities, extra-curricular student events, and campus life.
          </p>
        </motion.div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-[#123d6b] text-white border-[#123d6b] shadow-lg shadow-blue-900/15'
                  : 'glass text-[#5f697c] border-white/60 hover:text-[#162033]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pinterest style Masonry Columns */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5"
          >
            {filtered.map((img, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="glass-premium premium-card break-inside-avoid group relative cursor-pointer overflow-hidden rounded-[2rem] p-1.5 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(11,39,66,0.12)]"
                onClick={() => setLightbox(img)}
                whileHover={{ scale: 1.01, y: -2 }}
              >
                {/* Image */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full rounded-[1.4rem] object-cover transition-all duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  style={{ aspectRatio: i % 3 === 0 ? '4/5' : i % 3 === 1 ? '1/1' : '4/3' }}
                />
                
                {/* Zoom Overlay on Hover (Light Glass Overlay) */}
                <div className="absolute inset-0 flex items-center justify-center rounded-[1.4rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(18,61,107,0.18))] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-[#123d6b] text-white shadow-md transition-transform duration-300 group-hover:scale-100">
                    <ZoomIn size={20} />
                  </div>
                </div>

                {/* Footer Tag Overlay */}
                <div className="absolute bottom-1.5 left-1.5 right-1.5 translate-y-2 rounded-b-[1.4rem] bg-gradient-to-t from-white via-white/92 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="mb-0.5 font-poppins text-xs font-bold text-[#162033]">{img.alt}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#123d6b]">{img.category}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Frosted Glass Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center lightbox-backdrop"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl max-h-[85vh] mx-4 rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-2xl bg-white p-1"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full h-full object-contain rounded-2xl"
              />
              
              {/* Close Button */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-slate-700 shadow-xl transition-all duration-300 scale-90 hover:scale-100 hover:bg-primary hover:text-white"
              >
                <X size={18} />
              </button>

              {/* Lightbox Caption Overlay */}
              <div className="absolute bottom-1 left-1 right-1 bg-white/90 backdrop-blur-md border-t border-[#E5E7EB] p-5 rounded-b-2xl">
                <p className="text-[#111827] font-bold font-poppins text-sm mb-1">{lightbox.alt}</p>
                <p className="text-[#0F4C81] text-[10px] uppercase font-extrabold tracking-widest">{lightbox.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
