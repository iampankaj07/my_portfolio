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
import { getAbout, AboutInfo } from '../services/aboutService';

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
    <section id="home" ref={containerRef as any} className="min-h-screen flex items-center justify-center pt-20 overflow-hidden relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated background blobs and soft glow */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-20 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-indigo-500 via-cyan-400 to-teal-300 opacity-20 gradient-glow filter blur-3xl floating"></div>
        <div className="absolute -right-40 bottom-[-60px] w-[420px] h-[420px] rounded-full bg-gradient-to-br from-pink-500 via-rose-400 to-yellow-300 opacity-10 gradient-glow filter blur-3xl floating" style={{ animationDelay: '2s' }}></div>
        <div className="noise-overlay absolute inset-0 pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 ref={headingRef} className="text-5xl md:text-7xl font-bold text-white mb-6 stagger">
            {about?.name || 'Pankaj Dulal'}
          </h1>
          <p ref={subtitleRef} className="text-2xl md:text-3xl text-cyan-400 mb-8 font-semibold stagger">
            {about?.role || 'Flutter Developer | Mobile App Developer'}
          </p>
          <p className="text-base md:text-lg text-slate-400 mb-12 max-w-3xl mx-auto italic stagger">
            {about?.herodesc}
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center stagger">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition-transform transform-gpu will-change-transform shadow-lg shadow-cyan-500/50"
              aria-label="Contact"
            >
              <FaEnvelope size={18} />
              Contact Me
            </a>
            <a
              href="/pankaj-dulal-resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-transform transform-gpu will-change-transform"
              aria-label="Download CV"
            >
              <FaDownload size={18} />
              Download CV
            </a>
          </div>
          {/* Social links */}
          <div className="mt-6 flex justify-center space-x-4">
            {/* Github */}
            {about?.github ? (
              <a href={about.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition">
                <FaGithub size={20} className="text-white" />
              </a>
            ) : (
              <span className="p-3 rounded-full bg-white/5 opacity-40 pointer-events-none">
                <FaGithub size={20} className="text-white" />
              </span>
            )}

            {/* LinkedIn */}
            {about?.linkedin ? (
              <a href={about.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition">
                <FaLinkedin size={20} className="text-white" />
              </a>
            ) : (
              <span className="p-3 rounded-full bg-white/5 opacity-40 pointer-events-none">
                <FaLinkedin size={20} className="text-white" />
              </span>
            )}

            {/* Email */}
            {about?.email ? (
              <a href={`mailto:${about.email}`} className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition">
                <FaEnvelope size={20} className="text-white" />
              </a>
            ) : (
              <span className="p-3 rounded-full bg-white/5 opacity-40 pointer-events-none">
                <FaEnvelope size={20} className="text-white" />
              </span>
            )}
          </div>
        </div>

        {/* Profile / avatar with parallax + glow */}
        <div className="mt-12 flex justify-center">
          <div ref={avatarRef} className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/6 shadow-2xl transform-gpu will-change-transform">
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <div className="w-[220px] h-[220px] rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 opacity-40 blur-[36px] gradient-glow"></div>
            </div>
            <img
              src={about?.profileImage || profileHero}
              alt={about?.name || 'Profile'}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = profileFallback; }}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-8 flex justify-center">
          <div className="scroll-indicator" aria-hidden>
            <div className="dot"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
