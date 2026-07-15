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
import { FaEnvelope, FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Hero() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    < section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20 overflow-hidden relative"
      ref={ref}
    >
      {/* Subtle animated background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse-glow pointer-events-none"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className={`text-5xl md:text-7xl font-bold text-white mb-6 reveal reveal-up ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '100ms' }}>
            Pankaj Dulal
          </h1>
          <p className={`text-2xl md:text-3xl text-cyan-400 mb-8 font-semibold reveal reveal-up ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '200ms' }}>
            Flutter Developer | Mobile App Developer
          </p>
          <p className={`text-lg md:text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed reveal reveal-up ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '300ms' }}>
            Results-driven Flutter Developer with 5+ years of expertise in
            building scalable, high-performance cross-platform mobile
            applications. Passionate about innovation, continuous learning, and
            delivering exceptional user experiences.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center reveal reveal-up ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '400ms' }}>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition-all hover:scale-105 shadow-lg shadow-cyan-500/50"
            >
              <FaEnvelope size={20} />
              Contact Me
            </a>
            <a
              href="/pankaj-dulal-resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-all hover:scale-105"
            >
              <FaDownload size={20} />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section >
  );
}
