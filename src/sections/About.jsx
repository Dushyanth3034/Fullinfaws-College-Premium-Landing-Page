import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useScrollAnimation, fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { collegeInfo } from '../data/collegeData';
import { CheckCircle, Award, BookOpen, Users } from 'lucide-react';

const timelineItems = [
  { year: "2004", title: "Foundation", description: "Fullinfaws College was established by the Lawrence Fullinfaw Memorial Trust with a vision of excellence in education." },
  { year: "2008", title: "University Affiliation", description: "Formally affiliated to Bangalore University for degree programs, expanding academic offerings." },
  { year: "2012", title: "AICTE Approval", description: "Received approval from AICTE, New Delhi, cementing our status as a recognized institution of higher learning." },
  { year: "2018", title: "Campus Expansion", description: "Major infrastructure upgrade with new labs, smart classrooms, and modern facilities." },
  { year: "2024", title: "20 Years of Excellence", description: "Celebrated 20 years of shaping thousands of students into responsible, skilled professionals." },
];

const About = () => {
  const containerRef = useRef(null);
  const { ref: headerRef, controls: headerControls } = useScrollAnimation();

  // Scroll tracking for drawing line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="about" className="py-28 bg-transparent relative overflow-hidden" ref={containerRef}>
      {/* Subtle light mesh background effects */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/[0.04] rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-yellow-500/[0.03] rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,76,129,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(15,76,129,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={fadeInUp}
          className="text-center mb-24"
        >
          <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-[#0F4C81] rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider mb-4">
            <BookOpen size={14} className="text-[#2579C2]" />
            Institutional Legacy
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#111827] mb-4 font-playfair tracking-tight">
            A Legacy of <span className="gradient-text-gold">Excellence</span>
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto text-base">
            Providing high-quality education and nurturing character since 2004.
          </p>
        </motion.div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: STICKY Content Panel (Awwwards Style) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-[0_20px_50px_rgba(15,76,129,0.03)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/10 to-indigo-50/10 z-0" />
              
              <div className="relative z-10">
                <h3 className="text-3xl font-extrabold text-[#111827] mb-6 font-poppins leading-tight">
                  Shaping the Future, <br />
                  <span className="text-[#0F4C81]">One Mind at a Time.</span>
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-6">
                  Fullinfaws College, managed under the esteemed Lawrence Fullinfaw Memorial Trust, stands as a premier educational institution in Bengaluru. Guided by our foundational motto <span className="text-[#111827] font-semibold">"Service Before Self At All Times"</span>, we nurture academic distinction combined with robust character.
                </p>

                {/* Milestones count overlays */}
                <div className="flex gap-6 mt-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center shadow-md">
                      <Award className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-[#111827] leading-none">20+</p>
                      <p className="text-[#6B7280] text-[9px] uppercase tracking-wider mt-0.5">Years of Glory</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#0F4C81] to-[#2579C2] rounded-xl flex items-center justify-center shadow-md">
                      <Users className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-[#111827] leading-none">5000+</p>
                      <p className="text-[#6B7280] text-[9px] uppercase tracking-wider mt-0.5">Alumni Base</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {collegeInfo.affiliations.map((aff, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-2xl glass-premium border border-[#E5E7EB] bg-white hover:bg-slate-50 transition-colors">
                  <CheckCircle className="text-[#0F4C81] shrink-0" size={16} />
                  <span className="text-[#111827] text-[10px] font-bold uppercase tracking-wider leading-tight">{aff}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: SCROLLING Milestones timeline */}
          <div className="lg:col-span-7 relative pl-8 md:pl-16">
            
            {/* Timeline track line */}
            <div className="absolute left-[3px] md:left-[35px] top-0 bottom-0 w-[2px] bg-slate-100/80" />
            
            {/* Fill timeline progress */}
            <motion.div
              style={{ scaleY, transformOrigin: 'top' }}
              className="absolute left-[3px] md:left-[35px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#0F4C81] via-yellow-400 to-[#0F4C81] z-0"
            />

            <div className="space-y-16">
              {timelineItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline node icon / indicator */}
                  <div className="absolute -left-[35px] md:-left-[71px] top-2 z-10 w-6 h-6 rounded-full bg-white border-2 border-slate-200 group-hover:border-[#0F4C81] flex items-center justify-center transition-colors duration-300 shadow-sm">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                  </div>

                  <div className="p-8 rounded-3xl glass-premium border border-[#E5E7EB] hover:border-blue-500/20 shadow-[0_10px_30px_rgba(15,76,129,0.02)] transition-all duration-500 hover:shadow-[0_15px_35px_rgba(13,71,161,0.05)] bg-white relative">
                    {/* Floating absolute year badge */}
                    <span className="absolute -top-4 left-6 bg-gradient-to-r from-[#0F4C81] to-[#2579C2] text-white rounded-full px-4 py-1 text-[10px] font-black uppercase tracking-widest shadow-md">
                      {item.year}
                    </span>
                    <h4 className="text-xl font-bold text-[#111827] mb-2 tracking-wide font-poppins mt-2">{item.title}</h4>
                    <p className="text-[#6B7280] text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
