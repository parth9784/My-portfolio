import './App.css';
import { useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Skills from './Skills';
import BackToTop from './BackToTop';
import Stars from './star';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Education from './Education';
import Experience from './Experience';
import Projects from './Projects';
import Connect from './Connect';
import Footer from './Footer';

function App() {
  const aboutRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const educationRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const experienceRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const projectsRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const connectRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const heroRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative bg-gradient-to-b from-[#0a0a23] to-black min-h-screen scroll-smooth overflow-y-hidden">
      <Stars />
      <Navbar
        onScrollToAbout={() => scrollToSection(aboutRef)}
        onScrollToExperience={() => scrollToSection(experienceRef)}
        onScrollToProjects={() => scrollToSection(projectsRef)}
        onScrollToConnect={() => scrollToSection(connectRef)}
        onScrollToHero={() => scrollToSection(heroRef)}
      />

      <section ref={heroRef}>
        <Hero onScrollToConnect={() => scrollToSection(connectRef)} />
      </section>


      <section ref={aboutRef}>
        <About />
      </section>

      <Skills />

      <section ref={experienceRef}>
        <Experience />
      </section>

      <section ref={educationRef}>
        <Education />
      </section>

     

      <section ref={projectsRef}>
        <Projects />
      </section>

      <section ref={connectRef}>
        <Connect />
      </section>

      <Footer />
      <BackToTop />
    </div>
    </MotionConfig>
  );
}

export default App;
