import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { facilities } from '../data/collegeData';
import {
  FlaskConical, Monitor, BarChart2, BookOpen,
  MonitorPlay, Trophy, Lightbulb, Users, Heart, Wifi, Star,
} from 'lucide-react';

const iconMap = {
  FlaskConical,
  Monitor,
  BarChart2,
  BookOpen,
  Presentation: MonitorPlay,
  Dribbble: Trophy,
  Lightbulb,
  Users,
  Heart,
  Wifi,
  Star,
};

const Facilities = () => {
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
    <section id="facilities" className="py-24 bg-transparent overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-500/[0.02] rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,76,129,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(15,76,129,0.015)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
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
            ✦ Infrastructure
          </motion.span>
          <h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-[#111827] mb-4 font-playfair tracking-tight">
            Fostering Brilliance, <span className="gradient-text-gold">Nurturing Dreams</span>
          </h2>
          <p variants={fadeInUp} className="text-[#6B7280] text-base max-w-xl mx-auto">
            State-of-the-art campus learning spaces and laboratory setups.
          </p>
        </motion.div>

        {/* Grid of frosted tiles */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, threshold: 0.05 }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5"
        >
          {facilities.map((item) => {
            const Icon = iconMap[item.icon] ?? Star;
            return (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.01 }}
                onMouseMove={handleMouseMove}
                className="group relative rounded-3xl p-6 text-center cursor-default bg-white border border-[#E5E7EB] hover:border-slate-300 shadow-sm hover:shadow-[0_15px_30px_rgba(15,76,129,0.05)] transition-all duration-400 overflow-hidden mouse-glow-card"
              >
                {/* Micro-glow ring inside on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-400 rounded-3xl z-0`} />

                {/* Glowing icon wrapper */}
                <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 relative z-10`}>
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-[#111827] font-bold text-base mb-3 font-poppins relative z-10">{item.name}</h3>
                
                {/* Dynamic Details Drawer Panel */}
                <div className="facilities-drawer text-[#6B7280] text-xs leading-relaxed mt-2 relative z-10">
                  {item.description}
                </div>

                {/* Glow border underline */}
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Facilities;
