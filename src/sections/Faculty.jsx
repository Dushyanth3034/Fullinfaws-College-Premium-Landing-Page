import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useScrollAnimation, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { faculty } from '../data/collegeData';
import { GraduationCap, Briefcase, Users } from 'lucide-react';

const departments = ['All', 'Administration', 'Science', 'Commerce', 'BCA', 'BBA', 'Languages'];

const FacultyCard = ({ member }) => (
  <div className="group relative bg-[#F8FAFC] hover:bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(15,76,129,0.04)] border border-[#E5E7EB] hover:border-slate-250 transition-all duration-400 flex flex-col sm:flex-row items-center h-full">
    {/* Profile Image (Left in horizontal design) */}
    <div className="relative w-full sm:w-[40%] h-64 sm:h-full min-h-[220px] overflow-hidden shrink-0 bg-slate-105">
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-white via-transparent to-transparent opacity-30" />
      <div className="absolute bottom-4 left-4">
        <span className="inline-block bg-white/90 border border-[#E5E7EB] backdrop-blur-sm text-[#111827] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
          {member.department}
        </span>
      </div>
    </div>

    {/* Content details (Right side) */}
    <div className="p-6 flex-grow">
      <h3 className="text-xl font-bold text-[#111827] mb-1 font-poppins group-hover:text-primary transition-colors duration-300">
        {member.name}
      </h3>
      <p className="text-[#0F4C81] text-xs font-semibold uppercase tracking-wider mb-4">
        {member.designation}
      </p>
      
      <div className="flex flex-col gap-3 pt-3 border-t border-[#E5E7EB]">
        <div className="flex items-center gap-2.5 text-[#6B7280] text-xs">
          <GraduationCap size={15} className="text-yellow-500 shrink-0" />
          <span className="font-semibold">{member.qualification}</span>
        </div>
        <div className="flex items-center gap-2.5 text-[#6B7280] text-xs">
          <Briefcase size={14} className="text-yellow-500 shrink-0" />
          <span>{member.experience} Experience</span>
        </div>
      </div>
    </div>
  </div>
);

const Faculty = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { ref, controls } = useScrollAnimation();

  const filtered = activeFilter === 'All' ? faculty : faculty.filter(f => f.department === activeFilter);

  return (
    <section id="faculty" className="py-24 bg-transparent overflow-hidden relative">
      {/* Background radial meshes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-yellow-500/[0.02] rounded-full blur-3xl" />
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
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-[#0F4C81] rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider mb-4">
            <Users size={14} />
            Academic Leaders
          </motion.span>
          <h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-[#111827] mb-4 font-playfair tracking-tight">
            Expert <span className="gradient-text-gold">Faculty</span>
          </h2>
          <p variants={fadeInUp} className="text-[#6B7280] text-base max-w-xl mx-auto">
            Our educators combine deep academic credentials with years of mentorship experience.
          </p>
        </motion.div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 overflow-x-auto pb-2">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setActiveFilter(dept)}
              className={`px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider border whitespace-nowrap transition-all duration-300 ${
                activeFilter === dept
                  ? 'bg-[#0F4C81] text-white border-primary shadow-lg shadow-blue-900/15'
                  : 'bg-slate-50 text-[#6B7280] border-[#E5E7EB] hover:border-slate-200 hover:text-[#111827]'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Swiper side-scrolling container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
              }}
              autoplay={{ delay: 5500, disableOnInteraction: false }}
              loop={filtered.length > 2}
              pagination={{ clickable: true }}
              navigation
              className="pb-16"
            >
              {filtered.map((member, i) => (
                <SwiperSlide key={i} className="h-auto">
                  <FacultyCard member={member} />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </AnimatePresence>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="https://fullinfawscollege.edu.in/faculty-staff/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-slate-50 border border-[#E5E7EB] text-[#6B7280] font-bold rounded-2xl hover:bg-slate-100 transition-all duration-300 text-xs uppercase tracking-widest"
          >
            Explore Complete Directory →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Faculty;
