import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from '../hooks/useAnimations';
import { collegeInfo } from '../data/collegeData';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { FaFacebook, FaInstagram, FaYoutube, FaXTwitter, FaLinkedin } from 'react-icons/fa6';

const contactCards = [
  {
    icon: MapPin,
    title: 'Visit Us',
    info: ['Fullinfaws College', 'Bengaluru, Karnataka', 'India - 560 XXX'],
    color: 'from-blue-500 to-indigo-600'
  },
  {
    icon: Phone,
    title: 'Call Us',
    info: ['+91 80 2345 6789', '+91 98765 43210', 'Mon-Sat: 9am-5pm'],
    color: 'from-emerald-500 to-teal-600'
  },
  {
    icon: Mail,
    title: 'Email Us',
    info: ['info@fullinfawscollege.edu.in', 'admissions@fullinfawscollege.edu.in'],
    color: 'from-amber-500 to-orange-600'
  },
  {
    icon: Clock,
    title: 'Office Hours',
    info: ['Monday - Saturday', '9:00 AM - 5:00 PM', 'Sunday: Closed'],
    color: 'from-rose-500 to-pink-600'
  },
];

const socialLinks = [
  { icon: FaFacebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: FaInstagram, href: '#', label: 'Instagram', color: 'hover:bg-rose-500' },
  { icon: FaYoutube, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  { icon: FaXTwitter, href: '#', label: 'Twitter/X', color: 'hover:bg-slate-900' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
];

const Contact = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="contact" className="section-shell relative overflow-hidden bg-transparent py-24">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[#F8FAFC]/40" />
        <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-blue-500/[0.03] blur-3xl" />
        <div className="absolute bottom-1/3 right-10 w-96 h-96 rounded-full bg-yellow-500/[0.03] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
          className="mb-16 text-center"
        >
          <motion.span variants={fadeInUp} className="glass-premium mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#123d6b]">
            Get In Touch
          </motion.span>
          <motion.h2 variants={fadeInUp} className="mb-4 font-playfair text-4xl font-extrabold tracking-tight text-[#162033] sm:text-5xl">
            Contact <span className="gradient-text-gold">Us</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mx-auto max-w-xl text-base text-[#5f697c]">
            Get your questions answered by our admission desk or general support.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className="glass-premium premium-card group rounded-[2rem] p-7 transition-all duration-400 hover:shadow-[0_20px_38px_rgba(11,39,66,0.12)]"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.color} transition-transform duration-500 group-hover:scale-110`}>
                  <Icon className="text-white" size={20} />
                </div>
                <h3 className="mb-3 font-poppins font-bold tracking-wide text-[#162033]">{card.title}</h3>
                <div className="space-y-1">
                  {card.info.map((line, j) => (
                    <p key={j} className="text-xs leading-relaxed text-[#5f697c]">{line}</p>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="glass-premium premium-card relative h-80 min-h-[350px] overflow-hidden rounded-[32px] p-1.5 shadow-[0_24px_55px_rgba(11,39,66,0.12)] lg:h-full"
          >
            <iframe
              title="Fullinfaws College Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.599!2d77.594!3d12.921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU1JzE1LjYiTiA3N8KwMzUnMzguNCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '350px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[26px] grayscale transition-all duration-700 hover:grayscale-0"
            />
            <a
              href="https://maps.google.com/?q=Fullinfaws+College+Bengaluru"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-6 right-6 flex items-center gap-1.5 rounded-xl border border-white/70 bg-white/95 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#162033] transition-colors hover:bg-[#123d6b] hover:text-white"
            >
              <ExternalLink size={12} className="text-yellow-500" />
              Open in Maps
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="glass-premium premium-card flex flex-col justify-between rounded-[32px] p-8 shadow-sm sm:p-10"
          >
            <div>
              <h3 className="mb-2 font-poppins text-2xl font-bold tracking-wide text-[#162033]">Have anything to ask?</h3>
              <h4 className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#123d6b]">Let's Connect</h4>

              <p className="mb-8 text-sm leading-relaxed text-[#5f697c]">
                Whether you're a prospective student, parent, or partner - our office desks are here to resolve your queries.
              </p>

              <div className="mb-8 space-y-4">
                <a href="tel:+918023456789" className="group flex items-center gap-4 rounded-2xl p-3 transition-all duration-300 hover:bg-white/55">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/85 transition-colors group-hover:bg-[#123d6b]">
                    <Phone size={16} className="text-slate-600 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5f697c]">Call Us</p>
                    <p className="text-sm font-bold tracking-wide text-[#162033]">+91 80 2345 6789</p>
                  </div>
                </a>

                <a href="mailto:info@fullinfawscollege.edu.in" className="group flex items-center gap-4 rounded-2xl p-3 transition-all duration-300 hover:bg-white/55">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/85 transition-colors group-hover:bg-[#123d6b]">
                    <Mail size={16} className="text-slate-600 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5f697c]">Email Us</p>
                    <p className="text-sm font-bold tracking-wide text-[#162033]">info@fullinfawscollege.edu.in</p>
                  </div>
                </a>
              </div>

              <div className="mb-8 rounded-2xl border border-white/70 bg-white/60 p-5">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.22em] text-[#123d6b]">Admissions Enquiry</p>
                <p className="mb-4 text-xs leading-relaxed text-[#5f697c]">Contact our counselling counselors directly online.</p>
                <a
                  href={collegeInfo.admissionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#123d6b] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all hover:bg-primary-dark"
                >
                  Admissions Portal <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#5f697c]">Follow Directory</p>
              <div className="flex gap-2.5">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/85 text-[#5f697c] ${color} transition-all duration-300 hover:scale-105 hover:text-white`}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
