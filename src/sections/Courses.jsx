import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { courses, collegeInfo } from '../data/collegeData';
import { Clock, CheckCircle, ArrowRight, BookOpen } from 'lucide-react';

const badgeColors = {
  PUC: "bg-blue-50 border-[#E5E7EB] text-[#0F4C81]",
  Degree: "bg-emerald-50 border-emerald-100 text-emerald-600",
  Skill: "bg-amber-50 border-amber-100 text-amber-605"
};

const CourseCard = ({ course, index, handleMouseMove }) => {
  const isFeatured = index === 0 || index === 4;

  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      className={`bento-card glass-premium premium-card overflow-hidden rounded-[2rem] flex flex-col justify-between mouse-glow-card ${
        isFeatured ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <div className={`flex flex-col h-full relative z-10 ${isFeatured ? 'lg:flex-row' : ''}`}>
        {/* Course Image */}
        <div className={`relative overflow-hidden ${isFeatured ? 'lg:w-[45%] h-64 lg:h-full min-h-[220px]' : 'h-52'}`}>
          <img
            src={course.image}
            alt={course.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            loading="lazy"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-30" />
          
          <span className={`absolute top-4 left-4 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border backdrop-blur-md ${badgeColors[course.badge]}`}>
            {course.badge}
          </span>
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-semibold">
            <Clock size={13} className="text-yellow-400" />
            {course.duration}
          </div>
        </div>

        {/* Course Details */}
        <div className="p-7 flex flex-col justify-between flex-grow">
          <div>
            <h3 className="mb-3 font-poppins text-xl font-bold tracking-wide text-[#162033]">
              {course.name}
            </h3>
            <p className="mb-5 line-clamp-3 text-xs font-normal leading-relaxed text-[#5f697c]">
              {course.description}
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {course.highlights.map((h, i) => (
                <span key={i} className="flex items-center gap-1 rounded-lg border border-white/60 bg-white/75 px-2.5 py-1 text-[10px] font-bold text-[#5f697c]">
                  <CheckCircle size={10} className="text-[#123d6b]" />
                  {h}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Link */}
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between rounded-xl border border-white/70 bg-white/80 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#5f697c] transition-all duration-300 hover:border-[#123d6b]/10 hover:bg-white"
          >
            Stream Details
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Courses = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { ref, controls } = useScrollAnimation();

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    currentTarget.style.setProperty('--mouse-x', `${x}px`);
    currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const filters = ['All', 'PUC', 'Degree', 'Skill'];
  const filtered = activeFilter === 'All' ? courses : courses.filter(c => c.badge === activeFilter);

  return (
    <section id="courses" className="section-shell relative overflow-hidden bg-transparent py-24">
      {/* Subtle light mesh backgrounds */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-500/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-yellow-500/[0.02] rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,76,129,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(15,76,129,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="glass-premium mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#123d6b]">
            <BookOpen size={14} className="text-[#2579C2]" />
            Academic Offerings
          </motion.span>
          <h2 variants={fadeInUp} className="mb-4 font-playfair text-4xl font-extrabold tracking-tight text-[#162033] sm:text-5xl">
            Our Academic <span className="gradient-text-gold">Programs</span>
          </h2>
          <p variants={fadeInUp} className="mx-auto max-w-xl text-base text-[#5f697c]">
            Choose from a curriculum designed to foster skill building and industry integration.
          </p>
        </motion.div>

        {/* Tab Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-[#123d6b] text-white border-[#123d6b] shadow-lg shadow-blue-900/15'
                  : 'glass text-[#5f697c] border-white/60 hover:text-[#162033]'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} handleMouseMove={handleMouseMove} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Admissions Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href={collegeInfo?.admissionsUrl || "https://admissions.fullinfawscollege.edu.in/"}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-premium inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#123d6b] transition-all duration-300 hover:-translate-y-0.5"
          >
            Enquire Now <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;
