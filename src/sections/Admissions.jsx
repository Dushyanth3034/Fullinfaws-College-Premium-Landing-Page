import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { admissionSteps, collegeInfo } from '../data/collegeData';
import {
  FileText, FileCheck, MessageSquare, CheckCircle, Star, Check, ArrowRight,
} from 'lucide-react';

const iconMap = {
  FileText,
  FileCheck,
  MessageSquare,
  CheckCircle,
  Star,
  Check,
};

const Admissions = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="admissions" className="py-24 bg-transparent overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[#F8FAFC]" />
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-yellow-500/[0.02] rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,76,129,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(15,76,129,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-[#0F4C81] rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider mb-4">
            ✦ Enrolment
          </motion.span>
          <h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-[#111827] mb-4 font-playfair tracking-tight">
            Admission <span className="gradient-text-gold">Process</span>
          </h2>
          <p variants={fadeInUp} className="text-[#6B7280] text-base max-w-xl mx-auto">
            A simple, transparent, and student-first application process.
          </p>
        </motion.div>

        {/* Steps Timeline Layout */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, threshold: 0.1 }}
          variants={staggerContainer}
          className="relative mb-20"
        >
          {/* Awwwards Style SVG Curved Pathway Connector (Desktop) */}
          <svg className="hidden lg:block absolute top-[30px] left-0 right-0 w-[90%] mx-auto h-[60px] pointer-events-none z-0 overflow-visible" fill="none" viewBox="0 0 1000 60">
            <motion.path
              d="M 50,30 Q 250,65 500,30 T 950,30"
              stroke="url(#timelineGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="svg-dash-draw"
            />
            <defs>
              <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0F4C81" stopOpacity="0.1" />
                <stop offset="30%" stopColor="#F59E0B" stopOpacity="0.5" />
                <stop offset="70%" stopColor="#0F4C81" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0F4C81" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {admissionSteps.map((step, i) => {
              const Icon = iconMap[step.icon] ?? Check;
              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step Bubble Node */}
                  <div className="relative mb-5">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#0F4C81] to-[#2579C2] rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-[0_0_20px_rgba(15,76,129,0.25)] transition-all duration-300 mx-auto bg-white border border-[#E5E7EB]">
                      <Icon className="text-white" size={24} />
                    </div>
                    <span className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-yellow-400 text-blue-955 text-[10px] font-black rounded-full flex items-center justify-center border border-white">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#111827] mb-2 font-poppins group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[#6B7280] text-xs leading-relaxed max-w-[180px] mx-auto font-medium">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Start Application Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-[#E5E7EB] rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-[0_20px_50px_rgba(15,76,129,0.04)]"
        >
          {/* Internal gradients */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/10 to-indigo-50/10 z-0" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/[0.02] rounded-full blur-3xl z-0" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-500/[0.02] rounded-full blur-3xl z-0" />

          <div className="relative z-10">
            <h3 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4 font-playfair tracking-tight">
              Start Your Journey Today
            </h3>
            <p className="text-[#6B7280] text-sm mb-8 max-w-xl mx-auto leading-relaxed">
              Admissions for the current academic year are live. Apply now to secure your seat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={collegeInfo.admissionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gradient-to-r from-[#0F4C81] to-[#2579C2] text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(15,76,129,0.15)] hover:shadow-[0_15px_30px_rgba(15,76,129,0.25)] hover:-translate-y-1 transition-all duration-300 text-xs uppercase tracking-wider w-full sm:w-auto text-center"
              >
                Apply Online <ArrowRight size={14} className="inline ml-1" />
              </a>
              <a
                href={`tel:${collegeInfo.phone}`}
                className="px-8 py-4 bg-slate-50 border border-[#E5E7EB] text-[#111827] font-bold rounded-2xl hover:bg-slate-100 hover:-translate-y-1 transition-all duration-300 text-xs uppercase tracking-wider w-full sm:w-auto text-center"
              >
                Call Enquiry Desk
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Admissions;
