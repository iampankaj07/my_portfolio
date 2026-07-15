import { useEffect, useState } from "react";
import { getSkills } from "../services/skillsServices"; // Replace with your actual service to get skills

interface Skill {
  id: string;
  name: string;
  image: string;
  description: string;
}

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await getSkills();  // Replace with Firebase function to fetch skills
        setSkills(data);
      } catch (error) {
        console.error("Error fetching skills:", error);
        setError("Failed to load skills. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  return (
    <section id="skills" className="py-20 bg-slate-800 text-white border-y border-slate-700">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">Technical Arsenal</h2>
        {loading ? (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-500"></div>
          </div>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={skill.id} 
                className="group relative flex flex-col items-center bg-slate-900 p-6 rounded-xl border border-slate-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="mb-4 relative">
                  <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl scale-0 group-hover:scale-150 transition-transform duration-500"></div>
                  <img
                    src={skill.image}
                    alt={skill.name}
                    className="w-14 h-14 object-contain relative z-10 filter group-hover:brightness-110 transition-all"
                  />
                </div>
                <span className="text-base font-semibold text-slate-300 group-hover:text-cyan-400 transition-colors">{skill.name}</span>
                <span className="text-xs text-slate-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{skill.description}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
