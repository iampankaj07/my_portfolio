import { useEffect, useState } from "react";
import { FaBriefcase } from "react-icons/fa";
import { getExperiences } from "../services/experienceServices";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
}

const Experience = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const data = await getExperiences();
        setExperiences(data);
      } catch (error) {
        console.error("Error fetching experiences:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="experience" className="py-20 bg-stone-950 text-white border-t border-stone-850" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className={`text-4xl md:text-4xl font-bold text-center mb-16 text-white reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>Professional Journey</h2>
        {loading ? (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative pl-8 pb-12 last:pb-0 group reveal reveal-up ${isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {index !== experiences.length - 1 && (
                  <div className="absolute left-[11px] top-0 h-full w-0.5 bg-orange-500/20 group-hover:bg-orange-500 transition-colors"></div>
                )}
                <div className="absolute left-0 top-0 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center group-hover:scale-125 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.4)] transition-all duration-300 z-10">
                  <FaBriefcase size={12} className="text-white" />
                </div>
                <div className="bg-stone-800/40 border border-stone-700 hover:border-orange-500/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(249,115,22,0.06)] p-6 rounded-xl ml-6">
                  <div className="flex flex-wrap justify-between items-center mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">{exp.position}</h3>
                    <span className="text-orange-400 text-sm font-semibold px-3 py-1 bg-orange-500/10 rounded-full border border-orange-500/20">
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="text-lg text-stone-300 font-medium mb-4">{exp.company}</h4>
                  <p className="text-stone-400 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
