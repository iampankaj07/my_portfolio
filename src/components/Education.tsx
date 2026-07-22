import { FaGraduationCap } from "react-icons/fa";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

const educations: EducationItem[] = [
  {
    id: "1",
    institution: "IOE, Purwanchal Campus",
    degree: "Bachelor in Computer Engineering",
    period: "2021",
  },
  {
    id: "2",
    institution: "Siddhartha Higher Secondary School",
    degree: "+2 College",
    period: "Completed",
  },
  {
    id: "3",
    institution: "Saptakoshi English Higher Secondary School",
    degree: "SLC",
    period: "Completed",
  },
];

const Education = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="education" className="py-20 bg-stone-950 text-white" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className={`text-4xl md:text-4xl font-bold text-center mb-16 reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
          Education
        </h2>
        <div className="max-w-3xl mx-auto">
          {educations.map((edu, index) => (
            <div
              key={edu.id}
              className={`relative pl-8 pb-12 last:pb-0 group reveal reveal-up ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {index !== educations.length - 1 && (
                <div className="absolute left-[11px] top-0 h-full w-0.5 bg-orange-500"></div>
              )}
              <div className="absolute left-0 top-0 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <FaGraduationCap size={14} className="text-white" />
              </div>
              <div className="bg-stone-800/40 border border-stone-700 hover:border-orange-500/60 transition-all hover:scale-[1.02] p-6 rounded-lg shadow-lg ml-6">
                <div className="flex flex-wrap justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                  <span className="text-orange-400 text-sm font-medium px-3 py-1 bg-orange-500/10 rounded-full">
                    {edu.period}
                  </span>
                </div>
                <h4 className="text-stone-300">{edu.institution}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
