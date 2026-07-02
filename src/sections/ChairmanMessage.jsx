import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInLeft, fadeInRight } from '../hooks/useAnimations';
import { Quote } from 'lucide-react';

const ChairmanMessage = () => {
  const { ref: leftRef, controls: leftControls } = useScrollAnimation();
  const { ref: rightRef, controls: rightControls } = useScrollAnimation();

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50/50 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/2 left-10 w-96 h-96 bg-yellow-500/[0.02] rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-500/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-[#0F4C81] rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider mb-4">
            ✦ Leadership Message
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#111827] mb-4 font-playfair tracking-tight">
            From the <span className="gradient-text-gold">Principal's Desk</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            ref={leftRef}
            initial="hidden"
            animate={leftControls}
            variants={fadeInLeft}
            className="lg:col-span-2"
          >
            <div className="relative">
              {/* Decorative background outline (Light Theme) */}
              <div className="absolute -inset-4 border border-slate-200/50 rounded-[40px] z-0" />
              <div className="absolute -inset-2 border border-slate-200 rounded-[36px] z-0" />
              
              {/* Photo Frame */}
              <div className="relative rounded-[32px] overflow-hidden border border-[#E5E7EB] shadow-[0_20px_50px_rgba(15,76,129,0.05)] img-zoom z-10 bg-slate-105 p-1.5">
                <img
                  src="https://fullinfawscollege.edu.in/wp-content/uploads/2025/02/fullinflws-e1738644700721.webp"
                  alt="Principal, Fullinfaws College"
                  className="w-full h-[480px] object-cover object-top rounded-[26px]"
                />
              </div>

              {/* Float Glass Designation Badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-5 text-center min-w-[240px] border border-[#E5E7EB] z-20">
                <p className="font-bold text-[#111827] text-base font-poppins">Mr. Fullinfaw</p>
                <p className="text-[#0F4C81] text-xs font-semibold uppercase tracking-wider mt-1">Principal & Director</p>
                <p className="text-[#6B7280] text-[10px] uppercase tracking-widest mt-1">L.F. Memorial Trust</p>
              </div>
            </div>
          </motion.div>

          {/* Message Side */}
          <motion.div
            ref={rightRef}
            initial="hidden"
            animate={rightControls}
            variants={fadeInRight}
            className="lg:col-span-3 lg:pt-0 pt-12"
          >
            <div className="relative">
              <Quote className="text-blue-500/10 mb-6" size={56} fill="currentColor" />
              
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-6 font-playfair leading-relaxed italic">
                "Building not just careers, but character — Service Before Self At All Times"
              </h3>

              <div className="space-y-4 text-[#6B7280] leading-relaxed text-sm">
                <p>
                  At Fullinfaws College, we believe that true education goes beyond textbooks and examinations. It is about shaping young minds into responsible citizens who contribute positively to society and the nation.
                </p>
                <p>
                  Managed by the Lawrence Fullinfaw Memorial Trust, our institution has been a beacon of quality education in Bengaluru for over two decades. We are committed to providing an environment where students can discover their potential, develop their skills, and build a strong moral foundation.
                </p>
                <p>
                  Our motto "Service Before Self At All Times" is not merely a tagline — it is the principle we instill in every student who walks through our doors. We prepare them not just for examinations, but for life itself.
                </p>
                <p>
                  Whether you aspire to become a scientist, a business leader, or a technology innovator, Fullinfaws College provides the academic excellence and holistic development to help you achieve your dreams.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-slate-250/60">
                <div className="h-0.5 w-16 bg-gradient-to-r from-blue-500 to-yellow-400 rounded-full" />
                <p className="text-[#6B7280] text-xs uppercase tracking-wider font-semibold">Lawrence Fullinfaw Memorial Trust</p>
              </div>

              <a
                href="https://fullinfawscollege.edu.in/about-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3.5 bg-white border border-[#E5E7EB] text-[#111827] font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-300"
              >
                Read Full Biography →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChairmanMessage;
