import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { whyChoose } from '../data/collegeData';
import {
  GraduationCap, Building2, TrendingUp, Briefcase,
  Lightbulb, Target, Shield, Award, Star,
} from 'lucide-react';

const iconMap = {
  GraduationCap,
  Building2,
  TrendingUp,
  Briefcase,
  Lightbulb,
  Target,
  Shield,
  Award,
  Star,
};

const WhyChoose = () => {
  const { ref, controls } = useScrollAnimation();

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    currentTarget.style.setProperty('--mouse-x', `${x}px`);
    currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="section-shell relative overflow-hidden bg-transparent py-24">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-10 h-96 w-96 rounded-full bg-blue-500/[0.03] blur-3xl" />
        <div className="absolute bottom-1/4 right-10 h-96 w-96 rounded-full bg-yellow-500/[0.02] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
          className="mb-20 text-center"
        >
          <motion.span variants={fadeInUp} className="glass-premium mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Core Competencies
          </motion.span>
          <motion.h2 variants={fadeInUp} className="mb-4 font-playfair text-4xl font-extrabold tracking-tight text-[#162033] sm:text-5xl">
            Why <span className="gradient-text-gold">Fullinfaws?</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mx-auto max-w-xl text-base text-[#5f697c]">
            We deliver premium instruction, modern labs, and leadership mentorship.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, threshold: 0.1 }}
          variants={staggerContainer}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {whyChoose.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Star;
            return (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                onMouseMove={handleMouseMove}
                className="glass-premium premium-card group relative overflow-hidden rounded-[2rem] p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(11,39,66,0.1)] mouse-glow-card"
              >
                <div className={`absolute -inset-px rounded-[2rem] bg-gradient-to-br ${item.color} opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-5`} />

                <div className={`relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} shadow-md shadow-slate-100 transition-transform duration-500 group-hover:scale-110`}>
                  <Icon className="text-white" size={26} />
                </div>

                <h3 className="relative z-10 mb-3 font-poppins text-lg font-bold text-[#162033] transition-colors duration-300 group-hover:text-[#123d6b]">
                  {item.title}
                </h3>
                <p className="relative z-10 text-sm leading-relaxed text-[#5f697c]">
                  {item.description}
                </p>

                <div className={`absolute bottom-0 left-0 right-0 z-20 h-1 origin-left scale-x-0 bg-gradient-to-r ${item.color} transition-transform duration-500 group-hover:scale-x-100`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChoose;
