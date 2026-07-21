import React, { useState, useEffect, useRef } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa'; // Sun and Moon from FontAwesome
import { MdMenu, MdClose } from 'react-icons/md'; // Menu and Close from Material Design
import { gsap } from 'gsap';

const Header = ({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState<string>('Home');
  const headerRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const linksRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let tween: gsap.core.Tween | null = null;
    const updateHeader = () => {
      const should = window.scrollY > 20;
      if (should) {
        if (!tween) tween = gsap.to(headerRef.current, { paddingTop: 8, paddingBottom: 8, backdropFilter: 'blur(10px)', backgroundColor: 'rgba(15,23,42,0.84)', boxShadow: '0 6px 24px rgba(2,6,23,0.6)', duration: 0.36, ease: 'power3.out' });
      } else {
        if (tween) { tween.kill(); tween = null; }
        gsap.to(headerRef.current, { paddingTop: 16, paddingBottom: 16, backdropFilter: 'blur(0px)', backgroundColor: 'transparent', boxShadow: 'none', duration: 0.36, ease: 'power3.out' });
      }
    };

    const raf = () => {
      updateHeader();
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Track current section
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]')) as HTMLElement[];
    if (!sections.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id') || '';
          const label = id.charAt(0).toUpperCase() + id.slice(1);
          setActive(label === 'Home' ? 'Home' : label);
        }
      });
    }, { threshold: 0.45 });
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isScrolled ? 'bg-slate-900/80 backdrop-blur-md shadow-lg text-white py-2' : 'bg-transparent text-white py-4'
      }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a ref={logoRef} href="#home" className="text-2xl font-bold text-primary dark:text-white transition-transform duration-300 transform-gpu">
            PD
          </a>

          <div ref={linksRef} className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onMouseMove={(e) => {
                  const target = e.currentTarget as HTMLElement;
                  const rect = target.getBoundingClientRect();
                  const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
                  const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
                  gsap.to(target, { x: x * 8, y: y * 6, duration: 0.4, ease: 'power3.out' });
                }}
                onMouseLeave={(e) => gsap.to(e.currentTarget as HTMLElement, { x: 0, y: 0, duration: 0.6, ease: 'power3.out' })}
                className={`relative text-slate-300 transition-colors group will-change-transform ${active === item.label ? 'text-cyan-400' : 'hover:text-cyan-400'}`}
                onClick={(ev) => {
                  ev.preventDefault();
                  document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-cyan-400 transition-all duration-300 ease-out ${active === item.label ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <FaSun size={20} /> : <FaMoon size={20} />}
            </button>
            <button
              onClick={() => { window.location.hash = '#admin'; }}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Open admin panel"
              title="Admin"
            >
              Admin
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors mr-2"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <FaSun size={20} /> : <FaMoon size={20} />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-gray-900 shadow-lg z-60">
            <div className="px-4 py-2 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
