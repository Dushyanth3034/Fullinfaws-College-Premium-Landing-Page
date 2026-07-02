import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-scroll';
import { collegeInfo } from '../data/collegeData';

const navLinks = [
  { to: 'hero', label: 'Home' },
  { to: 'about', label: 'About' },
  { to: 'courses', label: 'Courses' },
  { to: 'facilities', label: 'Facilities' },
  { to: 'faculty', label: 'Faculty' },
  { to: 'gallery', label: 'Gallery' },
  { to: 'admissions', label: 'Admissions' },
  { to: 'contact', label: 'Contact' },
];

const compactLinks = [
  { to: 'hero', label: 'Home' },
  { to: 'about', label: 'About' },
  { to: 'courses', label: 'Courses' },
  { to: 'admissions', label: 'Admissions' },
  { to: 'contact', label: 'Contact' },
];

const moreLinks = [
  { to: 'facilities', label: 'Facilities' },
  { to: 'faculty', label: 'Faculty' },
  { to: 'gallery', label: 'Gallery' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const moreRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      setMoreOpen(false);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!moreRef.current?.contains(event.target)) {
        setMoreOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.to);
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        {
          threshold: 0.2,
          rootMargin: '-80px 0px -60% 0px',
        },
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  const isMoreActive = moreLinks.some((link) => link.to === activeSection);

  const linkClass = (active) =>
    `relative cursor-pointer rounded-2xl px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] transition-all duration-300 ${
      active
        ? 'bg-white/85 text-[#123d6b] shadow-sm'
        : 'text-[#5f697c] hover:bg-white/65 hover:text-[#123d6b]'
    }`;

  const renderSectionLink = (link) => (
    <Link
      key={link.to}
      to={link.to}
      smooth
      duration={500}
      onClick={() => setMoreOpen(false)}
      className={linkClass(activeSection === link.to)}
    >
      {link.label}
      {activeSection === link.to && (
        <motion.span
          layoutId="activeIndicator"
          className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#d9a441]"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -80, x: '-50%', opacity: 0 }}
        animate={{ y: 0, x: '-50%', opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed left-1/2 top-3 z-50 w-[min(96vw,76rem)] overflow-visible rounded-[1.8rem] border transition-all duration-500 ${
          scrolled
            ? 'glass-premium border-white/50 py-2 shadow-[0_24px_50px_rgba(11,39,66,0.12)]'
            : 'border-white/20 bg-white/22 py-3 backdrop-blur-md'
        }`}
      >
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />

        <div className="grid grid-cols-[minmax(0,auto)_1fr_auto] items-center gap-2 px-3 sm:gap-3 sm:px-4 lg:px-5">
          <Link to="hero" smooth duration={500} className="flex min-w-0 items-center gap-2 cursor-pointer group">
            <div className="relative rounded-2xl border border-white/60 bg-white/85 p-1 shadow-sm transition-colors duration-300 group-hover:border-[#123d6b]/20">
              <img
                src={collegeInfo.logoSmall}
                alt="Fullinfaws College Logo"
                className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-poppins text-xs font-bold leading-tight tracking-wide text-[#162033] sm:text-sm">
                Fullinfaws <span className="text-[#123d6b]">College</span>
              </p>
              <p className="hidden truncate text-[8px] font-medium leading-tight tracking-[0.15em] text-[#5f697c] sm:block">
                Service Before Self
              </p>
            </div>
          </Link>

          <div className="hidden items-center justify-center 2xl:flex">
            <div className="flex items-center gap-0.5">
              {navLinks.map((link) => renderSectionLink(link))}
            </div>
          </div>

          <div className="hidden items-center justify-center lg:flex 2xl:hidden">
            <div className="flex items-center gap-0.5">
              {compactLinks.map((link) => renderSectionLink(link))}

              <div ref={moreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((open) => !open)}
                  className={linkClass(isMoreActive || moreOpen)}
                >
                  <span className="inline-flex items-center gap-1">
                    More
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                  {isMoreActive && !moreOpen && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#d9a441]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="glass-premium absolute right-0 top-[calc(100%+0.65rem)] min-w-[11rem] rounded-2xl border border-white/60 p-2 shadow-[0_20px_40px_rgba(11,39,66,0.14)]"
                    >
                      {moreLinks.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          smooth
                          duration={500}
                          onClick={() => setMoreOpen(false)}
                          className={`block rounded-xl px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] transition-all duration-300 ${
                            activeSection === link.to
                              ? 'bg-white/85 text-[#123d6b]'
                              : 'text-[#5f697c] hover:bg-white/60 hover:text-[#123d6b]'
                          }`}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <a
              href={collegeInfo.admissionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-2xl bg-[#123d6b] px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0b2742] hover:shadow-[0_12px_24px_rgba(18,61,107,0.2)] lg:inline-flex"
            >
              Apply Now
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="rounded-2xl border border-white/50 bg-white/85 p-1.5 text-[#5f697c] transition-all duration-300 hover:bg-white hover:text-[#162033] lg:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[rgba(246,241,232,0.82)] backdrop-blur-2xl lg:hidden"
          >
            <div className="glass-premium mx-6 flex w-[min(92vw,26rem)] flex-col gap-6 rounded-[2rem] px-8 py-10 text-center shadow-[0_30px_60px_rgba(11,39,66,0.14)]">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={link.to}
                    smooth
                    duration={500}
                    onClick={() => setMobileOpen(false)}
                    className={`block cursor-pointer text-2xl font-bold uppercase tracking-[0.22em] ${
                      activeSection === link.to ? 'text-[#123d6b]' : 'text-[#5f697c] hover:text-[#123d6b]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.3 }}
                className="mt-6"
              >
                <a
                  href={collegeInfo.admissionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl bg-[#123d6b] px-8 py-3.5 text-sm font-black uppercase tracking-[0.22em] text-white"
                >
                  Apply Now
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
