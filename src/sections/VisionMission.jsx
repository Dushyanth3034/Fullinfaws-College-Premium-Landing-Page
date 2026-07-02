import { motion } from 'framer-motion';
import { useScrollAnimation, staggerContainer } from '../hooks/useAnimations';
import { visionMissionValues } from '../data/collegeData';
import { Eye, Target, Star } from 'lucide-react';

const iconMap = {
  Eye,
  Target,
  Star,
};

const VisionMission = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section className="py-24 bg-transparent overflow-hidden relative">
      {/* Mesh Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-yellow-500/[0.02] rounded-full blur-3xl" />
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
          <motion.span
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="inline-flex items-center gap-2 bg-slate-50 border border-slate-150 text-[#6B7280] rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            ✦ Corporate Identity
          </motion.span>
          <h2
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-4xl sm:text-5xl font-extrabold text-[#111827] mb-4 font-playfair tracking-tight"
          >
            Vision, Mission & <span className="gradient-text-gold">Values</span>
          </h2>
        </motion.div>

        {/* 3 Columns */}
        <div className="grid md:grid-cols-3 gap-8">
          {visionMissionValues.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Star;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="glass-premium rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm transition-all duration-300 group relative overflow-hidden hover:border-slate-200 hover:shadow-[0_15px_30px_rgba(15,76,129,0.05)]"
              >
                {/* Large Background watermark icon (Light Theme Version) */}
                <div className="absolute -bottom-8 -right-8 text-slate-100/50 group-hover:text-slate-100/80 transition-colors duration-500 pointer-events-none">
                  <Icon size={180} />
                </div>

                {/* Icon wrapper */}
                <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={28} />
                </div>

                <h3 className="text-2xl font-bold text-[#111827] mb-1 font-poppins">{item.title}</h3>
                <p className="text-yellow-500 text-xs font-semibold uppercase tracking-widest mb-5">{item.subtitle}</p>
                <p className="text-[#6B7280] leading-relaxed text-sm">{item.content}</p>

                {/* Hover line highlight */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
