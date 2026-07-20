import { useState, useEffect, Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
const Testimonials = lazy(() => import('./components/Testimonials'));
import Skills from './components/Skills';
import Experience from './components/Experience';
const Counters = lazy(() => import('./components/Counters'));
import Education from './components/Education';
import Blog from './components/Blog';
import Contact from './components/Contact';
const Footer = lazy(() => import('./components/Footer'));

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Projects />
      <Suspense fallback={<div className="py-12">Loading...</div>}>
        <Testimonials />
      </Suspense>
      <Skills />
      <Experience />
      <Suspense fallback={<div className="py-12">Loading...</div>}>
        <Counters />
      </Suspense>
      <Education />
      <Blog />
      <Contact />
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;