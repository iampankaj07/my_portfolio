// import { useEffect, useState } from "react";
// import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
// import { getHeroData } from "../services/aboutServices"; // Assuming you have this service to fetch hero data

// interface About {
//   id:string;
//   name: string;
//   role: string;
//   description: string;
//   github: string;
//   linkedin: string;
//   email: string;
//   profileImage: string;
// }

// const Hero = () => {
//   // Use HeroData type instead of array
//   const [heroData, setHeroData] = useState<About | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchHeroData = async () => {
//       try {
//         const data = await getHeroData();
//         if (!data) {
//           setError("No hero data found.");
//         } else {
//           setHeroData(data); // Set single object
//           setError(null);
//         }
//       } catch (error) {
//         console.error("Error fetching hero data:", error);
//         setError("An error occurred while fetching hero data.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHeroData();
//   }, []);

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (error || !heroData) {
//     return <div>{error || "Error loading hero data"}</div>;
//   }

//   return (
//     <section id="home" className="min-h-screen flex items-center pt-16">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-col md:flex-row items-center justify-between">
//           <div className="md:w-1/2 text-center md:text-left">
//             <h1 className="text-4xl md:text-6xl font-bold mb-4">
//               Hi, I'm{" "}
//               <span className="text-primary">{heroData.name}</span>
//             </h1>
//             <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-6">
//               {heroData.role}
//             </h2>
//             <p className="text-gray-700 dark:text-gray-300 mb-8 max-w-lg">
//               {heroData.description}
//             </p>
//             <div className="flex space-x-4 justify-center md:justify-start">
//               <a
//                 href={heroData.github}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//               >
//                 <FaGithub size={24} />
//               </a>
//               <a
//                 href={heroData.linkedin}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//               >
//                 <FaLinkedin size={24} />
//               </a>
//               <a
//                 href={`mailto:${heroData.email}`}
//                 className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//               >
//                 <FaEnvelope size={24} />
//               </a>
//             </div>
//           </div>
//           <div className="md:w-1/2 mt-8 md:mt-0">
//             <div className="relative">
//               <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary">
//                 <img
//                   src={heroData.profileImage}
//                   alt={heroData.name}
//                   className="w-full h-full object-cover"
//                   style={{ objectFit: "cover" }}
//                 />
//               </div>
//               <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary rounded-full opacity-20"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
// import { Download, Mail } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import { FaEnvelope, FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import { useFadeUp, useParallax, useStagger } from '../hooks/animationHooks';
import profileHero from '../assets/profile-hero.png';
import profileFallback from '../assets/profile.jpg';
import resumePdf from '../assets/Pankaj-Dulal-Resume.pdf';
import { getAbout, AboutInfo } from '../services/aboutService';
import { analyticsService } from '../services/analyticsService';

export default function Hero() {
  const [about, setAbout] = useState<AboutInfo | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const buttonsRef = useRef<HTMLDivElement | null>(null);
  const avatarRef = useRef<HTMLDivElement | null>(null);

  useFadeUp(headingRef, { delay: 0.06 });
  useFadeUp(subtitleRef, { delay: 0.18 });
  useFadeUp(buttonsRef, { delay: 0.3 });
  useStagger(containerRef, '.stagger', { duration: 1 });
  useParallax(avatarRef, 14);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAbout();
        setAbout(data);
      } catch (e) {
        console.error('Failed to load about:', e);
      }
    };
    load();
  }, []);

  return (
    <section id="home" ref={containerRef as any} className="min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background blobs and soft glow */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-20 top-20 w-[450px] h-[450px] rounded-full bg-cyan-600/10 blur-3xl floating"></div>
        <div className="absolute -right-20 bottom-10 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-3xl floating" style={{ animationDelay: '2.5s' }}></div>
        <div className="noise-overlay absolute inset-0 pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center max-w-6xl mx-auto">
          {/* Left Column: Bio Details */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="space-y-3">
              <span className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-sm block stagger">
                Welcome to my portfolio
              </span>
              <h1 ref={headingRef} className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight stagger">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">{about?.name || 'Pankaj Dulal'}</span>
              </h1>
              <p ref={subtitleRef} className="text-xl sm:text-2xl font-bold text-slate-300 stagger">
                {about?.role || 'Flutter Developer | Mobile App Developer'}
              </p>
            </div>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 stagger">
              {about?.herodesc || 'Building high-performance web systems and mobile applications with modern stacks and premium micro-animations.'}
            </p>

            <div ref={buttonsRef} className="flex flex-wrap gap-4 justify-center lg:justify-start items-center pt-2 stagger">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-95 cursor-pointer"
                aria-label="Contact"
              >
                <FaEnvelope size={16} />
                Contact Me
              </a>
              <a
                href={resumePdf}
                download="Pankaj-Dulal-Resume.pdf"
                onClick={() => analyticsService.trackEvent('resume_download')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 text-white rounded-xl font-bold transition-all active:scale-95 cursor-pointer"
                aria-label="Download CV"
              >
                <FaDownload size={15} />
                Download CV
              </a>
            </div>

            {/* Social links */}
            <div className="flex justify-center lg:justify-start items-center gap-3.5 pt-4 stagger">
              {about?.github && (
                <a 
                  href={about.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => analyticsService.trackEvent('github_click')}
                  className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 hover:border-orange-500/40 hover:text-orange-400 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 shadow-md"
                >
                  <FaGithub size={18} />
                </a>
              )}
              {about?.linkedin && (
                <a 
                  href={about.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => analyticsService.trackEvent('linkedin_click')}
                  className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 hover:border-orange-500/40 hover:text-orange-400 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 shadow-md"
                >
                  <FaLinkedin size={18} />
                </a>
              )}
              {about?.email && (
                <a href={`mailto:${about.email}`} className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 hover:border-orange-500/40 hover:text-orange-400 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 shadow-md">
                  <FaEnvelope size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Avatar/Profile */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center">
            <div ref={avatarRef} className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] rounded-3xl overflow-hidden border border-stone-700/50 shadow-2xl transform-gpu will-change-transform bg-stone-900/40 backdrop-blur-sm p-4">
              <div className="absolute inset-0 -z-10 flex items-center justify-center">
                <div className="w-[80%] h-[80%] rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 opacity-25 blur-3xl"></div>
              </div>
              <img
                src={about?.profileImage || profileHero}
                alt={about?.name || 'Profile'}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl"
                onError={(e) => { (e.target as HTMLImageElement).src = profileFallback; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
