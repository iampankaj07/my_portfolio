import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { skillsAdminService } from '../../services/adminDataService';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';

interface Skill {
    id: string;
    name?: string;
    proficiency?: string;
    category?: string;
}

export default function AdminSkills() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadSkills();
    }, []);

    const loadSkills = async () => {
        try {
            setLoading(true);
            const data = await skillsAdminService.getSkills();
            setSkills(data as Skill[]);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this skill?')) {
            try {
                await skillsAdminService.deleteSkill(id);
                setSkills(skills.filter((s) => s.id !== id));
            } catch (err: any) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-stone-950 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/admin/dashboard')}
                            className="p-2 hover:bg-stone-800 rounded-xl text-stone-300 hover:text-white transition"
                        >
                            <FiArrowLeft size={24} />
                        </button>
                        <h1 className="text-3xl font-bold text-white">Skills</h1>
                    </div>
                    <button
                        onClick={() => navigate('/admin/skills/new')}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition"
                    >
                        <FiPlus size={20} /> Add Skill
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-xl">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="text-center text-stone-400">Loading skills...</div>
                ) : skills.length === 0 ? (
                    <div className="text-center text-stone-400">No skills yet. Create one!</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {skills.map((skill) => (
                            <div
                                key={skill.id}
                                className="bg-stone-900/60 backdrop-blur-md rounded-2xl p-6 border border-stone-800/60 shadow-lg hover:border-stone-700 transition"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-white">{skill.name || 'Untitled'}</h3>
                                        <p className="text-stone-400 text-sm">{skill.category}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => navigate(`/admin/skills/${skill.id}/edit`)}
                                            className="p-1.5 hover:bg-orange-600/20 rounded text-orange-400 hover:text-orange-300 transition"
                                        >
                                            <FiEdit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(skill.id)}
                                            className="p-1.5 hover:bg-red-600/20 rounded text-red-400 hover:text-red-300 transition"
                                        >
                                            <FiTrash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-4 bg-stone-800/50 rounded px-3 py-1 inline-block">
                                    <p className="text-stone-300 text-sm font-medium">{skill.proficiency || 'N/A'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
