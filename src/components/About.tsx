// import { useEffect, useState } from 'react';
// import { FaCode, FaMobileAlt, FaRocket } from 'react-icons/fa'; // FontAwesome icons
// import { fetchAboutSections, fetchAboutContent } from '../services/aboutServices'; // Import the service

// interface AboutSection {
//   id: string;
//   title: string;
//   description: string;
// }

// interface AboutContent {
//   id: string;
//   text: string;
// }

// const About = () => {
//   const [sections, setSections] = useState<AboutSection[]>([]);
//   const [content, setContent] = useState<AboutContent | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const sectionsData = await fetchAboutSections();
//         const contentData = await fetchAboutContent();
//         setSections(sectionsData);
//         setContent(contentData);
//       } catch (error) {
//         console.error("Error fetching About data:", error);
//         setError("Failed to load About data.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (error || !content || sections.length === 0) {
//     return <div>{error || "Error loading content"}</div>;
//   }

//   return (
//     <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>

//         <div className="grid md:grid-cols-3 gap-8">
//           {sections.map((section) => (
//             <div key={section.id} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
//               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
//                 {section.title === "Flutter Expert" && <FaCode className="text-primary" size={24} />}
//                 {section.title === "Mobile First" && <FaMobileAlt className="text-primary" size={24} />}
//                 {section.title === "Performance Focused" && <FaRocket className="text-primary" size={24} />}
//               </div>
//               <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
//               <p className="text-gray-600 dark:text-gray-300">{section.description}</p>
//             </div>
//           ))}
//         </div>

//         <div className="mt-12 bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
//           <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{content.text}</p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;
import { useEffect, useState } from 'react';
import { FaCode, FaUsers, FaBolt, FaBullseye, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { getAbout, AboutInfo } from '../services/aboutService';

export default function About() {
  const [about, setAbout] = useState<AboutInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getAbout();
        setAbout(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const highlights = [
    {
      icon: <FaCode className="w-6 h-6" />,
      title: 'Cross-Platform Excellence',
      description:
        'Engineered high-performance mobile applications using Flutter for Android and iOS, ensuring scalability and modern standards.',
    },
    {
      icon: <FaBolt className="w-6 h-6" />,
      title: 'API Integration',
      description:
        'Seamlessly integrated RESTful and WebSocket APIs for real-time data handling, enhancing app functionality and user experience.',
    },
    {
      icon: <FaBullseye className="w-6 h-6" />,
      title: 'Team Collaboration',
      description:
        'Collaborated effectively with cross-functional teams including product managers, designers, and backend engineers.',
    },
    {
      icon: <FaUsers className="w-6 h-6" />,
      title: 'Agile Methodology',
      description:
        'Operated within Agile frameworks, actively participating in sprint planning, daily stand-ups, and retrospectives.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          {about ? `About — ${about.name || ''}` : 'About Me'}
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-slate-300 mb-12 leading-relaxed">
            {about?.description || ''}
          </p>

          <div className="flex items-center justify-center gap-4 mb-8">
            {about?.github ? (
              <a href={about.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition">
                <FaGithub className="text-white" />
              </a>
            ) : (
              <span className="p-2 rounded-full bg-white/5 opacity-40 pointer-events-none">
                <FaGithub className="text-white" />
              </span>
            )}

            {about?.linkedin ? (
              <a href={about.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition">
                <FaLinkedin className="text-white" />
              </a>
            ) : (
              <span className="p-2 rounded-full bg-white/5 opacity-40 pointer-events-none">
                <FaLinkedin className="text-white" />
              </span>
            )}

            {about?.email ? (
              <a href={`mailto:${about.email}`} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition">
                <FaEnvelope className="text-white" />
              </a>
            ) : (
              <span className="p-2 rounded-full bg-white/5 opacity-40 pointer-events-none">
                <FaEnvelope className="text-white" />
              </span>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-slate-900 p-6 rounded-lg border border-slate-700 hover:border-cyan-500 transition-all hover:scale-105"
              >
                <div className="flex items-start gap-4">
                  <div className="text-cyan-400 mt-1">{highlight.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-slate-400">{highlight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
