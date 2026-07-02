import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useScrollAnimation, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { testimonials } from '../data/collegeData';
import { Quote, Star, MessageSquare } from 'lucide-react';

const StarRating = ({ count = 5 }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const TestimonialCard = ({ testimonial }) => (
  <div className="glass-premium premium-card flex h-full flex-col justify-between rounded-[2rem] p-8 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_20px_38px_rgba(11,39,66,0.12)]">
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/90 text-primary-light">
          <Quote size={20} fill="currentColor" className="opacity-80" />
        </div>
        <StarRating count={testimonial.rating} />
      </div>
      <p className="mb-6 text-sm font-light italic leading-relaxed text-[#5f697c]">
        "{testimonial.review}"
      </p>
    </div>
    
    <div className="flex items-center gap-4 border-t border-[#e6ebf0] pt-5">
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/70 bg-slate-50">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
      <div>
        <p className="font-poppins text-sm font-bold text-[#162033]">{testimonial.name}</p>
        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#123d6b]">{testimonial.course}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section className="section-shell relative overflow-hidden bg-transparent py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[#F8FAFC]" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-blue-500/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-yellow-500/[0.02] rounded-full blur-3xl" />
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
          <motion.span variants={fadeInUp} className="glass-premium mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#123d6b]">
            <MessageSquare size={14} className="text-[#2579C2]" />
            Alumni Testimonials
          </motion.span>
          <h2 className="mb-4 font-playfair text-4xl font-extrabold tracking-tight text-[#162033] sm:text-5xl">
            What Our Students <span className="gradient-text-gold">Say</span>
          </h2>
          <p className="mx-auto max-w-xl text-base text-[#5f697c]">
            Discover how Fullinfaws builds student potential from those who walked the path.
          </p>
        </motion.div>

        {/* Carousel Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            pagination={{ clickable: true }}
            navigation
            className="pb-16"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i} className="h-auto">
                <TestimonialCard testimonial={t} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
