import { Link } from 'react-scroll';
import { collegeInfo } from '../data/collegeData';
import { Mail, Phone, MapPin, Heart, ArrowUp } from 'lucide-react';
import { FaFacebook, FaInstagram, FaYoutube, FaXTwitter, FaLinkedin } from 'react-icons/fa6';

const quickLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Courses', to: 'courses' },
  { label: 'Facilities', to: 'facilities' },
  { label: 'Faculty', to: 'faculty' },
  { label: 'Gallery', to: 'gallery' },
  { label: 'Admissions', to: 'admissions' },
  { label: 'Contact', to: 'contact' },
];

const courseLinks = [
  { label: 'PUC Science', href: 'https://fullinfawscollege.edu.in/science/' },
  { label: 'PUC Commerce', href: 'https://fullinfawscollege.edu.in/commerce/' },
  { label: 'BCom', href: 'https://fullinfawscollege.edu.in/bcom/' },
  { label: 'BBA', href: 'https://fullinfawscollege.edu.in/bba/' },
  { label: 'BCA', href: 'https://fullinfawscollege.edu.in/bca/' },
  { label: 'Skill Development', href: 'https://fullinfawscollege.edu.in/skill-development/' },
];

const socialLinks = [
  { icon: FaFacebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: FaInstagram, href: '#', label: 'Instagram', color: 'hover:bg-rose-500' },
  { icon: FaYoutube, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  { icon: FaXTwitter, href: '#', label: 'Twitter/X', color: 'hover:bg-slate-900' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="section-shell relative overflow-hidden border-t border-white/30 bg-[rgba(255,255,255,0.28)] text-slate-700">
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-yellow-400 to-emerald-500 opacity-50" />
      <div className="pointer-events-none absolute inset-0 z-0 opacity-30">
        <div className="absolute bottom-10 left-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-20 top-10 h-88 w-88 rounded-full bg-yellow-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-8 pt-20">
        <div className="glass-premium premium-card rounded-[2.4rem] px-6 py-10 shadow-[0_26px_70px_rgba(11,39,66,0.12)] sm:px-10">
          <div className="mb-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl border border-white/70 bg-white/85 p-1.5 shadow-sm">
                  <img
                    src={collegeInfo.logoSmall}
                    alt="Fullinfaws College Logo"
                    className="h-10 w-auto"
                  />
                </div>
                <div>
                  <p className="font-poppins text-base font-bold leading-tight text-[#162033]">Fullinfaws College</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#123d6b]">Service Before Self</p>
                </div>
              </div>
              <p className="mb-6 text-xs leading-relaxed text-[#5f697c]">
                Managed by Lawrence Fullinfaw Memorial Trust. Affiliated to Bangalore University and Approved by AICTE, New Delhi.
              </p>
              <div className="flex gap-2">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border border-white/70 bg-white/85 text-slate-500 shadow-sm transition-all duration-300 hover:scale-105 hover:text-white ${color}`}
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-poppins text-sm font-bold uppercase tracking-[0.2em] text-[#162033]">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      smooth
                      duration={500}
                      className="group flex cursor-pointer items-center gap-2 text-xs text-[#5f697c] transition-colors duration-250 hover:text-[#123d6b]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors group-hover:bg-[#123d6b]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-6 font-poppins text-sm font-bold uppercase tracking-[0.2em] text-[#162033]">Our Programs</h4>
              <ul className="space-y-3">
                {courseLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-xs text-[#5f697c] transition-colors duration-250 hover:text-[#123d6b]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors group-hover:bg-[#123d6b]" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-6 font-poppins text-sm font-bold uppercase tracking-[0.2em] text-[#162033]">Contact</h4>
              <ul className="mb-6 space-y-3">
                <li className="flex items-start gap-3 text-xs text-[#5f697c]">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#123d6b]" />
                  <span>Fullinfaws College, Bengaluru, Karnataka, India</span>
                </li>
                <li className="flex items-center gap-3 text-xs text-[#5f697c]">
                  <Phone size={14} className="shrink-0 text-[#123d6b]" />
                  <a href="tel:+918023456789" className="transition-colors hover:text-[#123d6b]">+91 80 2345 6789</a>
                </li>
                <li className="flex items-center gap-3 text-xs text-[#5f697c]">
                  <Mail size={14} className="shrink-0 text-[#123d6b]" />
                  <a href="mailto:info@fullinfawscollege.edu.in" className="break-all transition-colors hover:text-[#123d6b]">info@fullinfawscollege.edu.in</a>
                </li>
              </ul>

              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#162033]">Newsletter</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 rounded-xl border border-white/70 bg-white/85 px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:border-primary focus:outline-none transition-colors"
                  />
                  <button className="rounded-xl bg-[#123d6b] px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-primary-dark">
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E5E7EB] pt-8 sm:flex-row">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5f697c]">
              © {new Date().getFullYear()} Fullinfaws College. All rights reserved.
            </p>
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#5f697c]">
              Crafted with <Heart size={12} className="fill-rose-500 text-rose-500" /> for Excellence
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-8 right-8 z-35 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/50 bg-[#123d6b] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_20px_rgba(15,76,129,0.2)]"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
};

export default Footer;
