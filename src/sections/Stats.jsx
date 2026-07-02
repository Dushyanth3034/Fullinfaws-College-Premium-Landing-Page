import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation, staggerContainer, scaleIn } from '../hooks/useAnimations';
import { stats } from '../data/collegeData';
import CountUp from 'react-countup';
import { useInView } from 'framer-motion';
import {
  Award, Users, GraduationCap, BookOpen, TrendingUp, FlaskConical, Star,
} from 'lucide-react';

const iconMap = {
  Award,
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  FlaskConical,
  Star,
};

const maxValues = {
  Award: 25,
  Users: 400,
  FlaskConical: 15,
  GraduationCap: 40,
  TrendingUp: 100,
  BookOpen: 10,
};

// Safe default import resolver for CountUp (resolves potential ESM/CJS interop issues in Vite)
const CountUpComponent = typeof CountUp === 'object' && CountUp !== null && 'default' in CountUp
  ? CountUp.default
  : CountUp;

const StatCard = ({ stat, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const Icon = iconMap[stat.icon] ?? Star;
  const maxValue = maxValues[stat.icon] ?? 100;
  
  // Circumference of circle with r = 58 is 2 * Math.PI * 58 = 364.4
  const strokeDasharray = 364.4;
  const targetOffset = strokeDasharray - (strokeDasharray * Math.min(stat.value, maxValue)) / maxValue;

  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      whileHover={{ y: -5, scale: 1.03 }}
      className="glass-premium premium-card flex flex-col items-center rounded-[2rem] p-6 transition-all duration-300 group"
    >
      {/* SVG Circular Dial Design */}
      <div className="relative mb-5 flex h-36 w-36 items-center justify-center rounded-full bg-white/88 shadow-sm">
        {/* Background circular track */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle
            cx="72"
            cy="72"
            r="58"
            className="stroke-slate-100"
            strokeWidth="5"
            fill="transparent"
          />
          {/* Animated Progress Gauge */}
          <motion.circle
            cx="72"
            cy="72"
            r="58"
            className="stroke-[#0F4C81]"
            strokeWidth="5"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            initial={{ strokeDashoffset: strokeDasharray }}
            animate={inView ? { strokeDashoffset: targetOffset } : { strokeDashoffset: strokeDasharray }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
          />
        </svg>

        {/* Dynamic Center Value */}
        <div className="relative z-10 text-center">
          <div className="font-poppins text-3xl font-extrabold text-[#162033]">
            {inView ? (
              <CountUpComponent
                end={stat.value}
                duration={2.5}
                delay={index * 0.1}
                suffix={stat.suffix}
              />
            ) : `0${stat.suffix}`}
          </div>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5f697c]">
            {stat.label.split(' ')[0]}
          </p>
        </div>

        {/* Small floating icon circle */}
        <div className="absolute -top-2 right-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-white shadow-md transition-transform duration-300 group-hover:scale-110">
          <Icon className="text-yellow-500" size={14} />
        </div>
      </div>

      <p className="max-w-[120px] text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#5f697c]">
        {stat.label}
      </p>
    </motion.div>
  );
};

const Stats = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section className="section-shell relative overflow-hidden bg-transparent py-20">
      {/* Grid Pattern overlay (Light Theme) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
        >
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
