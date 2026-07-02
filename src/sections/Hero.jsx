import { useRef, useState, useLayoutEffect } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight, ShieldCheck, Trophy, Stars } from 'lucide-react';
import { heroImages, collegeInfo } from '../data/collegeData';

const headingText = 'Elevating Student Potential With Purpose.';

const headingWords = headingText.split(' ');

const heroNotes = [
  { icon: ShieldCheck, label: 'Trusted campus legacy' },
  { icon: Trophy, label: '20+ years of excellence' },
  { icon: Stars, label: 'Modern premium experience' },
];

const particles = [
  { left: '8%', top: '18%', delay: 0, duration: 8 },
  { left: '16%', top: '72%', delay: 1.2, duration: 10 },
  { left: '52%', top: '14%', delay: 0.8, duration: 9 },
  { left: '74%', top: '24%', delay: 1.8, duration: 11 },
  { left: '88%', top: '68%', delay: 0.4, duration: 10 },
  { left: '64%', top: '84%', delay: 1, duration: 8.5 },
];

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  const [navbarHeight, setNavbarHeight] = useState(104);

  useLayoutEffect(() => {
    const nav = document.querySelector('nav');
    if (!nav) return undefined;

    const updateNavbarHeight = () => {
      const { bottom } = nav.getBoundingClientRect();
      setNavbarHeight(Math.ceil(bottom));
    };

    updateNavbarHeight();

    const rafId = requestAnimationFrame(updateNavbarHeight);
    const resizeObserver = new ResizeObserver(updateNavbarHeight);
    resizeObserver.observe(nav);

    window.addEventListener('resize', updateNavbarHeight);
    window.addEventListener('scroll', updateNavbarHeight, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateNavbarHeight);
      window.removeEventListener('scroll', updateNavbarHeight);
    };
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 80, damping: 20, mass: 0.4 });
  const springY = useSpring(pointerY, { stiffness: 80, damping: 20, mass: 0.4 });

  const yImageOne = useTransform(scrollY, [0, 600], [0, -38]);
  const yImageTwo = useTransform(scrollY, [0, 600], [0, 34]);
  const yImageThree = useTransform(scrollY, [0, 600], [0, -24]);
  const yBackground = useTransform(scrollY, [0, 800], [0, 90]);
  const yGlow = useTransform(scrollY, [0, 800], [0, -55]);

  const parallaxSoftX = useTransform(springX, [-1, 1], [-16, 16]);
  const parallaxSoftY = useTransform(springY, [-1, 1], [-12, 12]);
  const parallaxImageX = useTransform(springX, [-1, 1], [-18, 18]);
  const parallaxImageY = useTransform(springY, [-1, 1], [-14, 14]);
  const parallaxBadgeX = useTransform(springX, [-1, 1], [-10, 10]);
  const orbitReverseX = useTransform(parallaxSoftX, (v) => -v * 0.8);
  const orbitReverseY = useTransform(parallaxSoftY, (v) => -v * 0.8);
  const glowRightX = useTransform(parallaxSoftX, (v) => -v * 0.7);
  const glowRightY = useTransform(yGlow, (v) => -v * 0.45);
  const circleLeftX = useTransform(parallaxSoftX, (v) => v * 0.6);
  const circleLeftY = useTransform(parallaxSoftY, (v) => v * 0.6);
  const circleRightX = useTransform(parallaxSoftX, (v) => -v * 0.5);
  const circleRightY = useTransform(parallaxSoftY, (v) => -v * 0.5);
  const glowCardX = useTransform(parallaxImageX, (v) => v * 0.5);
  const glowCardY = useTransform(parallaxImageY, (v) => v * 0.35);
  const topBadgeY = useTransform(parallaxSoftY, (v) => v * 0.4);
  const imageOneX = useTransform(parallaxImageX, (v) => v * 0.9);
  const imageOneY = useTransform([yImageOne, parallaxImageY], ([scrollOffset, pointerOffset]) => scrollOffset + pointerOffset * 0.6);
  const imageOneRotate = useTransform(springX, [-1, 1], [-9, -5]);
  const imageTwoX = useTransform(parallaxImageX, (v) => -v * 0.7);
  const imageTwoY = useTransform([yImageTwo, parallaxImageY], ([scrollOffset, pointerOffset]) => scrollOffset - pointerOffset * 0.5);
  const imageTwoRotate = useTransform(springX, [-1, 1], [5, 9]);
  const imageThreeX = useTransform(parallaxImageX, (v) => v * 0.35);
  const imageThreeY = useTransform([yImageThree, parallaxImageY], ([scrollOffset, pointerOffset]) => scrollOffset + pointerOffset * 0.4);
  const imageThreeRotate = useTransform(springX, [-1, 1], [-2, 2]);
  const impactBadgeX = useTransform(parallaxBadgeX, (v) => -v * 0.8);
  const impactBadgeY = useTransform(parallaxSoftY, (v) => v * 0.6);
  const shapeAccentX = useTransform(parallaxSoftX, (v) => v * 0.5);
  const shapeAccentY = useTransform(parallaxSoftY, (v) => -v * 0.4);

  const handleMouseMove = (event) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleButtonMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        minHeight: '100svh',
        paddingTop: `${navbarHeight}px`,
      }}
      className="section-shell animated-mesh relative flex items-center overflow-hidden bg-transparent pb-6 pt-0"
    >
      <motion.div
        style={{ y: yBackground }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="hero-grid-mask absolute inset-0" />
        <div className="hero-mesh-overlay absolute inset-0" />
        <motion.div className="hero-orbit left-[4%] top-[14%] hidden h-64 w-64 lg:block" style={{ x: parallaxSoftX, y: parallaxSoftY }} />
        <motion.div className="hero-orbit right-[7%] top-[8%] hidden h-[26rem] w-[26rem] lg:block [animation-direction:reverse]" style={{ x: orbitReverseX, y: orbitReverseY }} />
        <motion.div className="hero-glow absolute -left-16 top-12 h-56 w-56 rounded-full bg-[#123d6b]/20 blur-3xl" style={{ x: parallaxSoftX, y: yGlow }} />
        <motion.div className="hero-glow absolute right-[-4rem] top-[22%] h-64 w-64 rounded-full bg-[#d9a441]/18 blur-3xl" style={{ x: glowRightX, y: glowRightY }} />
        <motion.div className="hidden md:block absolute bottom-[8%] left-[12%] h-40 w-40 rounded-full border border-white/50 bg-white/12 backdrop-blur-md" style={{ x: circleLeftX, y: circleLeftY }} />
        <motion.div className="hidden md:block absolute bottom-[12%] right-[10%] h-24 w-24 rounded-full border border-white/40 bg-white/18 backdrop-blur-sm" style={{ x: circleRightX, y: circleRightY }} />

        <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[18rem] w-full opacity-40" viewBox="0 0 1440 320" fill="none" preserveAspectRatio="none">
          <path
            d="M0 222C134 177 243 154 393 172C545 190 652 258 801 262C983 268 1111 170 1242 152C1328 140 1380 150 1440 168"
            stroke="url(#heroLineOne)"
            strokeWidth="2"
            className="hero-draw-line"
          />
          <path
            d="M0 268C123 250 228 220 369 228C538 239 662 314 828 308C1000 302 1131 214 1270 205C1331 201 1389 205 1440 220"
            stroke="url(#heroLineTwo)"
            strokeWidth="1.5"
            className="hero-draw-line-delayed"
          />
          <defs>
            <linearGradient id="heroLineOne" x1="0" y1="0" x2="1440" y2="0">
              <stop stopColor="rgba(18,61,107,0)" />
              <stop offset="0.35" stopColor="rgba(18,61,107,0.58)" />
              <stop offset="0.7" stopColor="rgba(217,164,65,0.65)" />
              <stop offset="1" stopColor="rgba(217,164,65,0)" />
            </linearGradient>
            <linearGradient id="heroLineTwo" x1="0" y1="0" x2="1440" y2="0">
              <stop stopColor="rgba(18,61,107,0)" />
              <stop offset="0.45" stopColor="rgba(18,61,107,0.32)" />
              <stop offset="0.8" stopColor="rgba(217,164,65,0.42)" />
              <stop offset="1" stopColor="rgba(217,164,65,0)" />
            </linearGradient>
          </defs>
        </svg>

        {particles.map((particle) => (
          <motion.span
            key={`${particle.left}-${particle.top}`}
            className="hero-particle absolute"
            style={{ left: particle.left, top: particle.top }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.22, 0.7, 0.22],
              scale: [1, 1.18, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: particle.duration,
              ease: 'easeInOut',
              delay: particle.delay,
            }}
          />
        ))}
      </motion.div>

      <div
        style={{ minHeight: `calc(100svh - ${navbarHeight}px - 1.5rem)` }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-6 px-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(320px,0.94fr)] lg:gap-10"
      >
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6 }}
            style={{ x: parallaxBadgeX }}
            className="floating-badge glass-premium inline-flex items-center gap-2.5 rounded-full px-4.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#123d6b]"
          >
            <span className="h-2 w-2 rounded-full bg-[#d9a441] shadow-[0_0_12px_rgba(217,164,65,0.8)]" />
            Designed to impress and convert
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } }
            }}
            className="mt-5 md:mt-4 max-w-4xl"
          >
            <h1 className="font-playfair text-[clamp(1.7rem,6vw,3.6rem)] md:text-[clamp(2.2rem,5vw,4.4rem)] font-bold leading-[1.08] md:leading-[1.04] tracking-[-0.03em] text-[#162033]">
              {headingWords.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  variants={{
                    hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: 'blur(0px)',
                      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                    }
                  }}
                  className={`inline-block pr-[0.24em] ${
                    word === 'Potential' || word === 'With' ? 'gradient-text-gold hero-gradient-shift' : ''
                  } ${word === 'Purpose.' ? 'text-[#123d6b]' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.44, duration: 0.65 }}
            className="mt-5 md:mt-4 max-w-xl text-sm leading-7 text-[#5f697c] sm:text-base"
          >
            Welcome to <span className="font-bold text-[#162033]">Fullinfaws College</span>, where academic rigor,
            modern infrastructure, and a values-first environment shape confident, future-ready graduates.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.56, duration: 0.65 }}
            className="mt-8 md:mt-6 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row"
          >
            <motion.a
              href={collegeInfo.admissionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleButtonMove}
              whileHover={{ y: -3, scale: 1.012 }}
              whileTap={{ scale: 0.99 }}
              className="ripple-button magnetic-button group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-[#123d6b] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_20px_35px_rgba(18,61,107,0.18)]"
            >
              <span className="relative z-10">Apply Online</span>
              <ArrowRight size={15} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <motion.div className="w-full sm:w-auto" whileHover={{ y: -3, scale: 1.012 }} whileTap={{ scale: 0.99 }}>
              <Link
                to="courses"
                smooth
                duration={600}
                onMouseMove={handleButtonMove}
                className="ripple-button magnetic-button glass-premium group inline-flex w-full items-center justify-center gap-3 rounded-2xl px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#123d6b]"
              >
                <span className="relative z-10">Explore Courses</span>
                <ArrowRight size={15} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.68, duration: 0.6 }}
            className="mt-8 md:mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start"
          >
            {collegeInfo.affiliations.slice(0, 3).map((aff, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -3, 0] }}
                transition={{ repeat: Infinity, duration: 5.5 + i, ease: 'easeInOut', delay: i * 0.2 }}
                className="glass floating-badge inline-flex rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#4f5f78]"
              >
                {aff}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.76, duration: 0.6 }}
            className="mt-8 md:mt-6 grid w-full max-w-2xl gap-3 sm:gap-2.5 sm:grid-cols-3"
          >
            {heroNotes.map(({ icon: Icon, label }, index) => (
              <motion.div
                key={label}
                animate={{ y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 8 + index, ease: 'easeInOut', delay: index * 0.25 }}
                className="glass-premium premium-card floating-glass-card rounded-xl px-3.5 py-3 text-left border border-white/40"
              >
                <Icon size={16} className="text-[#123d6b]" />
                <p className="mt-2 text-xs font-semibold leading-5 text-[#233149]">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Desktop Collage */}
        <div className="hidden md:block relative mx-auto w-full max-w-[32rem] lg:max-w-none">
          <div className="relative w-full min-h-[620px] overflow-visible mx-auto">
            <motion.div
              style={{ x: glowCardX, y: glowCardY }}
              className="absolute inset-x-[16%] top-6 z-0 h-[68%] rounded-[2.2rem] bg-[radial-gradient(circle_at_center,rgba(217,164,65,0.25),rgba(18,61,107,0.06),transparent_72%)] blur-3xl"
            />

            <motion.div
              style={{ x: parallaxBadgeX, y: topBadgeY }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.65 }}
              className="glass-premium premium-card absolute left-[4%] top-[0%] z-30 w-[48%] rounded-[1rem] sm:rounded-[1.4rem] px-3.5 py-2.5 shadow-[0_15px_30px_rgba(11,39,66,0.1)]"
            >
              <p className="text-[clamp(8px,1vw,10px)] font-extrabold uppercase tracking-[0.22em] text-[#5f697c]">Student first</p>
              <p className="mt-1 text-[clamp(11px,1.2vw,16px)] font-bold text-[#162033] leading-tight">Immersive campus experience</p>
            </motion.div>

            <motion.div
              style={{
                x: imageOneX,
                y: imageOneY,
                rotate: imageOneRotate,
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ delay: 0.38, duration: 0.75 }}
              className="glass-premium premium-card absolute left-[4%] top-[18%] z-10 h-[56%] w-[42%] overflow-hidden rounded-[1.2rem] sm:rounded-[1.6rem] p-1 shadow-[0_25px_50px_rgba(11,39,66,0.1)] bg-white border border-white/50"
            >
              <img src={heroImages[0]} alt="Fullinfaws Campus" className="hero-live-image h-full w-full rounded-[0.9rem] sm:rounded-[1.2rem] object-cover" />
            </motion.div>

            <motion.div
              style={{
                x: imageTwoX,
                y: imageTwoY,
                rotate: imageTwoRotate,
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ delay: 0.46, duration: 0.75 }}
              className="glass-premium premium-card absolute right-[4%] top-[10%] z-20 h-[68%] w-[50%] overflow-hidden rounded-[1.4rem] sm:rounded-[1.8rem] p-1 shadow-[0_28px_60px_rgba(11,39,66,0.12)] bg-white border border-white/50"
            >
              <img src={heroImages[1]} alt="Academics" className="hero-live-image h-full w-full rounded-[1.1rem] sm:rounded-[1.4rem] object-cover" />
            </motion.div>

            <motion.div
              style={{
                x: imageThreeX,
                y: imageThreeY,
                rotate: imageThreeRotate,
              }}
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ scale: 1.025 }}
              transition={{ delay: 0.54, duration: 0.75 }}
              className="glass-premium premium-card absolute left-[23%] bottom-[16%] z-30 h-[38%] w-[54%] overflow-hidden rounded-[1.2rem] sm:rounded-[1.6rem] p-1 shadow-[0_22px_50px_rgba(11,39,66,0.12)] bg-white border border-white/50"
            >
              <img src={heroImages[2]} alt="Practical Learning" className="hero-live-image h-full w-full rounded-[0.9rem] sm:rounded-[1.2rem] object-cover" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
              className="glass-premium floating-badge absolute right-[10%] bottom-[32%] z-40 hidden sm:flex flex-col items-center justify-center rounded-[1.2rem] px-4 py-3 shadow-[0_15px_30px_rgba(11,39,66,0.1)] border border-white/50"
            >
              <span className="text-2xl">🎓</span>
              <p className="mt-1 text-[clamp(12px,1.2vw,16px)] font-bold text-[#162033] leading-none">20+</p>
              <p className="text-[clamp(7px,0.8vw,9px)] font-extrabold uppercase tracking-[0.18em] text-[#5f697c] mt-0.5">Years</p>
            </motion.div>

            <motion.div
              style={{ x: shapeAccentX, y: shapeAccentY }}
              animate={{ scale: [1, 1.08, 1], opacity: [0.32, 0.5, 0.32] }}
              transition={{ repeat: Infinity, duration: 8.5, ease: 'easeInOut' }}
              className="absolute left-[38%] bottom-16 z-0 h-10 w-10 rounded-full border border-white/60 bg-white/12 backdrop-blur-md"
            />
          </div>
        </div>

        {/* Mobile Collage */}
        <div className="block md:hidden w-full mt-10 px-2">
          <div className="grid grid-cols-3 gap-3.5 items-center w-full max-w-md mx-auto">
            <div className="glass-premium rounded-2xl p-1 shadow-md bg-white border border-white/50 aspect-[3/4] overflow-hidden">
              <img src={heroImages[0]} alt="Campus" className="h-full w-full object-cover rounded-xl" />
            </div>
            <div className="glass-premium rounded-2xl p-1 shadow-lg bg-white border border-white/50 aspect-[3/4.6] overflow-hidden">
              <img src={heroImages[1]} alt="Academics" className="h-full w-full object-cover rounded-xl" />
            </div>
            <div className="glass-premium rounded-2xl p-1 shadow-md bg-white border border-white/50 aspect-[3/4] overflow-hidden">
              <img src={heroImages[2]} alt="Learning" className="h-full w-full object-cover rounded-xl" />
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1"
      >
        <span className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#5f697c]">Scroll Down</span>
        <div className="glass flex h-7 w-4.5 items-start justify-center rounded-full p-0.5">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-[#123d6b]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
