import './index.css';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import WhyChoose from './sections/WhyChoose';
import Courses from './sections/Courses';
import Facilities from './sections/Facilities';
import VisionMission from './sections/VisionMission';
import ChairmanMessage from './sections/ChairmanMessage';
import Faculty from './sections/Faculty';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import Admissions from './sections/Admissions';
import Stats from './sections/Stats';
import CTA from './sections/CTA';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="site-shell min-h-screen font-inter text-[#5f697c]">
      {/* Scroll Progress */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[42rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.62),transparent_60%)]" />
        <Hero />
        <About />
        <WhyChoose />
        <Stats />
        <Courses />
        <Facilities />
        <VisionMission />
        <ChairmanMessage />
        <Faculty />
        <Gallery />
        <Testimonials />
        <Admissions />
        <CTA />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
